#!/bin/bash

echo "🚀 Starting FarmLinkX Project..."

# Kill any existing servers
killall node 2>/dev/null

# Start backend server
cd "/home/velu/Documents/Farm Linkx/backend"
echo "🗄️ Initializing database..."
node init-db.js
echo "📡 Starting backend server..."
nohup node server.js > server.log 2>&1 &

# Wait for server to start
sleep 3

# Check if server is running
if curl -s http://localhost:5002/api/health > /dev/null; then
    echo "✅ Backend server is running on port 5002"
else
    echo "❌ Backend server failed to start"
fi

# Open frontend
cd "/home/velu/Documents/Farm Linkx"
echo "🌐 Opening frontend..."
xdg-open index.html

echo "🎉 FarmLinkX is ready!"
echo "📝 Admin Login: admin@gmail.com / admin123"
echo "🛒 You can now:"
echo "   - Register new users"
echo "   - Add products to cart"
echo "   - Place orders"
echo "   - Subscribe to plans"