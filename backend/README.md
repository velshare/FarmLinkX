# FarmLinkX Backend

## Setup Instructions

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. PostgreSQL Setup
1. Install PostgreSQL on your system
2. Create database and run the SQL script:
```bash
psql -U postgres
\i config/database.sql
```

### 3. Environment Configuration
Update `.env` file with your actual values:
- Database credentials
- JWT secret key
- Razorpay API keys

### 4. Run the Server
```bash
# Development
npm run dev

# Production
npm start
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Products
- `GET /api/products` - Get all products
- `GET /api/products/plans` - Get subscription plans

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders/my-orders` - Get user orders

### Subscriptions
- `POST /api/subscriptions` - Create subscription
- `GET /api/subscriptions/my-subscriptions` - Get user subscriptions

## Deployment Options

### Easy Deployment (Recommended)
1. **Railway.app** - PostgreSQL + Backend hosting
2. **Render.com** - Free tier available
3. **Vercel** - For frontend deployment

### Steps to Deploy on Railway:
1. Push code to GitHub
2. Connect Railway to your GitHub repo
3. Add environment variables
4. Deploy automatically

## Database Schema
- `users` - User accounts and profiles
- `products` - Product catalog
- `subscription_plans` - Available subscription plans
- `orders` - Customer orders
- `order_items` - Order line items
- `subscriptions` - Active subscriptions