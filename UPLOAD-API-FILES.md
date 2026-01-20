⚠️ CRITICAL FIX NEEDED - API Files Missing

## Problem
API endpoint returns 404: https://cybaemtech.in/offers/api/payment/config

This means your API files are NOT uploaded to the server.

## SOLUTION - Upload API Files

### Step 1: Create Folders on cPanel
1. Login to cPanel File Manager
2. Navigate to: `public_html/offers/`
3. Create folder: `api` (if it doesn't exist)
4. Inside `api/`, create folder: `payment`
5. Inside `offers/`, create folder: `php`
6. Inside `php/`, create folder: `config`

### Step 2: Upload PHP Files

**Upload these files from your local project:**

#### A. API Payment Files
Upload FROM → TO:
- `api/payment/config.php` → `public_html/offers/api/payment/config.php`
- `api/payment/create-razorpay-order.php` → `public_html/offers/api/payment/create-razorpay-order.php`
- `api/payment/verify-razorpay.php` → `public_html/offers/api/payment/verify-razorpay.php`

#### B. PHP Config Files
Upload FROM → TO:
- `php/config/cors.php` → `public_html/offers/php/config/cors.php`
- `php/config/env.php` → `public_html/offers/php/config/env.php`

#### C. Environment File
Upload FROM → TO:
- `.env` → `public_html/offers/.env`

#### D. .htaccess Files
Upload FROM → TO:
- `dist/.htaccess` → `public_html/offers/.htaccess`
- `api/.htaccess` → `public_html/offers/api/.htaccess`

### Step 3: Verify Upload

After uploading, your structure should look like:
```
public_html/offers/
├── .htaccess
├── .env
├── index.html
├── assets/
├── api/
│   ├── .htaccess
│   └── payment/
│       ├── config.php
│       ├── create-razorpay-order.php
│       └── verify-razorpay.php
└── php/
    └── config/
        ├── cors.php
        └── env.php
```

### Step 4: Set Permissions

Right-click each file/folder in cPanel → Change Permissions:
- `api/` folder: 755
- `api/.htaccess`: 644
- `api/payment/` folder: 755
- `api/payment/*.php`: 644
- `php/` folder: 755
- `php/config/` folder: 755
- `php/config/*.php`: 644
- `.env`: 644

### Step 5: Test API Endpoint

Visit: https://cybaemtech.in/offers/api/payment/config

**Should show:**
```json
{"key":"rzp_live_YOUR_KEY","enabled":true}
```

**If still 404:**
- API files are not uploaded
- Check folder names are correct
- Check file names match exactly (case-sensitive)

### Step 6: Test Payment Button

1. Go to: https://cybaemtech.in/offers/#purchase
2. Fill form
3. Click "PAY ₹17,700 & START NOW"
4. Should open Razorpay modal

---

## Quick Checklist

- [ ] Created `api/` folder in `/offers/`
- [ ] Created `api/payment/` folder
- [ ] Uploaded all 3 PHP files to `api/payment/`
- [ ] Created `php/config/` folders
- [ ] Uploaded `cors.php` and `env.php`
- [ ] Uploaded `.env` file with Razorpay keys
- [ ] Uploaded both `.htaccess` files
- [ ] Set correct permissions
- [ ] Tested API endpoint (should return JSON)
- [ ] Tested payment button

---

## File Locations Summary

Find these files on your LOCAL computer and upload them:

**Local Path → Server Path**
```
digital-india/api/payment/config.php
  → public_html/offers/api/payment/config.php

digital-india/api/payment/create-razorpay-order.php
  → public_html/offers/api/payment/create-razorpay-order.php

digital-india/api/payment/verify-razorpay.php
  → public_html/offers/api/payment/verify-razorpay.php

digital-india/php/config/cors.php
  → public_html/offers/php/config/cors.php

digital-india/php/config/env.php
  → public_html/offers/php/config/env.php

digital-india/.env
  → public_html/offers/.env

digital-india/dist/.htaccess
  → public_html/offers/.htaccess

digital-india/api/.htaccess
  → public_html/offers/api/.htaccess
```
