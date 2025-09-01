const express = require('express');
const { query, queryOne, run } = require('../config/database');
const { authenticateToken, authorizeRoles } = require('../middleware/auth');

const router = express.Router();

// Get all users (admin only)
router.get('/', authenticateToken, authorizeRoles('admin'), async (req, res) => {
  try {
    const { page = 1, limit = 10, search = '' } = req.query;
    const offset = (page - 1) * limit;

    let sql = `
      SELECT id, username, email, role, first_name, last_name, phone, created_at
      FROM users
      WHERE 1=1
    `;
    let params = [];

    if (search) {
      sql += ` AND (username LIKE ? OR email LIKE ? OR first_name LIKE ? OR last_name LIKE ?)`;
      const searchTerm = `%${search}%`;
      params = [searchTerm, searchTerm, searchTerm, searchTerm];
    }

    sql += ` ORDER BY created_at DESC LIMIT ? OFFSET ?`;
    params.push(parseInt(limit), offset);

    const users = await query(sql, params);

    // Get total count
    let countSql = `SELECT COUNT(*) as total FROM users WHERE 1=1`;
    let countParams = [];

    if (search) {
      countSql += ` AND (username LIKE ? OR email LIKE ? OR first_name LIKE ? OR last_name LIKE ?)`;
      const searchTerm = `%${search}%`;
      countParams = [searchTerm, searchTerm, searchTerm, searchTerm];
    }

    const countResult = await queryOne(countSql, countParams);
    const total = countResult.total;

    res.json({
      users,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get user by ID (admin only)
router.get('/:id', authenticateToken, authorizeRoles('admin'), async (req, res) => {
  try {
    const { id } = req.params;

    const user = await queryOne(
      'SELECT id, username, email, role, first_name, last_name, phone, address, created_at, updated_at FROM users WHERE id = ?',
      [id]
    );

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({ user });
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update user (admin only)
router.put('/:id', authenticateToken, authorizeRoles('admin'), async (req, res) => {
  try {
    const { id } = req.params;
    const { username, email, role, first_name, last_name, phone, address } = req.body;

    // Check if user exists
    const existingUser = await queryOne('SELECT id FROM users WHERE id = ?', [id]);
    if (!existingUser) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Check if email/username already exists for another user
    const duplicateUser = await queryOne(
      'SELECT id FROM users WHERE (email = ? OR username = ?) AND id != ?',
      [email, username, id]
    );

    if (duplicateUser) {
      return res.status(400).json({ error: 'Email or username already exists' });
    }

    const result = await run(
      `UPDATE users 
       SET username = ?, email = ?, role = ?, first_name = ?, last_name = ?, phone = ?, address = ?, updated_at = CURRENT_TIMESTAMP
       WHERE id = ?`,
      [username, email, role, first_name, last_name, phone, address, id]
    );

    // Get updated user
    const updatedUser = await queryOne(
      'SELECT id, username, email, role, first_name, last_name, phone, address, created_at, updated_at FROM users WHERE id = ?',
      [id]
    );

    res.json({
      message: 'User updated successfully',
      user: updatedUser
    });
  } catch (error) {
    console.error('Update user error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Delete user (admin only)
router.delete('/:id', authenticateToken, authorizeRoles('admin'), async (req, res) => {
  try {
    const { id } = req.params;

    // Prevent admin from deleting themselves
    if (parseInt(id) === req.user.id) {
      return res.status(400).json({ error: 'Cannot delete your own account' });
    }

    // Check if user exists
    const existingUser = await queryOne('SELECT id FROM users WHERE id = ?', [id]);
    if (!existingUser) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Check if user has orders
    const userOrders = await queryOne('SELECT id FROM orders WHERE user_id = ? LIMIT 1', [id]);
    if (userOrders) {
      return res.status(400).json({ error: 'Cannot delete user with existing orders' });
    }

    await run('DELETE FROM users WHERE id = ?', [id]);

    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    console.error('Delete user error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get user statistics (admin only)
router.get('/stats/overview', authenticateToken, authorizeRoles('admin'), async (req, res) => {
  try {
    const totalUsers = await queryOne('SELECT COUNT(*) as count FROM users');
    const totalAdmins = await queryOne('SELECT COUNT(*) as count FROM users WHERE role = "admin"');
    const totalRegularUsers = await queryOne('SELECT COUNT(*) as count FROM users WHERE role = "user"');
    const newUsersThisMonth = await queryOne(
      'SELECT COUNT(*) as count FROM users WHERE created_at >= date("now", "start of month")'
    );

    res.json({
      stats: {
        totalUsers: totalUsers.count,
        totalAdmins: totalAdmins.count,
        totalRegularUsers: totalRegularUsers.count,
        newUsersThisMonth: newUsersThisMonth.count
      }
    });
  } catch (error) {
    console.error('Get user stats error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
