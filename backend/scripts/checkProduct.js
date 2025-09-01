const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, '../database.sqlite');
const db = new sqlite3.Database(dbPath);

const productId = 163;

// Function to check product details
const checkProduct = () => {
  return new Promise((resolve, reject) => {
    console.log(`🔍 Checking product ${productId} details...`);

    db.get(
      `SELECT p.id, p.name, p.description, p.price, p.category, p.stock_quantity,
              GROUP_CONCAT(pi.file_url) as file_urls,
              GROUP_CONCAT(pi.file_type) as file_types,
              GROUP_CONCAT(pi.file_name) as file_names,
              GROUP_CONCAT(pi.is_primary) as primary_flags,
              GROUP_CONCAT(pi.media_order) as media_orders
       FROM products p
       LEFT JOIN product_images pi ON p.id = pi.product_id
       WHERE p.id = ?
       GROUP BY p.id`,
      [productId],
      (err, row) => {
        if (err) {
          console.error('Error fetching product:', err);
          reject(err);
          return;
        }

        if (!row) {
          console.error('Product not found!');
          reject(new Error('Product not found'));
          return;
        }

        console.log('\n📦 Product Details:');
        console.log(`🆔 ID: ${row.id}`);
        console.log(`📝 Name: ${row.name}`);
        console.log(`📄 Description: ${row.description}`);
        console.log(`💰 Price: $${row.price}`);
        console.log(`🏷️ Category: ${row.category}`);
        console.log(`📊 Stock: ${row.stock_quantity}`);

        if (row.file_urls) {
          const fileUrls = row.file_urls.split(',');
          const fileTypes = row.file_types.split(',');
          const fileNames = row.file_names.split(',');
          const primaryFlags = row.primary_flags.split(',');
          const mediaOrders = row.media_orders.split(',');

          console.log('\n🖼️ Media Files:');
          for (let i = 0; i < fileUrls.length; i++) {
            const isPrimary = primaryFlags[i] === '1' ? '⭐ PRIMARY' : '';
            const type = fileTypes[i] === '3d' ? '🎲 3D OBJECT' : '🖼️ IMAGE';
            console.log(`${i + 1}. ${type} ${isPrimary}`);
            console.log(`   📄 Name: ${fileNames[i]}`);
            console.log(`   🔗 URL: ${fileUrls[i]}`);
            console.log(`   📊 Order: ${mediaOrders[i]}`);
            console.log('');
          }

          // Count by type
          const imageCount = fileTypes.filter(type => type === 'image').length;
          const objCount = fileTypes.filter(type => type === '3d').length;
          console.log(`📈 Summary: ${imageCount} images, ${objCount} 3D objects`);
        } else {
          console.log('\n❌ No media files found');
        }

        resolve();
      }
    );
  });
};

// Run the check
checkProduct()
  .then(() => {
    console.log('✅ Product check completed!');
    process.exit(0);
  })
  .catch((err) => {
    console.error('❌ Error checking product:', err);
    process.exit(1);
  });
