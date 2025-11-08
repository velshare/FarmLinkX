-- Connect to database
USE farmlinkx;

-- Check all users
SELECT * FROM users;

-- Check all products
SELECT * FROM products;

-- Check all subscription plans
SELECT * FROM subscription_plans;

-- Check all orders
SELECT * FROM orders;

-- Check order items with product details
SELECT oi.*, p.name as product_name, o.order_number 
FROM order_items oi 
JOIN products p ON oi.product_id = p.id 
JOIN orders o ON oi.order_id = o.id;

-- Check all subscriptions with plan details
SELECT s.*, sp.name as plan_name, sp.price 
FROM subscriptions s 
JOIN subscription_plans sp ON s.plan_id = sp.id;

-- Count records in each table
SELECT 'users' as table_name, COUNT(*) as count FROM users
UNION ALL
SELECT 'products', COUNT(*) FROM products
UNION ALL
SELECT 'subscription_plans', COUNT(*) FROM subscription_plans
UNION ALL
SELECT 'orders', COUNT(*) FROM orders
UNION ALL
SELECT 'order_items', COUNT(*) FROM order_items
UNION ALL
SELECT 'subscriptions', COUNT(*) FROM subscriptions;