USE farmlinkx;

-- Insert sample products if they don't exist
INSERT IGNORE INTO products (name, price, description) VALUES
('Fresh Milk', 50.00, 'Fresh organic milk from our farm'),
('Organic Vegetables', 120.00, 'Mixed organic vegetables'),
('Pure Honey', 350.00, 'Pure natural honey'),
('Fresh Ghee', 550.00, 'Fresh homemade ghee'),
('Organic Grains', 180.00, 'Organic grain mix'),
('Farm Fresh Eggs', 90.00, 'Fresh farm eggs');

-- Insert subscription plans if they don't exist
INSERT IGNORE INTO subscription_plans (name, price, duration_days, features) VALUES
('Basic Plan', 999.00, 30, JSON_ARRAY('Weekly delivery of milk', '5% discount on all products', 'Free delivery')),
('Premium Plan', 1999.00, 30, JSON_ARRAY('Daily delivery of milk', 'Weekly vegetable basket', '15% discount on all products', 'Free delivery', 'Priority support')),
('Family Plan', 2999.00, 30, JSON_ARRAY('Daily delivery of milk & eggs', 'Weekly vegetable & fruits basket', '20% discount on all products', 'Free delivery', 'Priority support', 'Monthly honey jar'));

-- Add is_admin column if it doesn't exist
ALTER TABLE users ADD COLUMN is_admin BOOLEAN DEFAULT FALSE;

-- Create admin user if doesn't exist
INSERT IGNORE INTO users (name, email, password, is_admin) VALUES
('Admin', 'admin@gmail.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 1);