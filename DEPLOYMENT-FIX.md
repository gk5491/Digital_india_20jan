# 🔧 Payment Button Fix - API Configuration

## Issue
Payment button not working on production at `https://cybaemtech.in/offers/`

## Root Cause
The .htaccess was redirecting ALL requests (including API calls) to index.html, so API endpoints were returning HTML instead of JSON.

## Solution Applied

### 1. Updated `.htaccess` in `/offers/` folder
Added exception for API requests:
```apache
# Don't rewrite API requests - let them pass through to PHP files
RewriteCond %{REQUEST_URI} ^/offers/api/ [NC]
RewriteRule ^ - [L]
```

### 2. Created `api/.htaccess` 
Added CORS headers and PHP execution rules.

---

## 📦 Files to Upload to cPanel

### Upload these updated files:

1. **`dist/.htaccess`** → Upload to `public_html/offers/.htaccess`
2. **`api/.htaccess`** → Upload to `public_html/offers/api/.htaccess`

---

## 🧪 Testing After Upload

### Step 1: Test API Endpoint
Open in browser: `https://cybaemtech.in/offers/api/payment/config`

**Expected Response:**
```json
{
  "key": "rzp_live_...",
  "enabled": true
}
```

**If you get HTML instead**, the API files are not in the right location or .htaccess needs adjustment.

### Step 2: Test Payment Button
1. Visit: `https://cybaemtech.in/offers/#purchase`
2. Fill in:
   - Name: Test User
   - Email: test@example.com
   - Phone: 9999999999
3. Check both checkboxes
4. Click "PAY ₹17,700 & START NOW"
5. Razorpay modal should open

### Step 3: Check Browser Console
Press F12 → Console tab

**You should see:**
```
🚀 Starting payment process...
📡 Fetching payment config from API
✅ Config fetched: {enabled: true, hasKey: true}
📡 Creating order via API
✅ Order created: {id: "order_...", amount: 1770000, currency: "INR"}
🔧 Setting up Razorpay options...
🎯 Creating Razorpay instance...
🚪 Opening Razorpay payment gateway...
✅ Razorpay gateway opened
```

**If you see errors**, note the exact error message.

---

## 📂 Verify Directory Structure on cPanel

Make sure your structure looks like this:

```
public_html/offers/
├── .htaccess               ← Updated file (from dist/)
├── index.html
├── .env
├── assets/
│   ├── index-*.js
│   ├── index-*.css
│   └── *.png
├── api/
│   ├── .htaccess          ← New file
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

## 🔍 Troubleshooting

### Problem: Still getting HTML from API endpoint

**Check:**
1. Is `api/` folder in the correct location? (`public_html/offers/api/`)
2. Are PHP files actually there? (Use cPanel File Manager)
3. Is `.env` file present in `/offers/`?
4. Are file permissions correct?
   - `api/` folder: 755
   - `api/.htaccess`: 644
   - `api/payment/*.php`: 644

**Fix:**
```bash
# Via cPanel Terminal or SSH
cd public_html/offers
chmod 755 api/
chmod 644 api/.htaccess
chmod 644 api/payment/*.php
```

### Problem: CORS errors in console

**Check:**
1. Is `api/.htaccess` uploaded?
2. Does it have CORS headers?

**Fix:** Ensure `api/.htaccess` has:
```apache
Header set Access-Control-Allow-Origin "*"
Header set Access-Control-Allow-Methods "GET, POST, PUT, DELETE, OPTIONS"
Header set Access-Control-Allow-Headers "Content-Type, Authorization"
```

### Problem: 500 Internal Server Error

**Possible causes:**
1. PHP syntax error in API files
2. Missing dependencies (php-curl, etc.)
3. Wrong PHP version

**Check cPanel Error Logs:**
- cPanel → Metrics → Errors
- Look for PHP errors

### Problem: Razorpay keys not found

**Check `.env` file:**
```bash
# Via cPanel File Manager, view /offers/.env
Should contain:
RAZORPAY_KEY_ID=rzp_live_YOUR_KEY
RAZORPAY_SECRET=YOUR_SECRET
```

---

## ✅ Final Checklist

- [ ] Upload updated `dist/.htaccess` to `/offers/.htaccess`
- [ ] Upload new `api/.htaccess` to `/offers/api/.htaccess`
- [ ] Test: `https://cybaemtech.in/offers/api/payment/config` returns JSON
- [ ] Test: Payment button opens Razorpay modal
- [ ] Verify: No errors in browser console
- [ ] Test: Complete a test payment (₹17,700)
- [ ] Verify: Redirects to Google Form after payment

---

## 🆘 If Still Not Working

1. **Check API endpoint directly:**
   ```bash
   curl https://cybaemtech.in/offers/api/payment/config
   ```
   Should return JSON, not HTML

2. **Check browser Network tab:**
   - Open DevTools (F12)
   - Go to Network tab
   - Click payment button
   - Look at the request to `/offers/api/payment/config`
   - Check response (should be JSON)

3. **Verify PHP is working:**
   Create test file: `public_html/offers/test.php`
   ```php
   <?php
   header('Content-Type: application/json');
   echo json_encode(['status' => 'working']);
   ?>
   ```
   Visit: `https://cybaemtech.in/offers/test.php`
   Should return: `{"status":"working"}`

---

## 📞 Support

If issues persist, check:
1. cPanel Error Logs
2. Browser Console (F12)
3. Network tab for API responses
4. PHP version (should be 7.4+)
5. mod_rewrite enabled on server
