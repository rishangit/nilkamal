const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, '../database.sqlite');
const db = new sqlite3.Database(dbPath);

// Product categories and their image themes
const categories = [
  {
    name: 'furniture',
    products: [
      {
        name: 'Ergonomic Office Chair',
        description: 'Premium ergonomic office chair with adjustable lumbar support, breathable mesh back, and memory foam seat cushion. Perfect for long work hours.',
        price: 1299.99,
        stock: 45
      },
      {
        name: 'Modern Dining Table',
        description: 'Contemporary 6-seater dining table with solid wood construction and sleek design. Perfect for family gatherings and dinner parties.',
        price: 899.99,
        stock: 28
      },
      {
        name: 'Comfortable Sofa Set',
        description: '3-seater premium sofa set with high-density foam cushions and durable fabric. Available in multiple colors.',
        price: 1599.99,
        stock: 32
      },
      {
        name: 'Queen Size Bed Frame',
        description: 'Elegant queen-size bed frame with upholstered headboard and sturdy metal frame. Easy assembly included.',
        price: 699.99,
        stock: 38
      },
      {
        name: 'Study Desk',
        description: 'Modern study desk with built-in storage drawers and cable management. Perfect for home office setup.',
        price: 449.99,
        stock: 52
      },
      {
        name: 'Bookshelf Unit',
        description: '5-tier bookshelf with adjustable shelves and solid wood construction. Great for organizing books and decor.',
        price: 299.99,
        stock: 41
      },
      {
        name: 'Coffee Table',
        description: 'Contemporary coffee table with tempered glass top and metal legs. Includes hidden storage compartment.',
        price: 399.99,
        stock: 35
      },
      {
        name: 'Wardrobe Cabinet',
        description: 'Spacious wardrobe with hanging rail, shelves, and mirror door. Perfect for bedroom organization.',
        price: 799.99,
        stock: 26
      },
      {
        name: 'TV Stand',
        description: 'Modern TV stand with cable management and storage shelves. Supports up to 65-inch TVs.',
        price: 349.99,
        stock: 48
      },
      {
        name: 'Accent Chair',
        description: 'Stylish accent chair with velvet upholstery and gold-finished legs. Perfect for living room or bedroom.',
        price: 549.99,
        stock: 33
      }
    ]
  },
  {
    name: 'electronics',
    products: [
      {
        name: 'Wireless Bluetooth Headphones',
        description: 'Premium noise-cancelling wireless headphones with 30-hour battery life and crystal-clear sound quality.',
        price: 299.99,
        stock: 67
      },
      {
        name: 'Smart LED TV',
        description: '55-inch 4K Ultra HD Smart LED TV with HDR support and built-in streaming apps.',
        price: 899.99,
        stock: 23
      },
      {
        name: 'Gaming Laptop',
        description: 'High-performance gaming laptop with RTX graphics, 16GB RAM, and 512GB SSD storage.',
        price: 1499.99,
        stock: 18
      },
      {
        name: 'Wireless Keyboard',
        description: 'Mechanical wireless keyboard with RGB backlighting and ergonomic design for comfortable typing.',
        price: 129.99,
        stock: 89
      },
      {
        name: 'Gaming Mouse',
        description: 'Precision gaming mouse with adjustable DPI, programmable buttons, and RGB lighting effects.',
        price: 79.99,
        stock: 94
      },
      {
        name: 'Bluetooth Speaker',
        description: 'Portable Bluetooth speaker with 360-degree sound, waterproof design, and 20-hour battery life.',
        price: 159.99,
        stock: 76
      },
      {
        name: 'Tablet Computer',
        description: '10-inch tablet with high-resolution display, 128GB storage, and long battery life for productivity.',
        price: 399.99,
        stock: 42
      },
      {
        name: 'Smart Watch',
        description: 'Fitness smartwatch with heart rate monitor, GPS tracking, and smartphone notifications.',
        price: 249.99,
        stock: 58
      },
      {
        name: 'Wireless Earbuds',
        description: 'True wireless earbuds with active noise cancellation and touch controls for hands-free operation.',
        price: 199.99,
        stock: 71
      },
      {
        name: 'Desktop Monitor',
        description: '27-inch curved gaming monitor with 144Hz refresh rate and 1ms response time for smooth gameplay.',
        price: 349.99,
        stock: 39
      }
    ]
  },
  {
    name: 'clothing',
    products: [
      {
        name: 'Casual T-Shirt',
        description: 'Premium cotton casual t-shirt with comfortable fit and stylish design. Available in multiple colors.',
        price: 29.99,
        stock: 156
      },
      {
        name: 'Denim Jeans',
        description: 'Classic denim jeans with stretch fabric for comfort and durability. Multiple sizes available.',
        price: 79.99,
        stock: 98
      },
      {
        name: 'Hooded Sweatshirt',
        description: 'Warm and comfortable hooded sweatshirt with kangaroo pocket and adjustable drawstring.',
        price: 59.99,
        stock: 87
      },
      {
        name: 'Formal Shirt',
        description: 'Professional formal shirt with wrinkle-resistant fabric and classic collar design.',
        price: 89.99,
        stock: 73
      },
      {
        name: 'Winter Jacket',
        description: 'Insulated winter jacket with waterproof exterior and warm lining for cold weather protection.',
        price: 199.99,
        stock: 45
      },
      {
        name: 'Summer Dress',
        description: 'Lightweight summer dress with floral pattern and adjustable straps for comfortable fit.',
        price: 69.99,
        stock: 64
      },
      {
        name: 'Athletic Shorts',
        description: 'Moisture-wicking athletic shorts with built-in liner and comfortable elastic waistband.',
        price: 39.99,
        stock: 112
      },
      {
        name: 'Polo Shirt',
        description: 'Classic polo shirt with breathable fabric and embroidered logo for professional appearance.',
        price: 49.99,
        stock: 89
      },
      {
        name: 'Cardigan Sweater',
        description: 'Soft knit cardigan sweater with button closure and comfortable fit for layering.',
        price: 89.99,
        stock: 67
      },
      {
        name: 'Formal Pants',
        description: 'Professional formal pants with pleated front and comfortable stretch fabric for all-day wear.',
        price: 99.99,
        stock: 58
      }
    ]
  },
  {
    name: 'books',
    products: [
      {
        name: 'Pride and Prejudice',
        description: 'Classic romance novel by Jane Austen. A timeless story of love, marriage, and social class in 19th century England.',
        price: 19.99,
        stock: 234
      },
      {
        name: 'The Hobbit',
        description: 'Fantasy novel by J.R.R. Tolkien. Follow Bilbo Baggins on his epic journey with thirteen dwarves.',
        price: 24.99,
        stock: 187
      },
      {
        name: 'The Catcher in the Rye',
        description: 'Coming-of-age novel by J.D. Salinger. A classic story of teenage alienation and identity.',
        price: 21.99,
        stock: 156
      },
      {
        name: 'Lord of the Flies',
        description: 'Allegorical novel by William Golding. A powerful story about human nature and civilization.',
        price: 18.99,
        stock: 198
      },
      {
        name: 'Animal Farm',
        description: 'Political allegory by George Orwell. A satirical story about power, corruption, and revolution.',
        price: 16.99,
        stock: 223
      },
      {
        name: 'The Alchemist',
        description: 'Philosophical novel by Paulo Coelho. A journey of self-discovery and following one\'s dreams.',
        price: 22.99,
        stock: 167
      },
      {
        name: 'The Little Prince',
        description: 'Poetic tale by Antoine de Saint-Exupéry. A beautiful story about love, friendship, and the meaning of life.',
        price: 17.99,
        stock: 189
      },
      {
        name: '1984',
        description: 'Dystopian novel by George Orwell. A chilling vision of totalitarian surveillance and control.',
        price: 20.99,
        stock: 145
      },
      {
        name: 'To Kill a Mockingbird',
        description: 'Classic novel by Harper Lee. A powerful story about racial injustice and moral growth.',
        price: 23.99,
        stock: 178
      },
      {
        name: 'The Great Gatsby',
        description: 'American classic by F. Scott Fitzgerald. A story of the Jazz Age and the American Dream.',
        price: 19.99,
        stock: 201
      }
    ]
  }
];

// PNG Images without backgrounds for each category
const imageUrls = {
  furniture: [
    'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop&crop=center&bg=transparent&fm=png',
    'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&h=600&fit=crop&crop=center&bg=transparent&fm=png',
    'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=800&h=600&fit=crop&crop=center&bg=transparent&fm=png',
    'https://images.unsplash.com/photo-1503602642458-232111445657?w=800&h=600&fit=crop&crop=center&bg=transparent&fm=png',
    'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop&crop=center&bg=transparent&fm=png',
    'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&h=600&fit=crop&crop=center&bg=transparent&fm=png',
    'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=800&h=600&fit=crop&crop=center&bg=transparent&fm=png'
  ],
  electronics: [
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=600&fit=crop&crop=center&bg=transparent&fm=png',
    'https://images.unsplash.com/photo-1526738549149-8e07eca6c147?w=800&h=600&fit=crop&crop=center&bg=transparent&fm=png',
    'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&h=600&fit=crop&crop=center&bg=transparent&fm=png',
    'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=800&h=600&fit=crop&crop=center&bg=transparent&fm=png',
    'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&h=600&fit=crop&crop=center&bg=transparent&fm=png',
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=600&fit=crop&crop=center&bg=transparent&fm=png',
    'https://images.unsplash.com/photo-1526738549149-8e07eca6c147?w=800&h=600&fit=crop&crop=center&bg=transparent&fm=png'
  ],
  clothing: [
    'https://images.unsplash.com/photo-1445205170230-053b83016050?w=800&h=600&fit=crop&crop=center&bg=transparent&fm=png',
    'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&h=600&fit=crop&crop=center&bg=transparent&fm=png',
    'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&h=600&fit=crop&crop=center&bg=transparent&fm=png',
    'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800&h=600&fit=crop&crop=center&bg=transparent&fm=png',
    'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&h=600&fit=crop&crop=center&bg=transparent&fm=png',
    'https://images.unsplash.com/photo-1445205170230-053b83016050?w=800&h=600&fit=crop&crop=center&bg=transparent&fm=png',
    'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&h=600&fit=crop&crop=center&bg=transparent&fm=png'
  ],
  books: [
    'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=800&h=600&fit=crop&crop=center&bg=transparent&fm=png',
    'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&h=600&fit=crop&crop=center&bg=transparent&fm=png',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop&crop=center&bg=transparent&fm=png',
    'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800&h=600&fit=crop&crop=center&bg=transparent&fm=png',
    'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=800&h=600&fit=crop&crop=center&bg=transparent&fm=png',
    'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&h=600&fit=crop&crop=center&bg=transparent&fm=png',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop&crop=center&bg=transparent&fm=png'
  ]
};

// Function to get random number of images (1-7) for a product
const getRandomImageCount = () => {
  return Math.floor(Math.random() * 7) + 1; // 1 to 7 images
};

// Function to get random image URLs for a category
const getRandomImages = (category, count) => {
  const urls = imageUrls[category] || imageUrls.furniture;
  const selectedUrls = [];
  
  for (let i = 0; i < count; i++) {
    const randomUrl = urls[Math.floor(Math.random() * urls.length)];
    selectedUrls.push(randomUrl);
  }
  
  return selectedUrls;
};

// Function to seed products with multiple images
const seedProducts = () => {
  return new Promise((resolve, reject) => {
    console.log('🌱 Starting to seed products with multiple images...');

    // Clear existing products and images
    db.run('DELETE FROM product_images', (err) => {
      if (err) {
        console.error('Error clearing product images:', err);
        reject(err);
        return;
      }
      
      db.run('DELETE FROM products', (err) => {
        if (err) {
          console.error('Error clearing products:', err);
          reject(err);
          return;
        }

        console.log('✅ Cleared existing products and images');

        const insertProduct = db.prepare(`
          INSERT INTO products (name, description, price, category, stock_quantity, is_active)
          VALUES (?, ?, ?, ?, ?, ?)
        `);

        const insertImage = db.prepare(`
          INSERT INTO product_images (product_id, file_url, file_type, file_name, file_size, media_order, is_primary)
          VALUES (?, ?, ?, ?, ?, ?, ?)
        `);

        let insertedCount = 0;
        const totalProducts = categories.reduce((sum, cat) => sum + cat.products.length, 0);

        categories.forEach(category => {
          category.products.forEach(product => {
            insertProduct.run([
              product.name,
              product.description,
              product.price,
              category.name,
              product.stock,
              1
            ], function(err) {
              if (err) {
                console.error('Error inserting product:', err);
              } else {
                const productId = this.lastID;
                const imageCount = getRandomImageCount();
                const images = getRandomImages(category.name, imageCount);
                
                console.log(`✅ Inserted product ${insertedCount + 1}/${totalProducts}: ${product.name} with ${imageCount} images`);

                // Insert images for this product
                images.forEach((imageUrl, index) => {
                  insertImage.run([
                    productId,
                    imageUrl,
                    'image', // file_type
                    `product_${productId}_image_${index + 1}.png`, // file_name
                    1024 * 1024, // file_size (1MB placeholder)
                    index, // media_order
                    index === 0 ? 1 : 0 // First image is primary
                  ], (err) => {
                    if (err) {
                      console.error('Error inserting image:', err);
                    }
                  });
                });

                insertedCount++;

                if (insertedCount === totalProducts) {
                  insertProduct.finalize((err) => {
                    if (err) {
                      console.error('Error finalizing product insertions:', err);
                      reject(err);
                    } else {
                      insertImage.finalize((err) => {
                        if (err) {
                          console.error('Error finalizing image insertions:', err);
                          reject(err);
                        } else {
                          console.log(`🎉 Successfully seeded ${insertedCount} products with multiple images!`);
                          resolve();
                        }
                      });
                    }
                  });
                }
              }
            });
          });
        });
      });
    });
  });
};

// Run the seeding
seedProducts()
  .then(() => {
    console.log('✅ Database seeding completed successfully!');
    process.exit(0);
  })
  .catch((err) => {
    console.error('❌ Error seeding database:', err);
    process.exit(1);
  });
