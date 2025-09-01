const express = require('express');
const { query, queryOne, run } = require('../config/database');
const { authenticateToken, authorizeRoles } = require('../middleware/auth');
const { productValidationRules } = require('../middleware/validation');

const router = express.Router();

// Get all products (public) with images
router.get('/', async (req, res) => {
  try {
    const { page = 1, limit = 12, search = '', category = '', minPrice = '', maxPrice = '' } = req.query;
    const offset = (page - 1) * limit;

    let sql = `
      SELECT p.id, p.name, p.description, p.price, p.category, p.stock_quantity, p.is_active, p.created_at,
             GROUP_CONCAT(pi.file_url) as file_urls,
             GROUP_CONCAT(pi.file_type) as file_types,
             GROUP_CONCAT(pi.file_name) as file_names,
             GROUP_CONCAT(pi.is_primary) as primary_flags,
             GROUP_CONCAT(pi.media_order) as media_orders
      FROM products p
      LEFT JOIN product_images pi ON p.id = pi.product_id
      WHERE p.is_active = 1
    `;
    let params = [];

    if (search) {
      sql += ` AND (p.name LIKE ? OR p.description LIKE ?)`;
      const searchTerm = `%${search}%`;
      params.push(searchTerm, searchTerm);
    }

    if (category) {
      sql += ` AND p.category = ?`;
      params.push(category);
    }

    if (minPrice) {
      sql += ` AND p.price >= ?`;
      params.push(parseFloat(minPrice));
    }

    if (maxPrice) {
      sql += ` AND p.price <= ?`;
      params.push(parseFloat(maxPrice));
    }

    sql += ` GROUP BY p.id ORDER BY p.created_at DESC LIMIT ? OFFSET ?`;
    params.push(parseInt(limit), offset);

    const products = await query(sql, params);

    // Process products to include media array (images and 3D objects)
    const processedProducts = products.map(product => {
      const fileUrls = product.file_urls ? product.file_urls.split(',') : [];
      const fileTypes = product.file_types ? product.file_types.split(',') : [];
      const fileNames = product.file_names ? product.file_names.split(',') : [];
      const primaryFlags = product.primary_flags ? product.primary_flags.split(',').map(f => parseInt(f)) : [];
      const mediaOrders = product.media_orders ? product.media_orders.split(',').map(o => parseInt(o)) : [];
      
      // Find primary media (prefer image over 3D object)
      let primaryMediaIndex = primaryFlags.findIndex(flag => flag === 1);
      if (primaryMediaIndex === -1) {
        // If no primary flag, find first image
        primaryMediaIndex = fileTypes.findIndex(type => type === 'image');
      }
      const primaryMedia = primaryMediaIndex !== -1 ? fileUrls[primaryMediaIndex] : (fileUrls[0] || null);
      
      // Create media array with both images and 3D objects
      const media = fileUrls.map((url, index) => ({
        url,
        type: fileTypes[index] || 'image',
        name: fileNames[index] || '',
        is_primary: primaryFlags[index] === 1,
        order: mediaOrders[index] || index
      }));
      
      // Separate images and 3D objects for backward compatibility
      const images = media.filter(item => item.type === 'image');
      const models3d = media.filter(item => item.type === '3d');
      
      return {
        ...product,
        image_url: primaryMedia, // Keep for backward compatibility
        images: images, // Backward compatibility
        media: media, // New unified media array
        models3d: models3d // 3D objects array
      };
    });

    // Get total count
    let countSql = `SELECT COUNT(DISTINCT p.id) as total FROM products p WHERE p.is_active = 1`;
    let countParams = [];

    if (search) {
      countSql += ` AND (p.name LIKE ? OR p.description LIKE ?)`;
      const searchTerm = `%${search}%`;
      countParams.push(searchTerm, searchTerm);
    }

    if (category) {
      countSql += ` AND p.category = ?`;
      countParams.push(category);
    }

    if (minPrice) {
      countSql += ` AND p.price >= ?`;
      countParams.push(parseFloat(minPrice));
    }

    if (maxPrice) {
      countSql += ` AND p.price <= ?`;
      countParams.push(parseFloat(maxPrice));
    }

    const countResult = await queryOne(countSql, countParams);
    const total = countResult.total;

    res.json({
      products: processedProducts,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Get products error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get product by ID (public) with all images
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    // Get product with media (images and 3D objects)
    const product = await queryOne(`
      SELECT p.id, p.name, p.description, p.price, p.category, p.stock_quantity, p.is_active, p.created_at, p.updated_at,
             GROUP_CONCAT(pi.file_url) as file_urls,
             GROUP_CONCAT(pi.file_type) as file_types,
             GROUP_CONCAT(pi.file_name) as file_names,
             GROUP_CONCAT(pi.is_primary) as primary_flags,
             GROUP_CONCAT(pi.media_order) as media_orders
      FROM products p
      LEFT JOIN product_images pi ON p.id = pi.product_id
      WHERE p.id = ? AND p.is_active = 1
      GROUP BY p.id
    `, [id]);

    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    // Process media (images and 3D objects)
    const fileUrls = product.file_urls ? product.file_urls.split(',') : [];
    const fileTypes = product.file_types ? product.file_types.split(',') : [];
    const fileNames = product.file_names ? product.file_names.split(',') : [];
    const primaryFlags = product.primary_flags ? product.primary_flags.split(',').map(f => parseInt(f)) : [];
    const mediaOrders = product.media_orders ? product.media_orders.split(',').map(o => parseInt(o)) : [];
    
    // Find primary media (prefer image over 3D object)
    let primaryMediaIndex = primaryFlags.findIndex(flag => flag === 1);
    if (primaryMediaIndex === -1) {
      // If no primary flag, find first image
      primaryMediaIndex = fileTypes.findIndex(type => type === 'image');
    }
    const primaryMedia = primaryMediaIndex !== -1 ? fileUrls[primaryMediaIndex] : (fileUrls[0] || null);
    
    // Create media array with both images and 3D objects
    const media = fileUrls.map((url, index) => ({
      url,
      type: fileTypes[index] || 'image',
      name: fileNames[index] || '',
      is_primary: primaryFlags[index] === 1,
      order: mediaOrders[index] || index
    }));
    
    // Separate images and 3D objects for backward compatibility
    const images = media.filter(item => item.type === 'image');
    const models3d = media.filter(item => item.type === '3d');

    const processedProduct = {
      ...product,
      image_url: primaryMedia, // Keep for backward compatibility
      images: images, // Backward compatibility
      media: media, // New unified media array
      models3d: models3d // 3D objects array
    };

    res.json({ product: processedProduct });
  } catch (error) {
    console.error('Get product error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Create product (admin only) with media (images and 3D objects)
router.post('/', authenticateToken, authorizeRoles('admin'), productValidationRules, async (req, res) => {
  try {
    const { name, description, price, category, stock_quantity, media } = req.body;

    // Insert product
    const result = await run(
      `INSERT INTO products (name, description, price, category, stock_quantity)
       VALUES (?, ?, ?, ?, ?)`,
      [name, description, price, category, stock_quantity || 0]
    );

    const productId = result.id;

    // Insert media if provided
    if (media && Array.isArray(media) && media.length > 0) {
      const insertMedia = db.prepare(`
        INSERT INTO product_images (product_id, file_url, file_type, file_name, file_size, media_order, is_primary)
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `);

      media.forEach((item, index) => {
        insertMedia.run([
          productId,
          item.url,
          item.type || 'image',
          item.name || '',
          item.size || 0,
          item.order || index,
          item.is_primary ? 1 : 0
        ]);
      });

      insertMedia.finalize();
    }

    // Get the created product with media
    const newProduct = await queryOne(`
      SELECT p.id, p.name, p.description, p.price, p.category, p.stock_quantity, p.is_active, p.created_at,
             GROUP_CONCAT(pi.file_url) as file_urls,
             GROUP_CONCAT(pi.file_type) as file_types,
             GROUP_CONCAT(pi.file_name) as file_names,
             GROUP_CONCAT(pi.is_primary) as primary_flags,
             GROUP_CONCAT(pi.media_order) as media_orders
      FROM products p
      LEFT JOIN product_images pi ON p.id = pi.product_id
      WHERE p.id = ?
      GROUP BY p.id
    `, [productId]);

    // Process media
    const fileUrls = newProduct.file_urls ? newProduct.file_urls.split(',') : [];
    const fileTypes = newProduct.file_types ? newProduct.file_types.split(',') : [];
    const fileNames = newProduct.file_names ? newProduct.file_names.split(',') : [];
    const primaryFlags = newProduct.primary_flags ? newProduct.primary_flags.split(',').map(f => parseInt(f)) : [];
    const mediaOrders = newProduct.media_orders ? newProduct.media_orders.split(',').map(o => parseInt(o)) : [];
    
    // Find primary media
    let primaryMediaIndex = primaryFlags.findIndex(flag => flag === 1);
    if (primaryMediaIndex === -1) {
      primaryMediaIndex = fileTypes.findIndex(type => type === 'image');
    }
    const primaryMedia = primaryMediaIndex !== -1 ? fileUrls[primaryMediaIndex] : (fileUrls[0] || null);
    
    // Create media array
    const mediaArray = fileUrls.map((url, index) => ({
      url,
      type: fileTypes[index] || 'image',
      name: fileNames[index] || '',
      is_primary: primaryFlags[index] === 1,
      order: mediaOrders[index] || index
    }));
    
    // Separate images and 3D objects
    const images = mediaArray.filter(item => item.type === 'image');
    const models3d = mediaArray.filter(item => item.type === '3d');

    const processedProduct = {
      ...newProduct,
      image_url: primaryMedia,
      images: images,
      media: mediaArray,
      models3d: models3d
    };

    res.status(201).json({
      message: 'Product created successfully',
      product: processedProduct
    });
  } catch (error) {
    console.error('Create product error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update product (admin only) with media (images and 3D objects)
router.put('/:id', authenticateToken, authorizeRoles('admin'), productValidationRules, async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, price, category, stock_quantity, is_active, media } = req.body;

    // Check if product exists
    const existingProduct = await queryOne('SELECT id FROM products WHERE id = ?', [id]);
    if (!existingProduct) {
      return res.status(404).json({ error: 'Product not found' });
    }

    // Update product
    await run(
      `UPDATE products 
       SET name = ?, description = ?, price = ?, category = ?, stock_quantity = ?, is_active = ?, updated_at = CURRENT_TIMESTAMP
       WHERE id = ?`,
      [name, description, price, category, stock_quantity, is_active, id]
    );

    // Update media if provided
    if (media && Array.isArray(media)) {
      // Delete existing media
      await run('DELETE FROM product_images WHERE product_id = ?', [id]);

      // Insert new media
      if (media.length > 0) {
        const insertMedia = db.prepare(`
          INSERT INTO product_images (product_id, file_url, file_type, file_name, file_size, media_order, is_primary)
          VALUES (?, ?, ?, ?, ?, ?, ?)
        `);

        media.forEach((item, index) => {
          insertMedia.run([
            id,
            item.url,
            item.type || 'image',
            item.name || '',
            item.size || 0,
            item.order || index,
            item.is_primary ? 1 : 0
          ]);
        });

        insertMedia.finalize();
      }
    }

    // Get the updated product with media
    const updatedProduct = await queryOne(`
      SELECT p.id, p.name, p.description, p.price, p.category, p.stock_quantity, p.is_active, p.created_at, p.updated_at,
             GROUP_CONCAT(pi.file_url) as file_urls,
             GROUP_CONCAT(pi.file_type) as file_types,
             GROUP_CONCAT(pi.file_name) as file_names,
             GROUP_CONCAT(pi.is_primary) as primary_flags,
             GROUP_CONCAT(pi.media_order) as media_orders
      FROM products p
      LEFT JOIN product_images pi ON p.id = pi.product_id
      WHERE p.id = ?
      GROUP BY p.id
    `, [id]);

    // Process media
    const fileUrls = updatedProduct.file_urls ? updatedProduct.file_urls.split(',') : [];
    const fileTypes = updatedProduct.file_types ? updatedProduct.file_types.split(',') : [];
    const fileNames = updatedProduct.file_names ? updatedProduct.file_names.split(',') : [];
    const primaryFlags = updatedProduct.primary_flags ? updatedProduct.primary_flags.split(',').map(f => parseInt(f)) : [];
    const mediaOrders = updatedProduct.media_orders ? updatedProduct.media_orders.split(',').map(o => parseInt(o)) : [];
    
    // Find primary media
    let primaryMediaIndex = primaryFlags.findIndex(flag => flag === 1);
    if (primaryMediaIndex === -1) {
      primaryMediaIndex = fileTypes.findIndex(type => type === 'image');
    }
    const primaryMedia = primaryMediaIndex !== -1 ? fileUrls[primaryMediaIndex] : (fileUrls[0] || null);
    
    // Create media array
    const mediaArray = fileUrls.map((url, index) => ({
      url,
      type: fileTypes[index] || 'image',
      name: fileNames[index] || '',
      is_primary: primaryFlags[index] === 1,
      order: mediaOrders[index] || index
    }));
    
    // Separate images and 3D objects
    const images = mediaArray.filter(item => item.type === 'image');
    const models3d = mediaArray.filter(item => item.type === '3d');

    const processedProduct = {
      ...updatedProduct,
      image_url: primaryMedia,
      images: images,
      media: mediaArray,
      models3d: models3d
    };

    res.json({
      message: 'Product updated successfully',
      product: processedProduct
    });
  } catch (error) {
    console.error('Update product error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Delete product (admin only)
router.delete('/:id', authenticateToken, authorizeRoles('admin'), async (req, res) => {
  try {
    const { id } = req.params;

    // Check if product exists
    const existingProduct = await queryOne('SELECT id FROM products WHERE id = ?', [id]);
    if (!existingProduct) {
      return res.status(404).json({ error: 'Product not found' });
    }

    // Check if product is in any orders
    const productInOrders = await queryOne('SELECT id FROM order_items WHERE product_id = ? LIMIT 1', [id]);
    if (productInOrders) {
      // Soft delete instead of hard delete
      await run('UPDATE products SET is_active = 0, updated_at = CURRENT_TIMESTAMP WHERE id = ?', [id]);
      res.json({ message: 'Product deactivated successfully (soft delete)' });
    } else {
      // Hard delete if no orders (product_images will be deleted due to CASCADE)
      await run('DELETE FROM products WHERE id = ?', [id]);
      res.json({ message: 'Product deleted successfully' });
    }
  } catch (error) {
    console.error('Delete product error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get product categories (public)
router.get('/categories/list', async (req, res) => {
  try {
    const categories = await query(
      'SELECT DISTINCT category FROM products WHERE is_active = 1 AND category IS NOT NULL ORDER BY category'
    );

    res.json({
      categories: categories.map(cat => cat.category)
    });
  } catch (error) {
    console.error('Get categories error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get product statistics (admin only)
router.get('/stats/overview', authenticateToken, authorizeRoles('admin'), async (req, res) => {
  try {
    const totalProducts = await queryOne('SELECT COUNT(*) as count FROM products');
    const activeProducts = await queryOne('SELECT COUNT(*) as count FROM products WHERE is_active = 1');
    const lowStockProducts = await queryOne('SELECT COUNT(*) as count FROM products WHERE stock_quantity <= 10 AND is_active = 1');
    const totalValue = await queryOne('SELECT SUM(price * stock_quantity) as total FROM products WHERE is_active = 1');

    res.json({
      stats: {
        totalProducts: totalProducts.count,
        activeProducts: activeProducts.count,
        lowStockProducts: lowStockProducts.count,
        totalInventoryValue: totalValue.total || 0
      }
    });
  } catch (error) {
    console.error('Get product stats error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
