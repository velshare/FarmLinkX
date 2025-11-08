const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, '../database.sqlite');
const db = new sqlite3.Database(dbPath);

// Initialize database with tables
db.serialize(() => {
  // Users table
  db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    phone TEXT,
    address TEXT,
    is_admin BOOLEAN DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Products table
  db.run(`CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    price REAL NOT NULL,
    image_url TEXT,
    description TEXT,
    stock_quantity INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT 1,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Insert sample products
  db.run(`INSERT OR IGNORE INTO products (id, name, price, image_url, description, stock_quantity) VALUES
    (1, 'Fresh Milk', 50.00, 'https://images.unsplash.com/photo-1563636619-e9143da7973b', 'Fresh organic milk', 100),
    (2, 'Organic Vegetables', 120.00, 'https://images.unsplash.com/photo-1540420773420-3366772f4999', 'Mixed vegetables', 50),
    (3, 'Pure Honey', 350.00, 'https://images.unsplash.com/photo-1587049352846-4a222e784d38', 'Pure honey', 30),
    (4, 'Fresh Ghee', 550.00, 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b', 'Fresh ghee', 25),
    (5, 'Organic Grains', 180.00, 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea', 'Organic grains', 40),
    (6, 'Farm Fresh Eggs', 90.00, 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f', 'Fresh eggs', 60)`);
});

module.exports = db;