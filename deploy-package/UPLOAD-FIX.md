🔧 FINAL FIX - Upload Updated Files
====================================

## ✅ FIXED: Added .php extension to API URLs

The payment button wasn't working because:
- Code was calling: `/api/payment/config`
- But file is: `/api/payment/config.php`

Now fixed! ✅

---

## 📤 UPLOAD THESE UPDATED FILES TO CPANEL:

### Option 1: Replace Only Changed Files (FASTEST)

Upload these files from `deploy-package/offers/`:

**1. Updated index.html & JavaScript:**
- `deploy-package/offers/index.html` → `public_html/offers/index.html`
- `deploy-package/offers/assets/index-_XzIF0cC.js` → `public_html/offers/assets/index-_XzIF0cC.js`

**2. Make sure .env file is on server:**
- `deploy-package/offers/.env` → `public_html/offers/.env`
  (Contains your Razorpay keys)

### Option 2: Replace Everything (SAFEST)

1. **Delete** `public_html/offers/` folder completely
2. **Upload** entire `deploy-package/offers/` folder
3. Done! ✅

---

## 🧪 TEST AFTER UPLOAD:

### Step 1: Test API with .php extension
Open browser: `https://cybaemtech.in/offers/api/payment/config.php`

**Should return:**
```json
{"key":"rzp_live_S3hdIQADTfvppy","enabled":true}
```

**If you see:**
```json
{"key":null,"enabled":false,"message":"Razorpay not configured"}
```
Then `.env` file is missing or not readable on server!

### Step 2: Verify .env is uploaded
In cPanel File Manager:
- Navigate to: `public_html/offers/`
- Check if `.env` file exists
- If not, upload it from `deploy-package/offers/.env`

### Step 3: Test Payment Button
1. Clear browser cache (Ctrl+Shift+R or Cmd+Shift+R)
2. Go to: `https://cybaemtech.in/offers/#purchase`
3. Fill form and click "PAY ₹17,700 & START NOW"
4. Razorpay modal should open! 🎉

### Step 4: Check Console (F12)
Should see:
```
🚀 Starting payment process...
📡 Fetching payment config from API
✅ Config fetched: {enabled: true, hasKey: true}
📡 Creating order via API
✅ Order created
🚪 Opening Razorpay payment gateway...
✅ Razorpay gateway opened
```

---

## ⚠️ IMPORTANT: .env File Check

If API returns "Razorpay not configured":

**Fix:**
1. Open cPanel File Manager
2. Go to `public_html/offers/`
3. Look for `.env` file (might be hidden - enable "Show Hidden Files")
4. If missing, upload from `deploy-package/offers/.env`
5. Set permissions: 644
6. Refresh and test again

---

## ✅ SUCCESS CHECKLIST

- [ ] Uploaded updated index.html
- [ ] Uploaded updated JavaScript file (index-_XzIF0cC.js)
- [ ] Verified .env file exists on server
- [ ] API returns: `{"enabled":true}` not `{"enabled":false}`
- [ ] Cleared browser cache
- [ ] Tested payment button
- [ ] Razorpay modal opens successfully

---

## 🎉 DONE!

Payment button will now work! The Razorpay payment gateway will open when you click the button.
