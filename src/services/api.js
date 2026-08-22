const API_URL = 'https://grocery-store-backend-production-58cf.up.railway.app/api';

// Products
export const getProducts = () =>
    fetch(`${API_URL}/products`).then(res => res.json());

export const getProductById = (id) =>
    fetch(`${API_URL}/products/${id}`).then(res => res.json());

export const addProduct = (data) =>
    fetch(`${API_URL}/products`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    }).then(res => {
        if (!res.ok) throw new Error('Failed to add product');
        return res.json();
    });

export const deleteProduct = (productId) =>
    fetch(`${API_URL}/products/${productId}`, { method: 'DELETE' });

// Customers
export const registerCustomer = (data) =>
    fetch(`${API_URL}/customers/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    }).then(res => {
        if (!res.ok) throw new Error('Registration failed');
        return res.json();
    });

export const loginCustomer = (data) =>
    fetch(`${API_URL}/customers/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    }).then(res => {
        if (!res.ok) throw new Error('Login failed');
        return res.json();
    });

// Cart
export const addToCart = (data) =>
    fetch(`${API_URL}/cart/add`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    }).then(res => {
        if (!res.ok) throw new Error('Add to cart failed');
        return res.json();
    });

export const getCart = (customerId) =>
    fetch(`${API_URL}/cart/${customerId}`).then(res => res.json());

export const removeFromCart = (cartId) =>
    fetch(`${API_URL}/cart/${cartId}`, { method: 'DELETE' });

// Orders
export const checkout = (data) =>
    fetch(`${API_URL}/orders/checkout`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    }).then(res => {
        if (!res.ok) throw new Error('Checkout failed');
        return res.json();
    });

export const getOrders = (customerId) =>
    fetch(`${API_URL}/orders/${customerId}`).then(res => res.json());

export const deleteOrder = (orderId) =>
    fetch(`${API_URL}/orders/${orderId}`, { method: 'DELETE' });

// Payment
export const processPayment = (data) =>
    fetch(`${API_URL}/payments/process`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    }).then(res => {
        if (!res.ok) throw new Error('Payment failed');
        return res.json();
    });

// Admin
export const adminLogin = (data) =>
    fetch(`${API_URL}/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    }).then(res => {
        if (!res.ok) throw new Error('Admin login failed');
        return res.json();
    });

export const getAllOrders = () =>
    fetch(`${API_URL}/admin/orders`).then(res => res.json());

export const updateOrderStatus = (orderId, status) =>
    fetch(`${API_URL}/admin/orders/${orderId}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
    }).then(res => res.json());