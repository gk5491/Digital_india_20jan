# PHP Backend Setup Instructions

## ✅ PHP Files Ready

The PHP backend files have been created and configured:

### Files Created/Updated:
- ✅ `php/config/cors.php` - CORS handling
- ✅ `php/config/env.php` - Environment variable loader
- ✅ `api/payment/config.php` - Payment configuration endpoint
- ✅ `api/payment/create-razorpay-order.php` - Create order endpoint
- ✅ `api/payment/verify-razorpay.php` - Verify payment endpoint

## 📋 To Use PHP Backend:

### Step 1: Install PHP
```bash
# On macOS with Homebrew
brew install php

# Or download from php.net
# https://www.php.net/downloads.php
```

### Step 2: Start PHP Server
```bash
cd /Users/cybaemtest/Downloads/digital-bharat-launch-main
php -S localhost:5000
```

### Step 3: Update Vite Config
Edit `vite.config.ts` and change the proxy target:
```typescript
proxy: {
  "/api": {
    target: "http://localhost:5000",  // Change from 5000 to 5000
    changeOrigin: true,
    rewrite: (path) => path.replace(/^\/api/, '')  // Remove /api prefix
  },
}
```

### Step 4: Restart Frontend
```bash
npm run dev
```

## 🎯 Current Status

**Currently Using:** Node.js backend (port 5000) ✅ Working
**PHP Backend:** Ready but PHP not installed ⏳ Pending

## 🔄 Switching Between Backends

### To use Node.js (Current):
- Port: 5000
- No installation needed
- Already working

### To use PHP:
- Port: 5000
- Requires PHP installation
- Files are ready

## 📝 Environment Variables

Both backends use the same `.env` file:
- `RAZORPAY_KEY_ID`
- `RAZORPAY_SECRET`
- `RAZORPAY_TEST_KEY_ID`
- `RAZORPAY_TEST_KEY_SECRET`

## ⚡ Quick Test

Once PHP is installed:
```bash
# Test PHP endpoint directly
curl http://localhost:5000/api/payment/config
```

## 💡 Note

The PHP files are standalone and don't require:
- ❌ Database
- ❌ Composer dependencies
- ❌ External libraries
- ✅ Just PHP and cURL extension (included by default)
