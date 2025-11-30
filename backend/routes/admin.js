const express = require('express');
const pool = require('../config/database');

const router = express.Router();

// Get dashboard stats
router.get('/stats', async (req, res) => {
  try {
    const [userCount] = await pool.execute('SELECT COUNT(*) as count FROM users');
    const [orderCount] = await pool.execute('SELECT COUNT(*) as count FROM orders');
    const [revenueResult] = await pool.execute('SELECT SUM(total_amount) as revenue FROM orders WHERE status = "completed"');
    const [subscriptionCount] = await pool.execute('SELECT COUNT(*) as count FROM subscriptions WHERE status = "active"');
    
    res.json({
      totalUsers: userCount[0].count,
      totalOrders: orderCount[0].count,
      totalRevenue: revenueResult[0].revenue || 0,
      activeSubscriptions: subscriptionCount[0].count
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get all users
router.get('/users', async (req, res) => {
  try {
    const [users] = await pool.execute('SELECT id, name, email, created_at FROM users WHERE is_admin = FALSE ORDER BY created_at DESC LIMIT 10');
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get all orders with customer details and items
router.get('/orders', async (req, res) => {
  try {
    const [orders] = await pool.execute(`
      SELECT o.id, o.order_number, o.total_amount, o.status, o.created_at,
             u.name as customer_name, u.email as customer_email,
             GROUP_CONCAT(CONCAT(p.name, ' (', oi.quantity, ')') SEPARATOR ', ') as items
      FROM orders o
      LEFT JOIN users u ON o.user_id = u.id
      LEFT JOIN order_items oi ON o.id = oi.order_id
      LEFT JOIN products p ON oi.product_id = p.id
      GROUP BY o.id, u.name, u.email
      ORDER BY o.created_at DESC
      LIMIT 20
    `);
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get all subscriptions
router.get('/subscriptions', async (req, res) => {
  try {
    const [subscriptions] = await pool.execute(`
      SELECT s.id, s.status, s.start_date, s.end_date, s.created_at,
             u.name as customer_name, u.email as customer_email,
             sp.name as plan_name, sp.price
      FROM subscriptions s
      LEFT JOIN users u ON s.user_id = u.id
      LEFT JOIN subscription_plans sp ON s.plan_id = sp.id
      ORDER BY s.created_at DESC
      LIMIT 20
    `);
    res.json(subscriptions);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update order status
router.put('/orders/:id/status', async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    
    await pool.execute('UPDATE orders SET status = ? WHERE id = ?', [status, id]);
    res.json({ message: 'Order status updated successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;