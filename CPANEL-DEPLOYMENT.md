# cPanel Deployment Instructions - /offers Base Path

## ✅ Configuration Complete

Your application is now configured for deployment at: `https://yourdomain.com/offers/`

### Updated Files:
- ✅ `vite.config.ts` - base path set to `/offers/`
- ✅ `public/.htaccess` - RewriteBase set to `/offers/`
- ✅ `src/App.tsx` - Using dynamic basename
- ✅ Build completed successfully

---

## 📦 Deployment Steps

### Step 1: Upload Built Files to cPanel

1. **Build is ready in `dist/` folder**
2. **Login to cPanel → File Manager**
3. **Create folder structure:**
   ```
   public_html/
   └── offers/          ← Create this folder
       ├── api/         ← Upload API folder here
       ├── assets/      ← Will be uploaded from dist/
       ├── index.html
       ├── .htaccess
       └── .env         ← Upload your environment file
   ```

4. **Upload files:**
   - Upload all contents from `dist/` folder to `public_html/offers/`
   - Upload `api/` folder (with PHP files) to `public_html/offers/api/`
   - Upload `.env` file to `public_html/offers/.env`

### Step 2: Set Up API Directory

Upload these API files to `public_html/offers/api/`:
```
api/
└── payment/
    ├── config.php
    ├── create-razorpay-order.php
    └── verify-razorpay.php
```

Also upload PHP config files:
```
php/
└── config/
    ├── cors.php
    ├── env.php
```

### Step 3: Configure .env File

Create/edit `public_html/offers/.env` with:
```env
# Razorpay Live Keys (for production)
RAZORPAY_KEY_ID=rzp_live_YOUR_KEY_ID
RAZORPAY_SECRET=YOUR_SECRET_KEY

# Email Configuration
SMTP_USERNAME=your@email.com
SMTP_PASSWORD=your_app_password
ADMIN_EMAIL=admin@yourdomain.com
FROM_EMAIL=noreply@yourdomain.com
FROM_NAME=Mission Digital Bharat

# Database (if needed)
DATABASE_URL=your_database_url
```

### Step 4: Set File Permissions via cPanel

Right-click on each file/folder → Change Permissions:
```
public_html/offers/        → 755
public_html/offers/.env    → 644 (or 600 for extra security)
public_html/offers/api/    → 755
public_html/offers/api/payment/*.php → 644
public_html/offers/php/config/*.php → 644
```

### Step 5: Test Your Deployment

1. **Homepage:** `https://yourdomain.com/offers/`
2. **Terms Page:** `https://yourdomain.com/offers/terms`
3. **API Config:** `https://yourdomain.com/offers/api/payment/config`

### Step 6: Test Payment Flow

1. Visit `https://yourdomain.com/offers/`
2. Scroll to "Ready to Go Digital?" section
3. Fill in contact details
4. Accept both checkboxes
5. Click "PAY ₹17,700 & START NOW"
6. Razorpay modal should open
7. After payment, should redirect to Google Form

---

## 🔍 Verification Checklist

- [ ] Homepage loads at `/offers/`
- [ ] All sections scroll correctly (Hero, Package, Purchase)
- [ ] Navigation links work
- [ ] Terms & Conditions page loads at `/offers/terms`
- [ ] Images load correctly
- [ ] Mobile responsive design works
- [ ] API endpoint returns config: `/offers/api/payment/config`
- [ ] Payment button opens Razorpay modal
- [ ] Payment completes successfully
- [ ] Redirects to Google Form after payment

---

## 🐛 Troubleshooting

### Issue: 404 Error on Page Refresh
**Cause:** `.htaccess` not configured correctly  
**Fix:** Ensure `.htaccess` has `RewriteBase /offers/`

### Issue: API Endpoints Return 404
**Cause:** API files not uploaded or incorrect path  
**Fix:** 
1. Verify `api/` folder exists in `public_html/offers/api/`
2. Check PHP files are uploaded
3. Test directly: `https://yourdomain.com/offers/api/payment/config`

### Issue: Payment Button Does Nothing
**Cause:** Razorpay keys not configured  
**Fix:** 
1. Check `.env` file has correct keys
2. Test API: `curl https://yourdomain.com/offers/api/payment/config`
3. Should return: `{"key":"rzp_live_...","enabled":true}`

### Issue: CORS Errors
**Cause:** Missing CORS headers  
**Fix:** Ensure PHP files have CORS headers (already included in `php/config/cors.php`)

### Issue: White Screen / Blank Page
**Cause:** Incorrect base path or JavaScript errors  
**Fix:** 
1. Open browser console (F12)
2. Check for errors
3. Verify all asset paths start with `/offers/`

---

## 📁 Final Directory Structure on cPanel

```
public_html/
└── offers/
    ├── index.html
    ├── .htaccess
    ├── .env
    ├── robots.txt
    ├── assets/
    │   ├── index-XXXX.js
    │   ├── index-XXXX.css
    │   └── (images)
    ├── api/
    │   └── payment/
    │       ├── config.php
    │       ├── create-razorpay-order.php
    │       └── verify-razorpay.php
    └── php/
        └── config/
            ├── cors.php
            └── env.php
```

---

## 🔒 Security Checklist

- [ ] Using HTTPS (SSL certificate installed)
- [ ] `.env` file has restricted permissions (644 or 600)
- [ ] Live Razorpay keys (not test keys)
- [ ] CORS properly configured
- [ ] Error reporting disabled in production PHP
- [ ] All sensitive files protected

---

## 📞 Support

If you encounter issues:
1. Check cPanel Error Logs
2. Check browser Console (F12 → Console tab)
3. Check Network tab for API responses
4. Verify all files are uploaded correctly

---

## ✨ Success!

Once all steps are complete, your application will be live at:
**https://yourdomain.com/offers/**

All internal navigation will work correctly with the `/offers/` base path.
