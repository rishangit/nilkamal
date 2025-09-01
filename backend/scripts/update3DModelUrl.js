const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, '../database.sqlite');
const db = new sqlite3.Database(dbPath);

const productId = 163;
const newModelUrl = 'http://localhost:3001/models/sample-cube.obj';

// Function to update 3D model URL
const update3DModelUrl = () => {
  return new Promise((resolve, reject) => {
    console.log('🔧 Updating 3D model URL...');
    console.log(`🆔 Product ID: ${productId}`);
    console.log(`🔗 New URL: ${newModelUrl}`);

    // Update the 3D model URL for the specific product
    db.run(
      `UPDATE product_images 
       SET file_url = ?, file_name = 'sample-cube.obj'
       WHERE product_id = ? AND file_type = '3d'`,
      [newModelUrl, productId],
      function(err) {
        if (err) {
          console.error('❌ Error updating 3D model URL:', err);
          reject(err);
        } else {
          console.log(`✅ Successfully updated 3D model URL for product ${productId}!`);
          console.log(`📊 Rows affected: ${this.changes}`);
          resolve();
        }
      }
    );
  });
};

// Run the update
update3DModelUrl()
  .then(() => {
    console.log('🎉 3D model URL update completed successfully!');
    process.exit(0);
  })
  .catch((err) => {
    console.error('❌ Error updating 3D model URL:', err);
    process.exit(1);
  });
