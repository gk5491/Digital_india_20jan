# ✅ Ready for cPanel Deployment - /offers Base Path

## Summary of Changes

All configurations have been updated for deployment at `https://yourdomain.com/offers/`

### Files Modified:
1. **vite.config.ts** - Base path set to `/offers/`
2. **public/.htaccess** - RewriteBase updated to `/offers/`
3. **src/components/PurchaseSection.tsx** - API calls now use dynamic base path
4. **Build completed** - dist/ folder ready for upload

---

## 🚀 Quick Deployment Steps

### 1. Upload to cPanel
```
Upload dist/ contents to → public_html/offers/
Upload api/ folder to → public_html/offers/api/
Upload php/ folder to → public_html/offers/php/
Upload .env file to → public_html/offers/.env
```

### 2. Your Application URLs
- **Homepage**: `https://yourdomain.com/offers/`
- **Terms**: `https://yourdomain.com/offers/terms`
- **API Config**: `https://yourdomain.com/offers/api/payment/config`

### 3. Test These:
✅ Homepage loads  
✅ Navigation works (Hero → Package → Purchase)  
✅ Terms page accessible  
✅ Payment button opens Razorpay modal  
✅ After payment → redirects to Google Form  

---

## 📂 Required Directory Structure on cPanel

```
public_html/offers/
├── index.html (from dist/)
├── .htaccess (from dist/)
├── .env (your environment file)
├── robots.txt (from dist/)
├── assets/ (from dist/)
│   ├── index-*.js
│   ├── index-*.css
│   └── *.png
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

## 🔑 .env Configuration

Create `public_html/offers/.env`:
```env
RAZORPAY_KEY_ID=rzp_live_YOUR_KEY
RAZORPAY_SECRET=YOUR_SECRET

SMTP_USERNAME=your@email.com
SMTP_PASSWORD=your_password
ADMIN_EMAIL=admin@yourdomain.com
FROM_EMAIL=noreply@yourdomain.com
FROM_NAME=Mission Digital Bharat
```

---

## ✨ How It Works

1. **Base Path**: All assets load from `/offers/` automatically
2. **API Calls**: Payment APIs use `${apiBase}api/payment/*` which resolves to `/offers/api/payment/*`
3. **Routing**: React Router handles client-side navigation with basename `/offers/`
4. **.htaccess**: Redirects all requests to index.html (except files/folders)

---

## 🎯 Next Steps

1. Upload dist/ folder contents to cPanel
2. Upload API and PHP folders
3. Create .env file with your credentials
4. Test the application
5. Done! 🎉

For detailed instructions, see: **CPANEL-DEPLOYMENT.md**
