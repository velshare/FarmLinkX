const pool = require('./config/database');
const fs = require('fs');
const path = require('path');

async function setupDatabase() {
  console.log('🚀 Setting up PostgreSQL database...\n');
  
  try {
    // Read and execute the SQL setup file
    const sqlFile = path.join(__dirname, 'config/postgresql_setup.sql');
    const sql = fs.readFileSync(sqlFile, 'utf8');
    
    // Split SQL commands and execute them
    const commands = sql.split(';').filter(cmd => cmd.trim());
    
    for (const command of commands) {
      if (command.trim()) {
        await pool.query(command);
      }
    }
    
    console.log('✅ Database tables created successfully');
    console.log('✅ Sample data inserted');
    console.log('✅ Admin user created (admin@gmail.com / admin123)');
    
    // Verify the setup
    await verifyDatabase();
    
  } catch (error) {
    console.error('❌ Error setting up database:', error.message);
  } finally {
    await pool.end();
  }
}

async function verifyDatabase() {
  console.log('\n🔍 Verifying database setup...\n');
  
  try {
    // Check table counts
    const tables = ['users', 'products', 'orders', 'order_items', 'subscription_plans', 'subscriptions'];
    
    for (const table of tables) {
      const result = await pool.query(`SELECT COUNT(*) FROM ${table}`);
      console.log(`📊 ${table}: ${result.rows[0].count} records`);
    }
    
    // Check admin user
    const adminResult = await pool.query('SELECT name, email FROM users WHERE is_admin = true');
    if (adminResult.rows.length > 0) {
      console.log(`👤 Admin User: ${adminResult.rows[0].name} (${adminResult.rows[0].email})`);
    }
    
    // Check sample products
    const productsResult = await pool.query('SELECT name, price, stock_quantity FROM products LIMIT 3');
    if (productsResult.rows.length > 0) {
      console.log('🛒 Sample Products:');
      productsResult.rows.forEach(product => {
        console.log(`   - ${product.name}: ₹${product.price} (Stock: ${product.stock_quantity})`);
      });
    }
    
    console.log('\n✅ Database verification completed!');
    
  } catch (error) {
    console.error('❌ Error verifying database:', error.message);
  }
}

setupDatabase();