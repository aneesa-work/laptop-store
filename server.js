const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(express.static('public'));

// ========== LAPTOP PRODUCTS DATA WITH WORKING IMAGES ==========
let products = [
    { 
        id: "1", 
        name: "MacBook Pro 14-inch M3", 
        price: 1999.99, 
        originalPrice: 2299.99,
        stock: 15, 
        category: "Apple", 
        brand: "Apple",
        image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500",
        specs: ["M3 Pro Chip", "18GB RAM", "512GB SSD"],
        description: "Apple M3 Pro chip delivers exceptional performance.",
        rating: 4.9,
        reviews: 234
    },
    { 
        id: "2", 
        name: "MacBook Air 15-inch M2", 
        price: 1299.99, 
        originalPrice: 1499.99,
        stock: 20, 
        category: "Apple", 
        brand: "Apple",
        image: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=500",
        specs: ["Apple M2 Chip", "8GB RAM", "256GB SSD"],
        description: "Ultra-thin and light with all-day battery life.",
        rating: 4.8,
        reviews: 567
    },
    { 
        id: "3", 
        name: "Dell XPS 15", 
        price: 1699.99, 
        originalPrice: 1999.99,
        stock: 8, 
        category: "Windows", 
        brand: "Dell",
        image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=500",
        specs: ["Intel Core i9", "32GB RAM", "1TB SSD"],
        description: "Premium ultrabook with InfinityEdge display.",
        rating: 4.8,
        reviews: 189
    },
    { 
        id: "4", 
        name: "ASUS ROG Zephyrus G16", 
        price: 1499.99, 
        originalPrice: 1799.99,
        stock: 12, 
        category: "Gaming", 
        brand: "ASUS",
        image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500",
        specs: ["Intel Core i7", "16GB RAM", "RTX 4060"],
        description: "Ultra-slim gaming laptop with powerful graphics.",
        rating: 4.7,
        reviews: 456
    },
    { 
        id: "5", 
        name: "HP Spectre x360", 
        price: 1399.99, 
        originalPrice: 1699.99,
        stock: 10, 
        category: "Windows", 
        brand: "HP",
        image: "https://i.postimg.cc/Zq8rN5gk/hp.jpg",
        specs: ["Intel Core i7", "16GB RAM", "512GB SSD"],
        description: "Convertible 2-in-1 laptop with stunning display.",
        rating: 4.6,
        reviews: 142
    },
    { 
        id: "6", 
        name: "Lenovo ThinkPad X1", 
        price: 1799.99, 
        originalPrice: 2099.99,
        stock: 6, 
        category: "Business", 
        brand: "Lenovo",
        image: "https://i.postimg.cc/BbMpKnjH/lenovo.jpg",
        specs: ["Intel Core i7", "16GB RAM", "1TB SSD"],
        description: "Ultra-light business laptop with military-grade durability.",
        rating: 4.9,
        reviews: 312
    },
    { 
        id: "7", 
        name: "Razer Blade 16", 
        price: 2499.99, 
        originalPrice: 2899.99,
        stock: 5, 
        category: "Gaming", 
        brand: "Razer",
        image: "https://i.postimg.cc/tTrndZNf/razer1.jpg",
        specs: ["Intel Core i9", "32GB RAM", "RTX 4080"],
        description: "Flagship gaming laptop with Mini-LED display.",
        rating: 4.8,
        reviews: 98
    },
    { 
        id: "8", 
        name: "Microsoft Surface Laptop", 
        price: 1999.99, 
        originalPrice: 2399.99,
        stock: 7, 
        category: "Windows", 
        brand: "Microsoft",
        image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500",
        specs: ["Intel Core i7", "16GB RAM", "512GB SSD"],
        description: "Dynamic woven hinge for multiple modes.",
        rating: 4.7,
        reviews: 87
    },
    { 
        id: "9", 
        name: "Acer Predator Helios", 
        price: 1299.99, 
        originalPrice: 1599.99,
        stock: 14, 
        category: "Gaming", 
        brand: "Acer",
        image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500",
        specs: ["Intel Core i7", "16GB RAM", "RTX 4060"],
        description: "Aggressive design with advanced cooling.",
        rating: 4.6,
        reviews: 234
    },
    { 
        id: "10", 
        name: "MSI Stealth Studio", 
        price: 2199.99, 
        originalPrice: 2499.99,
        stock: 4, 
        category: "Gaming", 
        brand: "MSI",
        image: "https://i.postimg.cc/9fLQs3wR/MSI.jpg",
        specs: ["Intel Core i9", "32GB RAM", "RTX 4070"],
        description: "Sleek design meets powerful performance.",
        rating: 4.7,
        reviews: 123
    },
    { 
        id: "11", 
        name: "LG Gram 17", 
        price: 1599.99, 
        originalPrice: 1799.99,
        stock: 9, 
        category: "Business", 
        brand: "LG",
        image: "https://i.postimg.cc/mrgHPyQC/LG-gram.jpg",
        specs: ["Intel Core i7", "16GB RAM", "1TB SSD"],
        description: "Incredibly lightweight with massive 17-inch display.",
        rating: 4.5,
        reviews: 89
    },
    { 
        id: "12", 
        name: "Samsung Galaxy Book3", 
        price: 1899.99, 
        originalPrice: 2199.99,
        stock: 6, 
        category: "Windows", 
        brand: "Samsung",
        image: "https://i.postimg.cc/HkpJN9PT/samsung.jpg",
        specs: ["Intel Core i9", "32GB RAM", "1TB SSD"],
        description: "Premium laptop with stunning AMOLED display.",
        rating: 4.8,
        reviews: 156
    }
];

let cart = {};
let orders = [];

function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2, 6);
}

const ADMIN_USERNAME = 'admin';
const ADMIN_PASSWORD = 'laptopstore2026';

function isAdmin(req, res, next) {
    const token = req.headers['admin-token'];
    if (token === 'admin-session-token') {
        next();
    } else {
        res.status(403).json({ error: 'Admin access required' });
    }
}

// ========== PUBLIC API ==========
app.get('/api/products', (req, res) => {
    res.json(products);
});

app.get('/api/products/:id', (req, res) => {
    const product = products.find(p => p.id === req.params.id);
    if (!product) return res.status(404).json({ error: 'Product not found' });
    res.json(product);
});

app.get('/api/categories', (req, res) => {
    const categories = [...new Set(products.map(p => p.category))];
    res.json(categories);
});

app.get('/api/brands', (req, res) => {
    const brands = [...new Set(products.map(p => p.brand))];
    res.json(brands);
});

app.post('/api/contact', (req, res) => {
    const { name, email, message } = req.body;
    console.log(`📧 Contact: ${name} (${email}): ${message}`);
    res.json({ success: true, message: 'Thank you! We will respond within 24 hours.' });
});

app.post('/api/newsletter', (req, res) => {
    const { email } = req.body;
    console.log(`📧 Newsletter: ${email}`);
    res.json({ success: true, message: 'Subscribed successfully!' });
});

// ========== CART API ==========
app.post('/api/cart/add', (req, res) => {
    const { productId, quantity } = req.body;
    const product = products.find(p => p.id === productId);
    if (!product) return res.status(404).json({ error: 'Product not found' });
    
    if (!cart[productId]) {
        cart[productId] = { ...product, quantity: 0 };
    }
    cart[productId].quantity += quantity || 1;
    res.json({ success: true, cart: Object.values(cart) });
});

app.post('/api/cart/update', (req, res) => {
    const { productId, quantity } = req.body;
    if (quantity <= 0) {
        delete cart[productId];
    } else if (cart[productId]) {
        cart[productId].quantity = quantity;
    }
    res.json({ success: true, cart: Object.values(cart) });
});

app.delete('/api/cart/remove/:productId', (req, res) => {
    delete cart[req.params.productId];
    res.json({ success: true, cart: Object.values(cart) });
});

app.get('/api/cart', (req, res) => {
    res.json({ cart: Object.values(cart) });
});

// ========== ORDER API ==========
app.post('/api/order/place', (req, res) => {
    const { customerName, customerEmail, customerPhone, address, cart: cartItems } = req.body;
    
    if (!customerName || !customerEmail || !address || !cartItems || cartItems.length === 0) {
        return res.status(400).json({ error: 'Missing required fields' });
    }
    
    const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const order = {
        id: generateId(),
        customer: { name: customerName, email: customerEmail, phone: customerPhone, address },
        items: cartItems,
        total: total,
        status: 'pending',
        date: new Date().toISOString()
    };
    
    orders.push(order);
    console.log(`📦 Order placed: ${order.id} - $${total}`);
    cart = {};
    res.json({ success: true, orderId: order.id, message: 'Order placed successfully!' });
});

app.get('/api/orders', isAdmin, (req, res) => {
    res.json(orders);
});

// ========== ADMIN API ==========
app.post('/api/admin/login', (req, res) => {
    const { username, password } = req.body;
    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
        res.json({ success: true, token: 'admin-session-token' });
    } else {
        res.status(401).json({ success: false, error: 'Invalid credentials' });
    }
});

app.post('/api/admin/products', isAdmin, (req, res) => {
    const { name, price, stock, category, brand, image, description, specs } = req.body;
    const newProduct = {
        id: generateId(),
        name: name || 'New Laptop',
        price: parseFloat(price) || 0,
        originalPrice: (parseFloat(price) || 0) * 1.2,
        stock: parseInt(stock) || 0,
        category: category || 'General',
        brand: brand || 'Generic',
        image: image || 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500',
        specs: specs ? specs.split(',') : ['Premium Laptop'],
        description: description || 'High-performance laptop',
        rating: 0,
        reviews: 0
    };
    products.push(newProduct);
    res.status(201).json(newProduct);
});

app.put('/api/admin/products/:id', isAdmin, (req, res) => {
    const index = products.findIndex(p => p.id === req.params.id);
    if (index === -1) return res.status(404).json({ error: 'Product not found' });
    products[index] = { ...products[index], ...req.body, id: req.params.id };
    res.json(products[index]);
});

app.delete('/api/admin/products/:id', isAdmin, (req, res) => {
    const index = products.findIndex(p => p.id === req.params.id);
    if (index === -1) return res.status(404).json({ error: 'Product not found' });
    products.splice(index, 1);
    delete cart[req.params.id];
    res.json({ success: true, message: 'Product deleted' });
});

// ========== SERVE FRONTEND ==========
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`
    ╔══════════════════════════════════════════════════╗
    ║     💻 LAPTOP STORE - SERVER RUNNING              ║
    ╠══════════════════════════════════════════════════╣
    ║  Local:   http://localhost:${PORT}                ║
    ║  Admin:   admin / laptopstore2026                ║
    ║  Status:  ✅ Ready to serve                      ║
    ╚══════════════════════════════════════════════════╝
    `);
});