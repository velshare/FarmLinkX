const express = require('express');
const pool = require('../config/database');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Create subscription
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { planId, paymentId, deliveryAddress } = req.body;
    
    // Calculate start and end dates
    const startDate = new Date().toISOString().split('T')[0];
    const endDate = new Date();
    endDate.setDate(endDate.getDate() + 30);
    const endDateStr = endDate.toISOString().split('T')[0];
    
    const result = await pool.query(
      'INSERT INTO subscriptions (user_id, plan_id, start_date, end_date, payment_method, status) VALUES ($1, $2, $3, $4, $5, $6) RETURNING id',
      [req.user.id, planId, startDate, endDateStr, 'razorpay', 'active']
    );
    
    res.status(201).json({
      message: 'Subscription created successfully',
      subscriptionId: `SUB${result.rows[0].id}`
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get user subscriptions
router.get('/my-subscriptions', authenticateToken, async (req, res) => {
  try {
    const subscriptions = await pool.query(`
      SELECT s.*, sp.name as plan_name, sp.price, sp.features
      FROM subscriptions s
      JOIN subscription_plans sp ON s.plan_id = sp.id
      WHERE s.user_id = $1
      ORDER BY s.created_at DESC
    `, [req.user.id]);
    
    res.json(subscriptions.rows);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;