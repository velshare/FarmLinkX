        // Products loaded from database
        let products = [
            { id: 19, name: "Fresh Milk", price: 50.00, priceText: "₹50", image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
            { id: 20, name: "Organic Vegetables", price: 120.00, priceText: "₹120", image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
            { id: 21, name: "Pure Honey", price: 350.00, priceText: "₹350", image: "https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
            { id: 22, name: "Fresh Ghee", price: 550.00, priceText: "₹550", image: "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
            { id: 23, name: "Organic Rice", price: 180.00, priceText: "₹180", image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
            { id: 24, name: "Farm Fresh Eggs", price: 90.00, priceText: "₹90", image: "https://images.unsplash.com/photo-1518569656558-1f25e69d93d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
            { id: 25, name: "Organic Tomatoes", price: 80.00, priceText: "₹80", image: "https://media.istockphoto.com/id/466175630/photo/tomato-isolated-on-white-background.jpg?s=612x612&w=0&k=20&c=ELzCVzaiRMgiO7A5zQLkuws0N_lvPxrgJWPn7C7BXz0=" },
            { id: 26, name: "Fresh Paneer", price: 200.00, priceText: "₹200", image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
            { id: 27, name: "Organic Carrots", price: 60.00, priceText: "₹60", image: "https://images.unsplash.com/photo-1445282768818-728615cc910a?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
            { id: 28, name: "Fresh Yogurt", price: 70.00, priceText: "₹70", image: "https://static.vecteezy.com/system/resources/thumbnails/027/291/697/small/healthy-breakfast-with-fresh-greek-yogurt-free-png.png" }
        ];

        // Cart functionality
        let cart = JSON.parse(localStorage.getItem('cart')) || [];

        let subscriptionPlans = [
            { 
                id: 1, 
                name: "Basic Plan", 
                price: 999,
                priceText: "₹999/month", 
                features: ["Weekly delivery of milk", "5% discount on all products", "Free delivery"]
            },
            { 
                id: 2, 
                name: "Premium Plan", 
                price: 1999,
                priceText: "₹1999/month", 
                features: ["Daily delivery of milk", "Weekly vegetable basket", "15% discount on all products", "Free delivery", "Priority support"],
                featured: true
            },
            { 
                id: 3, 
                name: "Family Plan", 
                price: 2999,
                priceText: "₹2999/month", 
                features: ["Daily delivery of milk & eggs", "Weekly vegetable & fruits basket", "20% discount on all products", "Free delivery", "Priority support", "Monthly honey jar"]
            }
        ];

        let selectedSubscriptionPlan = null;

        // DOM Elements
        const loginBtn = document.getElementById('loginBtn');
        const signupBtn = document.getElementById('signupBtn');
        const adminLoginBtn = document.getElementById('adminLoginBtn');
        const logoutBtn = document.getElementById('logoutBtn');
        const cartBtn = document.getElementById('cartBtn');
        const loginModal = document.getElementById('loginModal');
        const signupModal = document.getElementById('signupModal');
        const cartModal = document.getElementById('cartModal');
        const checkoutModal = document.getElementById('checkoutModal');
        const subscriptionModal = document.getElementById('subscriptionModal');
        const closeModalBtns = document.querySelectorAll('.close-modal');
        const showSignup = document.getElementById('showSignup');
        const showLogin = document.getElementById('showLogin');
        const loginForm = document.getElementById('loginForm');
        const signupForm = document.getElementById('signupForm');
        const checkoutForm = document.getElementById('checkoutForm');
        const subscriptionForm = document.getElementById('subscriptionForm');
        const adminPanel = document.getElementById('adminPanel');
        const backToSiteBtn = document.getElementById('backToSite');
        const productsGrid = document.querySelector('.products-grid');
        const subscriptionPlansContainer = document.querySelector('.subscription-plans');
        const cartCount = document.getElementById('cartCount');
        const cartItems = document.getElementById('cartItems');
        const cartTotal = document.getElementById('cartTotal');
        const clearCartBtn = document.getElementById('clearCart');
        const checkoutBtn = document.getElementById('checkoutBtn');

        // Admin data will be loaded from API
        let adminData = {
            totalUsers: 0,
            totalOrders: 0,
            totalRevenue: "₹0",
            activeSubscriptions: 0,
            recentOrders: [],
            recentUsers: []
        };

        // Initialize the page
        document.addEventListener('DOMContentLoaded', function() {
            loadProducts();
            loadSubscriptionPlans();
            updateCartUI();
            
            // Check if user is already logged in
            const currentUser = JSON.parse(localStorage.getItem('currentUser'));
            if (currentUser) {
                updateAuthUI(currentUser);
            }
        });

        // Load products to the page
        function loadProducts() {
            productsGrid.innerHTML = '';
            products.forEach(product => {
                const productCard = document.createElement('div');
                productCard.className = 'product-card';
                productCard.innerHTML = `
                    <img src="${product.image}" alt="${product.name}" class="product-img">
                    <div class="product-info">
                        <h3>${product.name}</h3>
                        <div class="product-price">${product.priceText}</div>
                        <button class="btn btn-primary" onclick="addToCart(${product.id})">Add to Cart</button>
                    </div>
                `;
                productsGrid.appendChild(productCard);
            });
        }

        // Load subscription plans to the page
        function loadSubscriptionPlans() {
            subscriptionPlansContainer.innerHTML = '';
            subscriptionPlans.forEach(plan => {
                const planCard = document.createElement('div');
                planCard.className = `plan-card ${plan.featured ? 'featured' : ''}`;
                
                const featuresList = plan.features.map(feature => `<li>${feature}</li>`).join('');
                
                planCard.innerHTML = `
                    <h3 class="plan-name">${plan.name}</h3>
                    <div class="plan-price">${plan.priceText}</div>
                    <ul class="plan-features">
                        ${featuresList}
                    </ul>
                    <button class="btn btn-primary" onclick="subscribeToPlan(${plan.id})">Subscribe Now</button>
                `;
                subscriptionPlansContainer.appendChild(planCard);
            });
        }

        // Modal functionality
        loginBtn.addEventListener('click', () => {
            loginModal.style.display = 'flex';
        });

        signupBtn.addEventListener('click', () => {
            signupModal.style.display = 'flex';
        });

        cartBtn.addEventListener('click', () => {
            cartModal.style.display = 'flex';
            displayCartItems();
        });

        adminLoginBtn.addEventListener('click', () => {
            // Quick admin login
            adminLogin();
        });

        closeModalBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                loginModal.style.display = 'none';
                signupModal.style.display = 'none';
                cartModal.style.display = 'none';
                checkoutModal.style.display = 'none';
                subscriptionModal.style.display = 'none';
            });
        });

        showSignup.addEventListener('click', (e) => {
            e.preventDefault();
            loginModal.style.display = 'none';
            signupModal.style.display = 'flex';
        });

        showLogin.addEventListener('click', (e) => {
            e.preventDefault();
            signupModal.style.display = 'none';
            loginModal.style.display = 'flex';
        });

        // Admin login function
        async function adminLogin() {
            try {
                const response = await fetch('/api/auth/login', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        email: 'admin@gmail.com',
                        password: 'admin123'
                    })
                });

                const data = await response.json();
                
                if (response.ok) {
                    localStorage.setItem('currentUser', JSON.stringify(data.user));
                    localStorage.setItem('token', data.token);
                    showAdminPanel();
                    loadAdminData();
                } else {
                    alert('Admin login failed: ' + data.message);
                }
            } catch (error) {
                console.error('Admin login error:', error);
                alert('Admin login failed. Please try again.');
            }
        }

        // Show admin panel
        function showAdminPanel() {
            document.querySelector('header').style.display = 'none';
            document.querySelector('.hero').style.display = 'none';
            document.querySelector('#products').style.display = 'none';
            document.querySelector('#subscriptions').style.display = 'none';
            document.querySelector('.about').style.display = 'none';
            document.querySelector('footer').style.display = 'none';
            adminPanel.style.display = 'block';
        }

        // Back to site functionality
        backToSiteBtn.addEventListener('click', () => {
            document.querySelector('header').style.display = 'block';
            document.querySelector('.hero').style.display = 'block';
            document.querySelector('#products').style.display = 'block';
            document.querySelector('#subscriptions').style.display = 'block';
            document.querySelector('.about').style.display = 'block';
            document.querySelector('footer').style.display = 'block';
            adminPanel.style.display = 'none';
        });

        // Load admin data from API
        async function loadAdminData() {
            try {
                // Load stats
                const statsResponse = await fetch('/api/admin/stats');
                const stats = await statsResponse.json();
                
                document.getElementById('totalUsers').textContent = stats.totalUsers;
                document.getElementById('totalOrders').textContent = stats.totalOrders;
                document.getElementById('totalRevenue').textContent = `₹${stats.totalRevenue}`;
                document.getElementById('activeSubscriptions').textContent = stats.activeSubscriptions;

                // Load recent orders
                const ordersResponse = await fetch('/api/admin/orders');
                const orders = await ordersResponse.json();
                
                const ordersTableBody = document.querySelector('#ordersTable tbody');
                ordersTableBody.innerHTML = '';
                
                orders.forEach(order => {
                    const row = document.createElement('tr');
                    row.innerHTML = `
                        <td>#${order.order_number}</td>
                        <td>${order.customer_name}</td>
                        <td>₹${order.total_amount}</td>
                        <td><span class="status-badge status-${order.status}">${order.status}</span></td>
                        <td>${order.items || 'No items'}</td>
                    `;
                    ordersTableBody.appendChild(row);
                });

                // Load recent users
                const usersResponse = await fetch('/api/admin/users');
                const users = await usersResponse.json();
                
                const usersTableBody = document.querySelector('#usersTable tbody');
                usersTableBody.innerHTML = '';
                
                users.forEach(user => {
                    const row = document.createElement('tr');
                    const joinDate = new Date(user.created_at).toLocaleDateString();
                    row.innerHTML = `
                        <td>${user.name}</td>
                        <td>${user.email}</td>
                        <td>${joinDate}</td>
                    `;
                    usersTableBody.appendChild(row);
                });
                
            } catch (error) {
                console.error('Error loading admin data:', error);
            }
        }

        // Login form submission
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;

            try {
                const response = await fetch('/api/auth/login', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ email, password })
                });

                const data = await response.json();
                
                if (response.ok) {
                    localStorage.setItem('currentUser', JSON.stringify(data.user));
                    localStorage.setItem('token', data.token);
                    updateAuthUI(data.user);
                    loginModal.style.display = 'none';
                    loginForm.reset();
                } else {
                    alert('Login failed: ' + data.message);
                }
            } catch (error) {
                console.error('Login error:', error);
                alert('Login failed. Please try again.');
            }
        });

        // Signup form submission
        signupForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const name = document.getElementById('signupName').value;
            const email = document.getElementById('signupEmail').value;
            const password = document.getElementById('signupPassword').value;
            const phone = document.getElementById('signupPhone').value;
            const address = document.getElementById('signupAddress').value;

            try {
                const response = await fetch('/api/auth/register', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ name, email, password, phone, address })
                });

                const data = await response.json();
                
                if (response.ok) {
                    alert('Registration successful! Please login.');
                    signupModal.style.display = 'none';
                    loginModal.style.display = 'flex';
                    signupForm.reset();
                } else {
                    alert('Registration failed: ' + data.message);
                }
            } catch (error) {
                console.error('Registration error:', error);
                alert('Registration failed. Please try again.');
            }
        });

        // Update authentication UI
        function updateAuthUI(user) {
            if (user) {
                loginBtn.style.display = 'none';
                signupBtn.style.display = 'none';
                logoutBtn.style.display = 'inline-block';
                logoutBtn.textContent = `Logout (${user.name})`;
            } else {
                loginBtn.style.display = 'inline-block';
                signupBtn.style.display = 'inline-block';
                logoutBtn.style.display = 'none';
            }
        }

        // Logout functionality
        logoutBtn.addEventListener('click', () => {
            localStorage.removeItem('currentUser');
            localStorage.removeItem('token');
            updateAuthUI(null);
            // Hide admin panel if visible
            if (adminPanel.style.display === 'block') {
                backToSiteBtn.click();
            }
        });

        // Cart functionality
        function addToCart(productId) {
            const product = products.find(p => p.id === productId);
            if (product) {
                const existingItem = cart.find(item => item.id === productId);
                if (existingItem) {
                    existingItem.quantity += 1;
                } else {
                    cart.push({ ...product, quantity: 1 });
                }
                localStorage.setItem('cart', JSON.stringify(cart));
                updateCartUI();
            }
        }

        function removeFromCart(productId) {
            cart = cart.filter(item => item.id !== productId);
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartUI();
            displayCartItems();
        }

        function updateQuantity(productId, newQuantity) {
            if (newQuantity <= 0) {
                removeFromCart(productId);
                return;
            }
            
            const item = cart.find(item => item.id === productId);
            if (item) {
                item.quantity = newQuantity;
                localStorage.setItem('cart', JSON.stringify(cart));
                updateCartUI();
                displayCartItems();
            }
        }

        function updateCartUI() {
            const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
            const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            
            cartCount.textContent = totalItems;
            cartTotal.textContent = totalPrice.toFixed(2);
        }

        function displayCartItems() {
            cartItems.innerHTML = '';
            
            if (cart.length === 0) {
                cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
                return;
            }
            
            cart.forEach(item => {
                const cartItem = document.createElement('div');
                cartItem.className = 'cart-item';
                cartItem.innerHTML = `
                    <div class="cart-item-info">
                        <div class="cart-item-name">${item.name}</div>
                        <div class="cart-item-price">₹${item.price}</div>
                    </div>
                    <div class="cart-item-controls">
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity - 1})">-</button>
                        <span class="quantity">${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
                    </div>
                    <button class="remove-item" onclick="removeFromCart(${item.id})">Remove</button>
                `;
                cartItems.appendChild(cartItem);
            });
        }

        // Clear cart
        clearCartBtn.addEventListener('click', () => {
            cart = [];
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartUI();
            displayCartItems();
        });

        // Checkout functionality
        checkoutBtn.addEventListener('click', () => {
            const currentUser = JSON.parse(localStorage.getItem('currentUser'));
            if (!currentUser) {
                alert('Please login to proceed with checkout');
                cartModal.style.display = 'none';
                loginModal.style.display = 'flex';
                return;
            }
            
            if (cart.length === 0) {
                alert('Your cart is empty');
                return;
            }
            
            // Display checkout items
            const checkoutItems = document.getElementById('checkoutItems');
            const checkoutTotal = document.getElementById('checkoutTotal');
            
            checkoutItems.innerHTML = '';
            let total = 0;
            
            cart.forEach(item => {
                const itemTotal = item.price * item.quantity;
                total += itemTotal;
                
                const checkoutItem = document.createElement('div');
                checkoutItem.className = 'checkout-item';
                checkoutItem.innerHTML = `
                    <span>${item.name} x ${item.quantity}</span>
                    <span>₹${itemTotal.toFixed(2)}</span>
                `;
                checkoutItems.appendChild(checkoutItem);
            });
            
            checkoutTotal.textContent = total.toFixed(2);
            
            cartModal.style.display = 'none';
            checkoutModal.style.display = 'flex';
        });

        // Checkout form submission
        checkoutForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const currentUser = JSON.parse(localStorage.getItem('currentUser'));
            const token = localStorage.getItem('token');
            
            if (!currentUser || !token) {
                alert('Please login to place order');
                return;
            }
            
            const deliveryAddress = document.getElementById('deliveryAddress').value;
            const paymentMethod = document.getElementById('paymentMethod').value;
            
            const orderData = {
                items: cart.map(item => ({
                    product_id: item.id,
                    quantity: item.quantity,
                    price: item.price
                })),
                delivery_address: deliveryAddress,
                payment_method: paymentMethod,
                total_amount: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
            };
            
            try {
                const response = await fetch('/api/orders', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify(orderData)
                });
                
                const data = await response.json();
                
                if (response.ok) {
                    if (paymentMethod === 'razorpay') {
                        // Initialize Razorpay payment
                        const options = {
                            key: 'rzp_test_9WseLfh9L8zK5e',
                            amount: orderData.total_amount * 100,
                            currency: 'INR',
                            name: 'FarmLinkX',
                            description: 'Order Payment',
                            order_id: data.razorpay_order_id,
                            handler: function(response) {
                                alert('Payment successful! Order placed.');
                                cart = [];
                                localStorage.setItem('cart', JSON.stringify(cart));
                                updateCartUI();
                                checkoutModal.style.display = 'none';
                                checkoutForm.reset();
                            },
                            prefill: {
                                name: currentUser.name,
                                email: currentUser.email
                            }
                        };
                        
                        const rzp = new Razorpay(options);
                        rzp.open();
                    } else {
                        alert('Order placed successfully! You can pay on delivery.');
                        cart = [];
                        localStorage.setItem('cart', JSON.stringify(cart));
                        updateCartUI();
                        checkoutModal.style.display = 'none';
                        checkoutForm.reset();
                    }
                } else {
                    alert('Order failed: ' + data.message);
                }
            } catch (error) {
                console.error('Order error:', error);
                alert('Order failed. Please try again.');
            }
        });

        // Subscription functionality
        function subscribeToPlan(planId) {
            const currentUser = JSON.parse(localStorage.getItem('currentUser'));
            if (!currentUser) {
                alert('Please login to subscribe to a plan');
                loginModal.style.display = 'flex';
                return;
            }
            
            selectedSubscriptionPlan = subscriptionPlans.find(plan => plan.id === planId);
            
            if (selectedSubscriptionPlan) {
                const selectedPlanDiv = document.getElementById('selectedPlan');
                selectedPlanDiv.innerHTML = `
                    <h3>${selectedSubscriptionPlan.name}</h3>
                    <p class="plan-price">${selectedSubscriptionPlan.priceText}</p>
                    <ul class="plan-features">
                        ${selectedSubscriptionPlan.features.map(feature => `<li>${feature}</li>`).join('')}
                    </ul>
                `;
                
                subscriptionModal.style.display = 'flex';
            }
        }

        // Subscription form submission
        subscriptionForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const currentUser = JSON.parse(localStorage.getItem('currentUser'));
            const token = localStorage.getItem('token');
            
            if (!currentUser || !token) {
                alert('Please login to subscribe');
                return;
            }
            
            const subscriptionAddress = document.getElementById('subscriptionAddress').value;
            const subscriptionPayment = document.getElementById('subscriptionPayment').value;
            
            const subscriptionData = {
                plan_id: selectedSubscriptionPlan.id,
                delivery_address: subscriptionAddress,
                payment_method: subscriptionPayment
            };
            
            try {
                const response = await fetch('/api/subscriptions', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify(subscriptionData)
                });
                
                const data = await response.json();
                
                if (response.ok) {
                    // Initialize Razorpay payment for subscription
                    const options = {
                        key: 'rzp_test_9WseLfh9L8zK5e',
                        amount: selectedSubscriptionPlan.price * 100,
                        currency: 'INR',
                        name: 'FarmLinkX',
                        description: `${selectedSubscriptionPlan.name} Subscription`,
                        order_id: data.razorpay_order_id,
                        handler: function(response) {
                            alert('Subscription successful!');
                            subscriptionModal.style.display = 'none';
                            subscriptionForm.reset();
                        },
                        prefill: {
                            name: currentUser.name,
                            email: currentUser.email
                        }
                    };
                    
                    const rzp = new Razorpay(options);
                    rzp.open();
                } else {
                    alert('Subscription failed: ' + data.message);
                }
            } catch (error) {
                console.error('Subscription error:', error);
                alert('Subscription failed. Please try again.');
            }
        });sword').value;
            
            // Check if it's admin login
            if (email === 'admin@gmail.com' && password === 'admin123') {
                window.location.href = 'admin.html';
                return;
            }
            
            try {
                const response = await fetch('http://localhost:5002/api/auth/login', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ email, password })
                });

                if (response.ok) {
                    const result = await response.json();
                    localStorage.setItem('authToken', result.token);
                    localStorage.setItem('currentUser', JSON.stringify(result.user));
                    updateAuthUI(result.user);
                    loginModal.style.display = 'none';
                    alert('Login successful!');
                } else {
                    const error = await response.json();
                    alert(error.message || 'Login failed');
                }
            } catch (error) {
                // Fallback to localStorage
                const users = JSON.parse(localStorage.getItem('users')) || [];
                const user = users.find(u => u.email === email && u.password === password);
                
                if (user) {
                    localStorage.setItem('currentUser', JSON.stringify(user));
                    updateAuthUI(user);
                    loginModal.style.display = 'none';
                    alert('Login successful!');
                } else {
                    alert('Invalid email or password!');
                }
            }
        });

        // Signup form submission
        signupForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const name = document.getElementById('signupName').value;
            const email = document.getElementById('signupEmail').value;
            const password = document.getElementById('signupPassword').value;
            const phone = document.getElementById('signupPhone').value;
            const address = document.getElementById('signupAddress').value;
            
            try {
                const response = await fetch('http://localhost:5002/api/auth/register', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ name, email, password, phone, address })
                });

                if (response.ok) {
                    const result = await response.json();
                    localStorage.setItem('authToken', result.token);
                    localStorage.setItem('currentUser', JSON.stringify(result.user));
                    updateAuthUI(result.user);
                    signupModal.style.display = 'none';
                    alert('Account created successfully!');
                } else {
                    const error = await response.json();
                    alert(error.message || 'Registration failed');
                }
            } catch (error) {
                // Fallback to localStorage
                const users = JSON.parse(localStorage.getItem('users')) || [];
                const existingUser = users.find(u => u.email === email);
                
                if (existingUser) {
                    alert('User with this email already exists!');
                    return;
                }
                
                const newUser = {
                    id: Date.now(),
                    name,
                    email,
                    password,
                    phone,
                    address,
                    joinDate: new Date().toISOString().split('T')[0]
                };
                
                users.push(newUser);
                localStorage.setItem('users', JSON.stringify(users));
                localStorage.setItem('currentUser', JSON.stringify(newUser));
                updateAuthUI(newUser);
                
                signupModal.style.display = 'none';
                alert('Account created successfully!');
            }
        });

        // Logout functionality
        logoutBtn.addEventListener('click', () => {
            localStorage.removeItem('currentUser');
            updateAuthUI(null);
            if (adminPanel.style.display === 'block') {
                adminPanel.style.display = 'none';
                document.querySelector('header').style.display = 'block';
                document.querySelector('.hero').style.display = 'block';
                document.querySelector('#products').style.display = 'block';
                document.querySelector('#subscriptions').style.display = 'block';
                document.querySelector('.about').style.display = 'block';
                document.querySelector('footer').style.display = 'block';
            }
        });

        // Admin login button
        adminLoginBtn.addEventListener('click', () => {
            loginModal.style.display = 'flex';
        });

        // Back to site from admin panel
        backToSiteBtn.addEventListener('click', () => {
            adminPanel.style.display = 'none';
            document.querySelector('header').style.display = 'block';
            document.querySelector('.hero').style.display = 'block';
            document.querySelector('#products').style.display = 'block';
            document.querySelector('#subscriptions').style.display = 'block';
            document.querySelector('.about').style.display = 'block';
            document.querySelector('footer').style.display = 'block';
        });

        // Update UI based on authentication status
        function updateAuthUI(user) {
            if (user) {
                loginBtn.style.display = 'none';
                signupBtn.style.display = 'none';
                logoutBtn.style.display = 'block';
                
                if (user.isAdmin) {
                    adminLoginBtn.style.display = 'block';
                } else {
                    adminLoginBtn.style.display = 'none';
                }
            } else {
                loginBtn.style.display = 'block';
                signupBtn.style.display = 'block';
                adminLoginBtn.style.display = 'none';
                logoutBtn.style.display = 'none';
            }
        }

        // Show admin panel
        async function showAdminPanel() {
            document.querySelector('header').style.display = 'none';
            document.querySelector('.hero').style.display = 'none';
            document.querySelector('#products').style.display = 'none';
            document.querySelector('#subscriptions').style.display = 'none';
            document.querySelector('.about').style.display = 'none';
            document.querySelector('footer').style.display = 'none';
            
            adminPanel.style.display = 'block';
            
            // Load real admin data
            await loadAdminData();
        }

        // Load admin data from API and database
        async function loadAdminData() {
            try {
                // Load users count
                const usersResponse = await fetch('http://localhost:5002/api/admin/users');
                if (usersResponse.ok) {
                    const users = await usersResponse.json();
                    adminData.totalUsers = users.length;
                    adminData.recentUsers = users.slice(-5).map(user => ({
                        name: user.name,
                        email: user.email,
                        joinDate: new Date(user.created_at).toLocaleDateString()
                    }));
                }

                // Load orders
                const ordersResponse = await fetch('http://localhost:5002/api/admin/orders');
                if (ordersResponse.ok) {
                    const orders = await ordersResponse.json();
                    adminData.totalOrders = orders.length;
                    adminData.totalRevenue = `₹${orders.reduce((sum, order) => sum + parseFloat(order.total_amount), 0).toLocaleString()}`;
                    adminData.recentOrders = orders.slice(-5).map(order => ({
                        id: order.order_number,
                        customer: order.customer_name,
                        amount: `₹${order.total_amount}`,
                        status: order.status,
                        items: order.items || 'N/A'
                    }));
                }

                // Load subscriptions count
                const subsResponse = await fetch('http://localhost:5002/api/admin/subscriptions');
                if (subsResponse.ok) {
                    const subscriptions = await subsResponse.json();
                    adminData.activeSubscriptions = subscriptions.filter(s => s.status === 'active').length;
                }
            } catch (error) {
                console.error('Failed to load admin data:', error);
            }

            // Update UI
            document.getElementById('totalUsers').textContent = adminData.totalUsers;
            document.getElementById('totalOrders').textContent = adminData.totalOrders;
            document.getElementById('totalRevenue').textContent = adminData.totalRevenue;
            document.getElementById('activeSubscriptions').textContent = adminData.activeSubscriptions;
            
            // Populate orders table
            const ordersTableBody = document.querySelector('#ordersTable tbody');
            ordersTableBody.innerHTML = '';
            adminData.recentOrders.forEach(order => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${order.id}</td>
                    <td>${order.customer}</td>
                    <td>${order.amount}</td>
                    <td>${order.status}</td>
                    <td>${order.items}</td>
                `;
                ordersTableBody.appendChild(row);
            });
            
            // Populate users table
            const usersTableBody = document.querySelector('#usersTable tbody');
            usersTableBody.innerHTML = '';
            adminData.recentUsers.forEach(user => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${user.name}</td>
                    <td>${user.email}</td>
                    <td>${user.joinDate}</td>
                `;
                usersTableBody.appendChild(row);
            });
        }

        // Product and subscription functions
        function addToCart(productId) {
            const existingItem = cart.find(item => item.id === productId);
            
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({ id: productId, quantity: 1 });
            }
            
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartUI();
            
            const product = products.find(p => p.id === productId);
            alert(`${product.name} added to cart!`);
        }

        function subscribeToPlan(planId) {
            const currentUser = JSON.parse(localStorage.getItem('currentUser'));
            if (!currentUser) {
                alert('Please login to subscribe to a plan!');
                loginModal.style.display = 'flex';
                return;
            }
            
            selectedSubscriptionPlan = subscriptionPlans.find(plan => plan.id === planId);
            displaySubscriptionSummary();
            subscriptionModal.style.display = 'flex';
            document.getElementById('subscriptionAddress').value = currentUser.address || '';
        }

        function displaySubscriptionSummary() {
            const selectedPlanDiv = document.getElementById('selectedPlan');
            const featuresList = selectedSubscriptionPlan.features.map(feature => `<li>${feature}</li>`).join('');
            
            selectedPlanDiv.innerHTML = `
                <div class="selected-plan">
                    <h3>${selectedSubscriptionPlan.name}</h3>
                    <div class="plan-price">${selectedSubscriptionPlan.priceText}</div>
                    <ul class="plan-features">
                        ${featuresList}
                    </ul>
                </div>
            `;
        }

        // Cart functionality
        clearCartBtn.addEventListener('click', () => {
            cart = [];
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartUI();
            displayCartItems();
        });

        checkoutBtn.addEventListener('click', () => {
            if (cart.length === 0) {
                alert('Your cart is empty!');
                return;
            }
            const currentUser = JSON.parse(localStorage.getItem('currentUser'));
            if (!currentUser) {
                alert('Please login to proceed with checkout!');
                cartModal.style.display = 'none';
                loginModal.style.display = 'flex';
                return;
            }
            cartModal.style.display = 'none';
            checkoutModal.style.display = 'flex';
            displayCheckoutSummary();
            document.getElementById('deliveryAddress').value = currentUser.address || '';
        });

        // Checkout form submission
        checkoutForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const paymentMethod = document.getElementById('paymentMethod').value;
            const deliveryAddress = document.getElementById('deliveryAddress').value;
            
            if (paymentMethod === 'razorpay') {
                initiateRazorpayPayment(deliveryAddress);
            } else if (paymentMethod === 'cod') {
                processCODOrder(deliveryAddress);
            }
        });

        // Subscription form submission
        subscriptionForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const paymentMethod = document.getElementById('subscriptionPayment').value;
            const deliveryAddress = document.getElementById('subscriptionAddress').value;
            
            if (paymentMethod === 'razorpay') {
                initiateSubscriptionPayment(deliveryAddress);
            }
        });

        // Close modal when clicking outside
        window.addEventListener('click', (e) => {
            if (e.target === loginModal) {
                loginModal.style.display = 'none';
            }
            if (e.target === signupModal) {
                signupModal.style.display = 'none';
            }
            if (e.target === cartModal) {
                cartModal.style.display = 'none';
            }
            if (e.target === checkoutModal) {
                checkoutModal.style.display = 'none';
            }
            if (e.target === subscriptionModal) {
                subscriptionModal.style.display = 'none';
            }
        });

        // Cart functions
        function updateCartUI() {
            cartCount.textContent = cart.reduce((total, item) => total + item.quantity, 0);
        }

        function displayCartItems() {
            if (cart.length === 0) {
                cartItems.innerHTML = '<div class="empty-cart">Your cart is empty</div>';
                cartTotal.textContent = '0';
                return;
            }

            let total = 0;
            cartItems.innerHTML = cart.map(item => {
                const product = products.find(p => p.id === item.id);
                const itemTotal = product.price * item.quantity;
                total += itemTotal;
                
                return `
                    <div class="cart-item">
                        <div class="cart-item-info">
                            <div class="cart-item-name">${product.name}</div>
                            <div class="cart-item-price">₹${product.price} each</div>
                        </div>
                        <div class="cart-item-controls">
                            <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                            <span class="quantity">${item.quantity}</span>
                            <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                            <button class="remove-item" onclick="removeFromCart(${item.id})">Remove</button>
                        </div>
                    </div>
                `;
            }).join('');
            
            cartTotal.textContent = total;
        }

        function displayCheckoutSummary() {
            let total = 0;
            const checkoutItems = document.getElementById('checkoutItems');
            
            checkoutItems.innerHTML = cart.map(item => {
                const product = products.find(p => p.id === item.id);
                const itemTotal = product.price * item.quantity;
                total += itemTotal;
                
                return `
                    <div class="checkout-item">
                        <span>${product.name} x ${item.quantity}</span>
                        <span>₹${itemTotal}</span>
                    </div>
                `;
            }).join('');
            
            document.getElementById('checkoutTotal').textContent = total;
        }

        function updateQuantity(productId, change) {
            const item = cart.find(item => item.id === productId);
            if (item) {
                item.quantity += change;
                if (item.quantity <= 0) {
                    removeFromCart(productId);
                } else {
                    localStorage.setItem('cart', JSON.stringify(cart));
                    updateCartUI();
                    displayCartItems();
                }
            }
        }

        function removeFromCart(productId) {
            cart = cart.filter(item => item.id !== productId);
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartUI();
            displayCartItems();
        }

        function initiateRazorpayPayment(deliveryAddress) {
            const total = cart.reduce((sum, item) => {
                const product = products.find(p => p.id === item.id);
                return sum + (product.price * item.quantity);
            }, 0);

            const options = {
                key: 'rzp_test_1234567890', // Replace with your Razorpay key
                amount: total * 100, // Amount in paise
                currency: 'INR',
                name: 'FarmLinkX',
                description: 'Fresh Farm Products',
                image: 'https://your-logo-url.com/logo.png',
                handler: function(response) {
                    processSuccessfulPayment(response.razorpay_payment_id, deliveryAddress, 'razorpay');
                },
                prefill: {
                    name: JSON.parse(localStorage.getItem('currentUser')).name,
                    email: JSON.parse(localStorage.getItem('currentUser')).email,
                    contact: JSON.parse(localStorage.getItem('currentUser')).phone
                },
                theme: {
                    color: '#2e7d32'
                }
            };

            const rzp = new Razorpay(options);
            rzp.open();
        }

        function initiateSubscriptionPayment(deliveryAddress) {
            const options = {
                key: 'rzp_test_1234567890', // Replace with your Razorpay key
                amount: selectedSubscriptionPlan.price * 100, // Amount in paise
                currency: 'INR',
                name: 'FarmLinkX',
                description: `Subscription: ${selectedSubscriptionPlan.name}`,
                image: 'https://your-logo-url.com/logo.png',
                handler: function(response) {
                    processSuccessfulSubscription(response.razorpay_payment_id, deliveryAddress);
                },
                prefill: {
                    name: JSON.parse(localStorage.getItem('currentUser')).name,
                    email: JSON.parse(localStorage.getItem('currentUser')).email,
                    contact: JSON.parse(localStorage.getItem('currentUser')).phone
                },
                theme: {
                    color: '#2e7d32'
                }
            };

            const rzp = new Razorpay(options);
            rzp.open();
        }

        function processCODOrder(deliveryAddress) {
            processSuccessfulPayment('COD_' + Date.now(), deliveryAddress, 'cod');
        }

        async function processSuccessfulPayment(paymentId, deliveryAddress, paymentMethod) {
            const currentUser = JSON.parse(localStorage.getItem('currentUser'));
            if (!currentUser || !currentUser.id) {
                alert('Please login to place order');
                return;
            }

            const totalAmount = cart.reduce((sum, item) => {
                const product = products.find(p => p.id === item.id);
                return sum + (product.price * item.quantity);
            }, 0);

            const orderData = {
                items: cart,
                totalAmount: totalAmount,
                paymentId: paymentId,
                paymentMethod: paymentMethod,
                deliveryAddress: deliveryAddress
            };

            try {
                const response = await fetch('http://localhost:5002/api/orders', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${localStorage.getItem('authToken')}`
                    },
                    body: JSON.stringify(orderData)
                });

                if (response.ok) {
                    const result = await response.json();
                    
                    // Clear cart
                    cart = [];
                    localStorage.setItem('cart', JSON.stringify(cart));
                    updateCartUI();

                    // Close modals and show success
                    checkoutModal.style.display = 'none';
                    alert(`Order placed successfully! Order ID: ${result.orderId}`);
                } else {
                    alert('Order failed. Please try again.');
                }
            } catch (error) {
                // Fallback to localStorage if API fails
                const order = {
                    id: 'ORD' + Date.now(),
                    items: [...cart],
                    total: totalAmount,
                    paymentId: paymentId,
                    paymentMethod: paymentMethod,
                    deliveryAddress: deliveryAddress,
                    status: 'Confirmed',
                    date: new Date().toISOString()
                };

                const orders = JSON.parse(localStorage.getItem('orders')) || [];
                orders.push(order);
                localStorage.setItem('orders', JSON.stringify(orders));

                cart = [];
                localStorage.setItem('cart', JSON.stringify(cart));
                updateCartUI();

                checkoutModal.style.display = 'none';
                alert(`Order placed successfully! Order ID: ${order.id}`);
            }
        }

        function processSuccessfulSubscription(paymentId, deliveryAddress) {
            const subscription = {
                id: 'SUB' + Date.now(),
                plan: selectedSubscriptionPlan,
                paymentId: paymentId,
                deliveryAddress: deliveryAddress,
                status: 'Active',
                startDate: new Date().toISOString(),
                nextBilling: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()
            };

            // Save subscription to localStorage
            const subscriptions = JSON.parse(localStorage.getItem('subscriptions')) || [];
            subscriptions.push(subscription);
            localStorage.setItem('subscriptions', JSON.stringify(subscriptions));

            // Close modal and show success
            subscriptionModal.style.display = 'none';
            alert(`Subscription activated successfully! Subscription ID: ${subscription.id}`);
        }
    