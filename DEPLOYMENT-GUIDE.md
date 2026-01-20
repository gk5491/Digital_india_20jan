# cPanel Deployment Guide - Mission Digital Bharat

## Overview
This application is configured to be deployed at `/offers` path on cPanel.

## Pre-Deployment Checklist

### 1. Build the Application
```bash
npm run build
```

### 2. File Structure After Build
```
dist/
├── index.html
├── assets/
│   ├── *.js
│   ├── *.css
│   └── images
├── .htaccess (from public folder)
└── robots.txt
```

## cPanel Deployment Steps

### Step 1: Upload Files
1. Log in to your cPanel
2. Go to File Manager
3. Navigate to `public_html/offers/` (create the folder if it doesn't exist)
4. Upload all contents from the `dist/` folder to `public_html/offers/`
5. Ensure `.htaccess` file is uploaded

### Step 2: Set Up API Backend

#### Option A: Using Node.js on cPanel (Recommended)
1. Go to cPanel → Setup Node.js App
2. Create new application:
   - Node.js version: 18 or higher
   - Application mode: Production
   - Application root: `/home/username/public_html/offers`
   - Application URL: `/offers/api`
   - Application startup file: `php-proxy-server.cjs`
3. Set environment variables in cPanel:
   ```
   RAZORPAY_KEY_ID=your_key_id
   RAZORPAY_SECRET=your_secret
   PORT=3001
   ```
4. Start the application

#### Option B: Using PHP Files Directly
1. Create `api/` folder in `public_html/offers/`
2. Upload all PHP files from your local `api/` folder to cPanel's `api/` folder:
   ```
   public_html/offers/api/
   └── payment/
       ├── config.php
       ├── create-razorpay-order.php
       └── verify-razorpay.php
   ```
3. Upload `.env` file to `public_html/offers/`
4. Set proper permissions:
   ```
   chmod 644 .env
   chmod 755 api/
   chmod 644 api/payment/*.php
   ```

### Step 3: Configure Environment Variables

Create or edit `/offers/.env` file on cPanel with:
```env
# Razorpay Configuration
RAZORPAY_KEY_ID=rzp_live_YOUR_KEY_ID
RAZORPAY_SECRET=YOUR_SECRET_KEY

# Email Configuration (if using)
SMTP_USERNAME=your@email.com
SMTP_PASSWORD=your_password
ADMIN_EMAIL=admin@yourdomain.com
FROM_EMAIL=noreply@yourdomain.com
FROM_NAME=Mission Digital Bharat
```

### Step 4: Verify .htaccess Configuration

Ensure `.htaccess` in `/offers/` contains:
```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /offers/
  
  # Handle React Router
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule ^ index.html [L]
</IfModule>
```

### Step 5: Test the Deployment

1. Visit: `https://yourdomain.com/offers/`
2. Check if the homepage loads correctly
3. Test navigation to `/offers/terms`
4. Test payment flow:
   - Fill in contact details
   - Accept terms and conditions
   - Click "PAY ₹17,700 & START NOW"
   - Verify Razorpay modal opens

### Step 6: Verify API Endpoints

Test these URLs in browser or Postman:
- `https://yourdomain.com/offers/api/payment/config` (should return Razorpay key)
- `https://yourdomain.com/offers/api/payment/create-razorpay-order` (POST request)

## Important Production Settings

### 1. Use Live Razorpay Keys
Update `.env`:
```env
RAZORPAY_KEY_ID=rzp_live_XXXXXXXXXX
RAZORPAY_SECRET=YOUR_LIVE_SECRET
```

### 2. Enable HTTPS
Ensure SSL certificate is installed on your domain

### 3. Security Checklist
- [ ] `.env` file is not publicly accessible
- [ ] CORS is properly configured
- [ ] SSL certificate is active
- [ ] Payment webhook URLs are configured in Razorpay dashboard
- [ ] Test payment in test mode first

## Troubleshooting

### Issue: 404 on Page Refresh
**Solution:** Ensure `.htaccess` is in the correct location with proper RewriteBase

### Issue: API Endpoints Not Working
**Solution:** 
1. Check if API folder exists in `/offers/api/`
2. Verify PHP files have correct permissions
3. Check `.env` file is readable

### Issue: Razorpay Modal Not Opening
**Solution:**
1. Check browser console for errors
2. Verify Razorpay script is loaded in index.html
3. Test API endpoint: `/api/payment/config`

### Issue: CORS Errors
**Solution:** Ensure `.htaccess` has CORS headers enabled

## File Permissions
```
public_html/offers/
├── .htaccess (644)
├── index.html (644)
├── .env (644 or 600)
├── assets/ (755)
│   └── files (644)
└── api/ (755)
    └── payment/ (755)
        └── *.php (644)
```

## Post-Deployment Checklist
- [ ] Homepage loads at `https://yourdomain.com/offers/`
- [ ] Navigation works (Hero, Package, Purchase sections)
- [ ] Terms page accessible at `/offers/terms`
- [ ] Payment config API returns valid key
- [ ] Payment gateway opens successfully
- [ ] Test payment completes and redirects to Google Form
- [ ] All images and assets load correctly
- [ ] Mobile responsive design works
- [ ] SSL certificate is active

## Support
For issues, check:
1. cPanel Error Logs
2. Browser Developer Console
3. API response in Network tab
