const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

async function initializeDatabase() {
  try {
    // Create connection without database first
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      port: process.env.DB_PORT || 3306,
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || 'system',
      multipleStatements: true
    });

    console.log('Connected to MySQL server');

    // Read and execute the SQL file
    const sqlFile = fs.readFileSync(path.join(__dirname, 'init-database.sql'), 'utf8');
    await connection.execute(sqlFile);

    console.log('✅ Database initialized successfully');
    console.log('✅ Admin user created: admin@gmail.com / admin123');
    console.log('✅ Sample products and subscription plans added');

    await connection.end();
  } catch (error) {
    console.error('❌ Error initializing database:', error.message);
    process.exit(1);
  }
}

initializeDatabase();