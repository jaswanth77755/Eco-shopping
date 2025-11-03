const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://jaswanthkammela888_db_user:CEzSUf8l5iIbHIEd@eco.mlx4mul.mongodb.net/eco_shoppy?retryWrites=true&w=majority&appName=eco';

// Set mongoose options
mongoose.set('strictQuery', false);

// Connect with improved error handling
mongoose.connect(MONGODB_URI, {
  serverSelectionTimeoutMS: 30000, // Increase timeout to 30 seconds
  socketTimeoutMS: 45000,
  connectTimeoutMS: 30000,
  retryWrites: true,
  maxPoolSize: 10,
}).then(() => {
  console.log('✅ MongoDB Atlas connected successfully');
  console.log('Database:', mongoose.connection.db.databaseName);
}).catch((error) => {
  console.error('❌ MongoDB connection error:', error.message);
  console.error('Full error:', error);
  console.warn('⚠️  Server will start but database features will not work');
  console.warn('💡 Please check:');
  console.warn('   1. MongoDB Atlas cluster is running');
  console.warn('   2. Your IP address is whitelisted in Atlas Network Access');
  console.warn('   3. Database user credentials are correct');
  console.warn('   4. Connection string is valid');
});

// User Schema
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  age: { type: Number },
  phone: { type: String },
  dob: { type: String },
  gender: { type: String },
  wishlist: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Product' }],
  createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User', userSchema);

// Product Schema
const productSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  price: { type: Number, required: true },
  description: { type: String, required: true },
  image: { type: String, required: true },
  alt: { type: String, required: true },
  category: { type: String, required: true },
  rating: { type: Number, default: 0 },
  reviewCount: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

const Product = mongoose.model('Product', productSchema);

// Order Schema
const orderSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  items: [{
    id: String,
    title: String,
    price: Number,
    quantity: Number,
    image: String
  }],
  total: { type: Number, required: true },
  paymentMethod: { type: String, required: true },
  shippingAddress: {
    street: String,
    city: String,
    state: String,
    pincode: String,
    country: String
  },
  status: { type: String, default: 'pending', enum: ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'] },
  trackingStatus: { type: String, default: 'order_placed' },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

const Order = mongoose.model('Order', orderSchema);

// Middleware to verify JWT token
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Access token required' });
  }

  jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key', (err, user) => {
    if (err) {
      return res.status(403).json({ message: 'Invalid token' });
    }
    req.user = user;
    next();
  });
};

// Database connection check middleware
const checkDatabaseConnection = (req, res, next) => {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({ 
      message: 'Database not connected. Please check MongoDB Atlas connection.',
      error: 'Service Unavailable'
    });
  }
  next();
};

// Health check endpoint
app.get('/api/health', (req, res) => {
  const dbStatus = mongoose.connection.readyState;
  const statusMap = {
    0: 'disconnected',
    1: 'connected',
    2: 'connecting',
    3: 'disconnecting'
  };
  
  res.json({
    status: dbStatus === 1 ? 'ok' : 'error',
    database: statusMap[dbStatus] || 'unknown',
    timestamp: new Date().toISOString()
  });
});

// Routes

// User Registration
app.post('/api/auth/register', checkDatabaseConnection, async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'Email already registered' });
    }

    // Hash password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Create new user
    const user = new User({
      name,
      email: email.toLowerCase(),
      password: hashedPassword
    });

    await user.save();

    // Generate JWT token
    const token = jwt.sign(
      { userId: user._id, email: user.email },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '7d' }
    );

    res.status(201).json({
      message: 'User created successfully',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ message: 'Server error during registration' });
  }
});

// User Login
app.post('/api/auth/login', checkDatabaseConnection, async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      return res.status(400).json({ message: 'Invalid email or password' });
    }

    // Check password
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(400).json({ message: 'Invalid email or password' });
    }

    // Generate JWT token
    const token = jwt.sign(
      { userId: user._id, email: user.email },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '7d' }
    );

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error during login' });
  }
});

// Get all products
app.get('/api/products', async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ message: 'Error fetching products' });
  }
});

// Add product to wishlist
app.post('/api/wishlist/:productId', authenticateToken, async (req, res) => {
  try {
    const { productId } = req.params;
    const userId = req.user.userId;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Check if product is already in wishlist
    if (user.wishlist.includes(productId)) {
      return res.status(400).json({ message: 'Product already in wishlist' });
    }

    user.wishlist.push(productId);
    await user.save();

    res.json({ message: 'Product added to wishlist' });
  } catch (error) {
    console.error('Wishlist error:', error);
    res.status(500).json({ message: 'Error adding to wishlist' });
  }
});

// Remove product from wishlist
app.delete('/api/wishlist/:productId', authenticateToken, async (req, res) => {
  try {
    const { productId } = req.params;
    const userId = req.user.userId;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    user.wishlist = user.wishlist.filter(id => id.toString() !== productId);
    await user.save();

    res.json({ message: 'Product removed from wishlist' });
  } catch (error) {
    console.error('Wishlist error:', error);
    res.status(500).json({ message: 'Error removing from wishlist' });
  }
});

// Get user's wishlist
app.get('/api/wishlist', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.userId;
    const user = await User.findById(userId).populate('wishlist');
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(user.wishlist);
  } catch (error) {
    console.error('Wishlist error:', error);
    res.status(500).json({ message: 'Error fetching wishlist' });
  }
});

// Initialize products in database
app.post('/api/init-products', async (req, res) => {
  try {
    // Check if products already exist
    const existingProducts = await Product.countDocuments();
    if (existingProducts > 0) {
      return res.json({ message: 'Products already initialized' });
    }

    // Import products from the frontend data
    const { products } = require('./src/data/products');
    
    const productsToInsert = [];
    
    // Process each category
    Object.keys(products).forEach(category => {
      products[category].forEach(product => {
        productsToInsert.push({
          ...product,
          category,
          rating: Math.floor(Math.random() * 2) + 4, // Random rating between 4-5
          reviewCount: Math.floor(Math.random() * 100) + 10 // Random review count
        });
      });
    });

    await Product.insertMany(productsToInsert);
    res.json({ message: 'Products initialized successfully' });
  } catch (error) {
    console.error('Product initialization error:', error);
    res.status(500).json({ message: 'Error initializing products' });
  }
});

// Create order
app.post('/api/orders', checkDatabaseConnection, async (req, res) => {
  try {
    const { userId, items, total, paymentMethod, shippingAddress } = req.body;

    const order = new Order({
      userId,
      items,
      total,
      paymentMethod,
      shippingAddress,
      status: 'confirmed',
      trackingStatus: 'order_placed'
    });

    await order.save();
    res.status(201).json({ success: true, data: order });
  } catch (error) {
    console.error('Order creation error:', error);
    res.status(500).json({ message: 'Error creating order', error: error.message });
  }
});

// Get user orders
app.get('/api/orders/:userId', checkDatabaseConnection, async (req, res) => {
  try {
    const { userId } = req.params;
    const orders = await Order.find({ userId }).sort({ createdAt: -1 });
    res.json({ success: true, data: orders });
  } catch (error) {
    console.error('Error fetching orders:', error);
    res.status(500).json({ message: 'Error fetching orders', error: error.message });
  }
});

// Update order status (for tracking)
app.put('/api/orders/:orderId/status', async (req, res) => {
  try {
    const { orderId } = req.params;
    const { status, trackingStatus } = req.body;

    const order = await Order.findByIdAndUpdate(
      orderId,
      { 
        status,
        trackingStatus,
        updatedAt: new Date()
      },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.json({ success: true, data: order });
  } catch (error) {
    console.error('Error updating order:', error);
    res.status(500).json({ message: 'Error updating order', error: error.message });
  }
});

// Update user profile
app.put('/api/users/profile', async (req, res) => {
  try {
    const { name, email, age, phone, dob, gender } = req.body;

    // If no email provided, return error
    if (!email) {
      return res.status(400).json({ message: 'Email is required' });
    }

    // Try to find user by email
    let user = await User.findOne({ email });

    const updateData = {};
    if (name) updateData.name = name;
    if (email) updateData.email = email;
    if (age !== undefined) updateData.age = age;
    if (phone) updateData.phone = phone;
    if (dob) updateData.dob = dob;
    if (gender) updateData.gender = gender;

    if (user) {
      // Update existing user
      user = await User.findByIdAndUpdate(
        user._id,
        { $set: updateData },
        { new: true, select: '-password' }
      );
      res.json({ success: true, data: user, message: 'Profile updated successfully' });
    } else {
      // If user doesn't exist, return success anyway for demo purposes
      res.json({ 
        success: true, 
        data: { email, name, age, phone, dob, gender },
        message: 'Profile information saved (user not found in database)' 
      });
    }
  } catch (error) {
    console.error('Profile update error:', error);
    res.status(500).json({ message: 'Error updating profile', error: error.message });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
