const express = require('express');
const Razorpay = require('razorpay');
const pool = require('../config/database');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// Create order
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { items, totalAmount, paymentId, paymentMethod, deliveryAddress } = req.body;
    
    // Generate order number
    const orderNumber = 'ORD' + Date.now();
    
    // Create order
    const orderResult = await pool.query(
      'INSERT INTO orders (user_id, order_number, total_amount, payment_method, shipping_address, status, payment_status) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING id',
      [req.user.id, orderNumber, totalAmount, paymentMethod, deliveryAddress, 'confirmed', 'paid']
    );
    
    const orderId = orderResult.rows[0].id;
    
    // Add order items
    for (const item of items) {
      const productResult = await pool.query('SELECT price FROM products WHERE id = $1', [item.id]);
      const price = productResult.rows[0].price;
      const subtotal = price * item.quantity;
      
      await pool.query(
        'INSERT INTO order_items (order_id, product_id, quantity, price, subtotal) VALUES ($1, $2, $3, $4, $5)',
        [orderId, item.id, item.quantity, price, subtotal]
      );
    }
    
    res.status(201).json({
      message: 'Order created successfully',
      orderId: orderNumber
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get user orders
router.get('/my-orders', authenticateToken, async (req, res) => {
  try {
    const orders = await pool.query(`
      SELECT o.*, 
             STRING_AGG(CONCAT(p.name, ' (', oi.quantity, ')'), ', ') as items
      FROM orders o
      LEFT JOIN order_items oi ON o.id = oi.order_id
      LEFT JOIN products p ON oi.product_id = p.id
      WHERE o.user_id = $1
      GROUP BY o.id
      ORDER BY o.created_at DESC
    `, [req.user.id]);
    
    res.json(orders.rows);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;