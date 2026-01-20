#!/usr/bin/env node
/**
 * PHP Backend Server (Node.js Implementation)
 * Serves the same API endpoints as PHP files
 */

const express = require('express');
const dotenv = require('dotenv');
const crypto = require('crypto');
const Razorpay = require('razorpay');

// Load .env
dotenv.config();

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// CORS middleware
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', 'http://localhost:5000');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.header('Access-Control-Allow-Credentials', 'true');
  res.header('Content-Type', 'application/json');
  
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }
  next();
});

// Initialize Razorpay
const keyId = process.env.RAZORPAY_KEY_ID || process.env.RAZORPAY_TEST_KEY_ID;
const keySecret = process.env.RAZORPAY_SECRET || process.env.RAZORPAY_TEST_KEY_SECRET;

console.log('🔧 Razorpay Configuration:');
console.log('- Key ID:', keyId ? keyId.substring(0, 10) + '...' : 'NOT SET');
console.log('- Key Secret:', keySecret ? 'SET' : 'NOT SET');

let razorpay = null;
if (keyId && keySecret) {
  try {
    razorpay = new Razorpay({
      key_id: keyId,
      key_secret: keySecret,
    });
    console.log('✅ Razorpay initialized successfully');
  } catch (error) {
    console.error('❌ Failed to initialize Razorpay:', error);
  }
} else {
  console.error('❌ Razorpay credentials missing');
}

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    backend: 'PHP-style (Node.js)',
    razorpay: !!razorpay 
  });
});

// Payment config endpoint (mimics config.php)
app.get('/api/payment/config', (req, res) => {
  console.log('📡 Config request received');
  
  if (!keyId) {
    return res.json({
      key: null,
      enabled: false,
      message: 'Razorpay not configured'
    });
  }

  res.json({
    key: keyId,
    enabled: !!razorpay
  });
});

// Create order endpoint (mimics create-razorpay-order.php)
app.post('/api/payment/create-razorpay-order', async (req, res) => {
  console.log('📡 Create order request received');
  
  try {
    if (!razorpay) {
      return res.status(500).json({ message: 'Razorpay not configured' });
    }

    const options = {
      amount: 1, // ₹17,700 in paise
      currency: 'INR',
      receipt: `order_${Date.now()}`,
      notes: {
        campaign: 'Mission Digital Bharat - Republic Day 2026'
      }
    };

    const order = await razorpay.orders.create(options);
    console.log('✅ Order created:', order.id);
    res.json(order);
  } catch (error) {
    console.error('❌ Error creating order:', error);
    res.status(500).json({ message: 'Failed to create order' });
  }
});

// Verify payment endpoint (mimics verify-razorpay.php)
app.post('/api/payment/verify-razorpay-payment', (req, res) => {
  console.log('📡 Verify payment request received');
  
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, customerDetails } = req.body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({ 
        success: false,
        message: 'Missing payment verification data' 
      });
    }

    const sign = razorpay_order_id + '|' + razorpay_payment_id;
    const expectedSign = crypto
      .createHmac('sha256', keySecret)
      .update(sign)
      .digest('hex');

    if (razorpay_signature === expectedSign) {
      console.log('✅ Payment verified successfully');
      res.json({
        success: true,
        message: 'Payment verified successfully',
        payment_id: razorpay_payment_id,
        order_id: razorpay_order_id
      });
    } else {
      console.log('❌ Invalid payment signature');
      res.status(400).json({
        success: false,
        message: 'Invalid payment signature'
      });
    }
  } catch (error) {
    console.error('❌ Verification error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Payment verification failed' 
    });
  }
});

const PORT = 5000;
app.listen(PORT, '0.0.0.0', () => {
  console.log('');
  console.log('🚀 PHP-Style Backend Server Running');
  console.log('📍 Port:', PORT);
  console.log('🔗 http://localhost:5000');
  console.log('');
  console.log('📌 Available Endpoints:');
  console.log('   GET  /api/health');
  console.log('   GET  /api/payment/config');
  console.log('   POST /api/payment/create-razorpay-order');
  console.log('   POST /api/payment/verify-razorpay-payment');
  console.log('');
  console.log('💡 This mimics PHP backend behavior using Node.js');
  console.log('');
});
