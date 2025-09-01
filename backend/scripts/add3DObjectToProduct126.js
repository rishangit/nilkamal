const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');

const dbPath = path.join(__dirname, '../database.sqlite');
const db = new sqlite3.Database(dbPath);

// 3D object file path
const objFilePath = path.join(__dirname, '../../forntend_new/public/models/126.obj');
const productId = 126;

// Function to get file size
const getFileSize = (filePath) => {
  try {
    const stats = fs.statSync(filePath);
    return stats.size;
  } catch (error) {
    console.error('Error getting file size:', error);
    return 0;
  }
};

// Function to add 3D object to product
const add3DObject = () => {
  return new Promise((resolve, reject) => {
    console.log('🔧 Adding 3D object to product...');
    console.log(`📁 File: ${objFilePath}`);
    console.log(`🆔 Product ID: ${productId}`);

    // Check if file exists
    if (!fs.existsSync(objFilePath)) {
      console.error('❌ 3D object file not found!');
      reject(new Error('3D object file not found'));
      return;
    }

    const fileName = path.basename(objFilePath);
    const fileSize = getFileSize(objFilePath);
    const modelUrl = 'http://localhost:3001/models/126.obj';

    console.log(`📄 File name: ${fileName}`);
    console.log(`📏 File size: ${fileSize} bytes`);
    console.log(`🔗 Model URL: ${modelUrl}`);

    // Get the current highest media_order for this product
    db.get(
      'SELECT MAX(media_order) as max_order FROM product_images WHERE product_id = ?',
      [productId],
      (err, row) => {
        if (err) {
          console.error('Error getting max media order:', err);
          reject(err);
          return;
        }

        const nextOrder = (row.max_order || 0) + 1;
        console.log(`📊 Next media order: ${nextOrder}`);

        // Insert the 3D object
        db.run(
          `INSERT INTO product_images (
            product_id,
            file_url,
            file_type,
            file_name,
            file_size,
            media_order,
            is_primary
          ) VALUES (?, ?, ?, ?, ?, ?, ?)`,
          [
            productId,
            modelUrl, // Using public URL
            '3d',
            fileName,
            fileSize,
            nextOrder,
            0 // Not primary (keep existing primary image)
          ],
          function(err) {
            if (err) {
              console.error('❌ Error inserting 3D object:', err);
              reject(err);
            } else {
              console.log(`✅ Successfully added 3D object to product ${productId}!`);
              console.log(`🆔 Inserted record ID: ${this.lastID}`);
              resolve();
            }
          }
        );
      }
    );
  });
};

// Run the script
add3DObject()
  .then(() => {
    console.log('🎉 3D object addition completed successfully!');
    process.exit(0);
  })
  .catch((err) => {
    console.error('❌ Error adding 3D object:', err);
    process.exit(1);
  });
