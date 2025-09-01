const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = process.env.DB_PATH || './database.sqlite';
const db = new sqlite3.Database(dbPath);

const migrateToMedia = () => {
  return new Promise((resolve, reject) => {
    console.log('🔄 Starting database migration to support 3D objects...');
    
    db.serialize(() => {
      // Check if migration is needed
      db.get("PRAGMA table_info(product_images)", (err, rows) => {
        if (err) {
          console.error('❌ Error checking table structure:', err);
          reject(err);
          return;
        }
        
        // Get all column names
        db.all("PRAGMA table_info(product_images)", (err, columns) => {
          if (err) {
            console.error('❌ Error getting column info:', err);
            reject(err);
            return;
          }
          
          const columnNames = columns.map(col => col.name);
          console.log('📋 Current columns:', columnNames);
          
          // Check if migration is already done
          if (columnNames.includes('file_type') && columnNames.includes('file_url')) {
            console.log('✅ Migration already completed. Database supports 3D objects.');
            resolve();
            return;
          }
          
          console.log('🔄 Migration needed. Starting migration process...');
          
          // Create backup of existing data
          console.log('💾 Creating backup of existing data...');
          db.run(`
            CREATE TABLE IF NOT EXISTS product_images_backup AS 
            SELECT * FROM product_images
          `, (err) => {
            if (err) {
              console.error('❌ Error creating backup:', err);
              reject(err);
              return;
            }
            
            console.log('✅ Backup created successfully');
            
            // Drop existing table
            console.log('🗑️ Dropping existing product_images table...');
            db.run('DROP TABLE product_images', (err) => {
              if (err) {
                console.error('❌ Error dropping table:', err);
                reject(err);
                return;
              }
              
              console.log('✅ Old table dropped');
              
              // Create new table with media support
              console.log('🏗️ Creating new product_images table with 3D support...');
              db.run(`
                CREATE TABLE product_images (
                  id INTEGER PRIMARY KEY AUTOINCREMENT,
                  product_id INTEGER NOT NULL,
                  file_url VARCHAR(500) NOT NULL,
                  file_type VARCHAR(20) DEFAULT 'image',
                  file_name VARCHAR(255),
                  file_size INTEGER,
                  is_primary BOOLEAN DEFAULT 0,
                  media_order INTEGER DEFAULT 0,
                  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                  FOREIGN KEY (product_id) REFERENCES products (id) ON DELETE CASCADE
                )
              `, (err) => {
                if (err) {
                  console.error('❌ Error creating new table:', err);
                  reject(err);
                  return;
                }
                
                console.log('✅ New table created');
                
                // Migrate existing data
                console.log('🔄 Migrating existing data...');
                db.run(`
                  INSERT INTO product_images (
                    product_id, 
                    file_url, 
                    file_type, 
                    file_name, 
                    file_size, 
                    is_primary, 
                    media_order, 
                    created_at
                  )
                  SELECT 
                    product_id,
                    image_url as file_url,
                    'image' as file_type,
                    '' as file_name,
                    0 as file_size,
                    is_primary,
                    image_order as media_order,
                    created_at
                  FROM product_images_backup
                `, (err) => {
                  if (err) {
                    console.error('❌ Error migrating data:', err);
                    reject(err);
                    return;
                  }
                  
                  console.log('✅ Data migration completed');
                  
                  // Drop backup table
                  console.log('🗑️ Cleaning up backup table...');
                  db.run('DROP TABLE product_images_backup', (err) => {
                    if (err) {
                      console.error('⚠️ Warning: Could not drop backup table:', err);
                    } else {
                      console.log('✅ Backup table cleaned up');
                    }
                    
                    console.log('🎉 Migration completed successfully!');
                    console.log('📊 Database now supports:');
                    console.log('   - Images (file_type: "image")');
                    console.log('   - 3D Objects (file_type: "3d")');
                    console.log('   - File metadata (name, size, order)');
                    console.log('   - Primary media selection');
                    
                    resolve();
                  });
                });
              });
            });
          });
        });
      });
    });
  });
};

// Run migration
migrateToMedia()
  .then(() => {
    console.log('✅ Migration script completed successfully');
    process.exit(0);
  })
  .catch((error) => {
    console.error('❌ Migration failed:', error);
    process.exit(1);
  });
