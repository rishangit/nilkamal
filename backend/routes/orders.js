const express = require('express');
const { query, queryOne, run } = require('../config/database');
const { authenticateToken, authorizeRoles } = require('../middleware/auth');
const { orderValidationRules } = require('../middleware/validation');

const router = express.Router();

// Get all orders (admin) or user's orders (user)
router.get('/', authenticateToken, async (req, res) => {
  try {
    const { page = 1, limit = 10, status = '' } = req.query;
    const offset = (page - 1) * limit;

    let sql = `
      SELECT o.id, o.total_amount, o.status, o.shipping_address, o.payment_method, o.created_at,
             u.username, u.email, u.first_name, u.last_name
      FROM orders o
      JOIN users u ON o.user_id = u.id
      WHERE 1=1
    `;
    let params = [];

    // If user is not admin, only show their orders
    if (req.user.role !== 'admin') {
      sql += ` AND o.user_id = ?`;
      params.push(req.user.id);
    }

    if (status) {
      sql += ` AND o.status = ?`;
      params.push(status);
    }

    sql += ` ORDER BY o.created_at DESC LIMIT ? OFFSET ?`;
    params.push(parseInt(limit), offset);

    const orders = await query(sql, params);

    // Get total count
    let countSql = `SELECT COUNT(*) as total FROM orders o WHERE 1=1`;
    let countParams = [];

    if (req.user.role !== 'admin') {
      countSql += ` AND o.user_id = ?`;
      countParams.push(req.user.id);
    }

    if (status) {
      countSql += ` AND o.status = ?`;
      countParams.push(status);
    }

    const countResult = await queryOne(countSql, countParams);
    const total = countResult.total;

    res.json({
      orders,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Get orders error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get order by ID
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;

    let sql = `
      SELECT o.id, o.total_amount, o.status, o.shipping_address, o.payment_method, o.created_at, o.updated_at,
             u.username, u.email, u.first_name, u.last_name, u.phone
      FROM orders o
      JOIN users u ON o.user_id = u.id
      WHERE o.id = ?
    `;
    let params = [id];

    // If user is not admin, only allow access to their own orders
    if (req.user.role !== 'admin') {
      sql += ` AND o.user_id = ?`;
      params.push(req.user.id);
    }

    const order = await queryOne(sql, params);

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    // Get order items
    const orderItems = await query(`
      SELECT oi.id, oi.quantity, oi.price,
             p.id as product_id, p.name as product_name, p.image_url
      FROM order_items oi
      JOIN products p ON oi.product_id = p.id
      WHERE oi.order_id = ?
    `, [id]);

    res.json({
      order: {
        ...order,
        items: orderItems
      }
    });
  } catch (error) {
    console.error('Get order error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Create new order
router.post('/', authenticateToken, orderValidationRules, async (req, res) => {
  try {
    const { total_amount, shipping_address, payment_method, items } = req.body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'Order items are required' });
    }

    // Validate items and check stock
    for (const item of items) {
      const product = await queryOne(
        'SELECT id, name, price, stock_quantity, is_active FROM products WHERE id = ?',
        [item.product_id]
      );

      if (!product) {
        return res.status(400).json({ error: `Product with ID ${item.product_id} not found` });
      }

      if (!product.is_active) {
        return res.status(400).json({ error: `Product ${product.name} is not available` });
      }

      if (product.stock_quantity < item.quantity) {
        return res.status(400).json({ 
          error: `Insufficient stock for ${product.name}. Available: ${product.stock_quantity}, Requested: ${item.quantity}` 
        });
      }
    }

    // Create order
    const orderResult = await run(
      `INSERT INTO orders (user_id, total_amount, shipping_address, payment_method)
       VALUES (?, ?, ?, ?)`,
      [req.user.id, total_amount, shipping_address, payment_method]
    );

    const orderId = orderResult.id;

    // Create order items and update stock
    for (const item of items) {
      await run(
        'INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)',
        [orderId, item.product_id, item.quantity, item.price]
      );

      // Update product stock
      await run(
        'UPDATE products SET stock_quantity = stock_quantity - ? WHERE id = ?',
        [item.quantity, item.product_id]
      );
    }

    // Get created order with items
    const order = await queryOne(`
      SELECT o.id, o.total_amount, o.status, o.shipping_address, o.payment_method, o.created_at,
             u.username, u.email, u.first_name, u.last_name
      FROM orders o
      JOIN users u ON o.user_id = u.id
      WHERE o.id = ?
    `, [orderId]);

    const orderItems = await query(`
      SELECT oi.id, oi.quantity, oi.price,
             p.id as product_id, p.name as product_name, p.image_url
      FROM order_items oi
      JOIN products p ON oi.product_id = p.id
      WHERE oi.order_id = ?
    `, [orderId]);

    res.status(201).json({
      message: 'Order created successfully',
      order: {
        ...order,
        items: orderItems
      }
    });
  } catch (error) {
    console.error('Create order error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update order status (admin only)
router.put('/:id/status', authenticateToken, authorizeRoles('admin'), async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const validStatuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }

    // Check if order exists
    const existingOrder = await queryOne('SELECT id, status FROM orders WHERE id = ?', [id]);
    if (!existingOrder) {
      return res.status(404).json({ error: 'Order not found' });
    }

    // If cancelling order, restore stock
    if (status === 'cancelled' && existingOrder.status !== 'cancelled') {
      const orderItems = await query(
        'SELECT product_id, quantity FROM order_items WHERE order_id = ?',
        [id]
      );

      for (const item of orderItems) {
        await run(
          'UPDATE products SET stock_quantity = stock_quantity + ? WHERE id = ?',
          [item.quantity, item.product_id]
        );
      }
    }

    await run(
      'UPDATE orders SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
      [status, id]
    );

    res.json({ message: 'Order status updated successfully' });
  } catch (error) {
    console.error('Update order status error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get order statistics (admin only)
router.get('/stats/overview', authenticateToken, authorizeRoles('admin'), async (req, res) => {
  try {
    const totalOrders = await queryOne('SELECT COUNT(*) as count FROM orders');
    const pendingOrders = await queryOne('SELECT COUNT(*) as count FROM orders WHERE status = "pending"');
    const totalRevenue = await queryOne('SELECT SUM(total_amount) as total FROM orders WHERE status != "cancelled"');
    const ordersThisMonth = await queryOne(
      'SELECT COUNT(*) as count FROM orders WHERE created_at >= date("now", "start of month")'
    );

    res.json({
      stats: {
        totalOrders: totalOrders.count,
        pendingOrders: pendingOrders.count,
        totalRevenue: totalRevenue.total || 0,
        ordersThisMonth: ordersThisMonth.count
      }
    });
  } catch (error) {
    console.error('Get order stats error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
