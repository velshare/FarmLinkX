// API Configuration
const API_BASE_URL = 'http://localhost:5002/api';

// API Helper Functions
const api = {
  // Get auth token from localStorage
  getToken() {
    return localStorage.getItem('authToken');
  },

  // Set auth token
  setToken(token) {
    localStorage.setItem('authToken', token);
  },

  // Remove auth token
  removeToken() {
    localStorage.removeItem('authToken');
  },

  // Make authenticated API request
  async request(endpoint, options = {}) {
    const token = this.getToken();
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      ...options,
    };

    if (config.body && typeof config.body === 'object') {
      config.body = JSON.stringify(config.body);
    }

    const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'API request failed');
    }

    return data;
  },

  // Authentication
  async register(userData) {
    const response = await this.request('/auth/register', {
      method: 'POST',
      body: userData,
    });
    if (response.token) {
      this.setToken(response.token);
    }
    return response;
  },

  async login(credentials) {
    const response = await this.request('/auth/login', {
      method: 'POST',
      body: credentials,
    });
    if (response.token) {
      this.setToken(response.token);
    }
    return response;
  },

  // Products
  async getProducts() {
    return this.request('/products');
  },

  async getSubscriptionPlans() {
    return this.request('/products/plans');
  },

  // Orders
  async createOrder(orderData) {
    return this.request('/orders', {
      method: 'POST',
      body: orderData,
    });
  },

  async getMyOrders() {
    return this.request('/orders/my-orders');
  },

  // Subscriptions
  async createSubscription(subscriptionData) {
    return this.request('/subscriptions', {
      method: 'POST',
      body: subscriptionData,
    });
  },

  async getMySubscriptions() {
    return this.request('/subscriptions/my-subscriptions');
  },
};