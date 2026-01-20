🎯 COMPLETE DEPLOYMENT PACKAGE READY
=====================================

Location: deploy-package/offers/

This folder contains EVERYTHING you need to upload to cPanel.

## 📦 UPLOAD INSTRUCTIONS

### Method 1: Upload Entire Folder (EASIEST)
1. Open cPanel File Manager
2. Navigate to: public_html/
3. Delete the old "offers" folder (if exists)
4. Click "Upload"
5. Select the ENTIRE "offers" folder from "deploy-package/offers/"
6. Wait for upload to complete
7. Done! ✅

### Method 2: Compress & Upload (FASTER)
1. On your computer, zip the "deploy-package/offers" folder
2. Upload the ZIP file to cPanel (public_html/)
3. Right-click the ZIP → Extract
4. Move extracted "offers" folder contents if needed
5. Done! ✅

---

## ✅ FILES INCLUDED IN PACKAGE

### Frontend (React App)
- index.html
- .htaccess (with API exception rules)
- assets/ folder (JS, CSS, images)
- robots.txt

### Backend (PHP API)
- api/.htaccess (CORS headers)
- api/payment/config.php
- api/payment/create-razorpay-order.php
- api/payment/verify-razorpay.php

### Config Files
- php/config/cors.php
- php/config/env.php
- .env (Razorpay keys)

---

## 🧪 AFTER UPLOAD - VERIFY

### Step 1: Test API Endpoint
Open browser: https://cybaemtech.in/offers/api/payment/config

**Expected:**
```json
{"key":"rzp_live_YOUR_KEY","enabled":true}
```

**If 404:** API files not uploaded correctly
**If HTML:** .htaccess not working

### Step 2: Test Payment Button
1. Go to: https://cybaemtech.in/offers/#purchase
2. Fill form:
   - Name: Test
   - Email: test@example.com
   - Phone: 9999999999
3. Check both boxes
4. Click "PAY ₹17,700 & START NOW"
5. Razorpay should open! ✅

### Step 3: Check Console
Press F12 → Console

**Should see:**
```
🚀 Starting payment process...
Form data: {name: "Test", email: "test@example.com", phone: "9999999999"}
📡 Fetching payment config from API
✅ Config fetched: {enabled: true, hasKey: true}
📡 Creating order via API
✅ Order created
🚪 Opening Razorpay payment gateway...
✅ Razorpay gateway opened
```

**NO MORE 404 ERRORS!** ✅

---

## 📂 FINAL STRUCTURE ON SERVER

After upload, your cPanel should have:

```
public_html/offers/
├── .htaccess              ✅ React routing + API exception
├── .env                   ✅ Razorpay keys
├── index.html             ✅ Main app
├── robots.txt
├── assets/
│   ├── index-*.js         ✅ React app
│   ├── index-*.css        ✅ Styles
│   └── *.png             ✅ Images
├── api/
│   ├── .htaccess          ✅ CORS headers
│   └── payment/
│       ├── config.php     ✅ Returns Razorpay key
│       ├── create-razorpay-order.php  ✅ Creates order
│       └── verify-razorpay.php        ✅ Verifies payment
└── php/
    └── config/
        ├── cors.php       ✅ CORS helper
        └── env.php        ✅ Environment loader
```

---

## 🔧 PERMISSIONS

After upload, set these permissions:
- Folders (api/, php/, assets/): 755
- PHP files (*.php): 644
- .htaccess files: 644
- .env file: 644 or 600

---

## 🐛 TROUBLESHOOTING

### Still getting 404?
1. **Check file exists:** 
   - cPanel File Manager → offers/api/payment/config.php
   - Should be there!

2. **Check file path:**
   - Must be: public_html/offers/api/payment/config.php
   - NOT: public_html/api/payment/config.php

3. **Check .htaccess:**
   - File: public_html/offers/.htaccess
   - Should have line: `RewriteCond %{REQUEST_URI} ^/offers/api/ [NC]`

### Getting HTML instead of JSON?
- .htaccess is redirecting API calls
- Make sure api/.htaccess is uploaded
- Check main .htaccess has API exception

### Permission denied?
```bash
chmod 755 public_html/offers/api
chmod 755 public_html/offers/api/payment
chmod 644 public_html/offers/api/payment/*.php
```

---

## ✨ SUCCESS CHECKLIST

- [ ] Uploaded "deploy-package/offers" to cPanel
- [ ] Verified folder structure matches above
- [ ] Tested: https://cybaemtech.in/offers/api/payment/config returns JSON
- [ ] Tested: Homepage loads
- [ ] Tested: Payment button opens Razorpay
- [ ] No 404 errors in console
- [ ] Can complete test payment

---

## 🎉 DONE!

Your payment integration is now live at:
https://cybaemtech.in/offers/

Payment button will work perfectly! 🚀
