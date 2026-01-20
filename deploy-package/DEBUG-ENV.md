🔍 DEBUG: .env File Not Loading
================================

## Current Status
✅ API endpoint works (200 response)
❌ Returns: `{enabled: false, hasKey: false}`
❌ Alert: "Payment system is temporarily unavailable"

**Problem:** .env file is not being read by PHP

---

## 🛠️ SOLUTION - Upload & Test

### Step 1: Upload Debug File
**Upload this file to test .env:**
- From: `deploy-package/offers/test-env.php`
- To: `public_html/offers/test-env.php`

### Step 2: Run Debug Test
Visit: `https://cybaemtech.in/offers/test-env.php`

**Should show:**
```json
{
  "current_dir": "/home/username/public_html/offers",
  "env_path": "/home/username/public_html/offers/.env",
  "env_exists": true,
  "env_readable": true,
  "env_loaded": true,
  "env_count": 30,
  "has_razorpay_key": true,
  "razorpay_key_preview": "rzp_live_S3hdIQ..."
}
```

**If `env_exists: false`:**
- .env file is not uploaded
- **Fix:** Upload `.env` from `deploy-package/offers/.env` to `public_html/offers/.env`

**If `env_readable: false`:**
- Permission issue
- **Fix:** Set permission to 644
  ```bash
  chmod 644 /home/username/public_html/offers/.env
  ```

**If `has_razorpay_key: false`:**
- .env file is empty or corrupted
- **Fix:** Re-upload .env file

---

## 🔧 Quick Fix Options

### Option A: Manually Check .env in cPanel
1. Open cPanel File Manager
2. Navigate to `public_html/offers/`
3. Enable "Show Hidden Files" (Settings icon)
4. Look for `.env` file
5. Click to edit and verify it contains:
   ```
   RAZORPAY_KEY_ID=rzp_live_S3hdIQADTfvppy
   RAZORPAY_SECRET=bUontuMReQI3UY1WQxg2ZeTN
   ```

### Option B: Re-upload .env File
1. Download: `deploy-package/offers/.env`
2. In cPanel File Manager → `public_html/offers/`
3. Delete old `.env` (if exists)
4. Upload new `.env` file
5. Set permissions: 644
6. Test again

### Option C: Create .env Directly in cPanel
1. cPanel File Manager → `public_html/offers/`
2. Click "New File" → Name: `.env`
3. Right-click → Edit
4. Paste this content:
```env
# Razorpay Configuration
RAZORPAY_KEY_ID=rzp_live_S3hdIQADTfvppy
RAZORPAY_SECRET=bUontuMReQI3UY1WQxg2ZeTN
RAZORPAY_TEST_KEY_ID=rzp_live_S3hdIQADTfvppy
RAZORPAY_TEST_KEY_SECRET=bUontuMReQI3UY1WQxg2ZeTN

# Email Configuration
SMTP_USERNAME=kadamprajwal358@gmail.com
SMTP_PASSWORD=yczy amgb yzge yqjs
ADMIN_EMAIL=kadamprajwal358@gmail.com
FROM_EMAIL=noreply@indosaga.com
FROM_NAME=IndoSaga Furniture

# Database
DATABASE_URL=postgresql://neondb_owner:npg_1sRGbv5Tnape@ep-cool-sky-ahhy4nd1-pooler.c-3.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require
```
5. Save
6. Set permissions: 644

---

## 🧪 After Fix - Test Again

### 1. Test Debug File
Visit: `https://cybaemtech.in/offers/test-env.php`

Should show: `"has_razorpay_key": true` ✅

### 2. Test API Config
Visit: `https://cybaemtech.in/offers/api/payment/config.php`

Should return:
```json
{"key":"rzp_live_S3hdIQADTfvppy","enabled":true}
```

### 3. Test Payment Button
1. Go to: `https://cybaemtech.in/offers/#purchase`
2. Fill form and click button
3. Should open Razorpay modal! ✅

---

## 📋 Checklist

- [ ] Uploaded test-env.php to server
- [ ] Ran debug test - checked results
- [ ] Verified .env file exists on server
- [ ] .env file has correct content
- [ ] .env file has 644 permissions
- [ ] API returns `"enabled": true`
- [ ] Payment button opens Razorpay

---

## 🆘 Still Not Working?

**If debug shows .env exists but not loading:**
- PHP might not have read permissions
- Try permission 644 or 600
- Check if server blocks .env files (some hosts do)
- Try renaming to `config.env` and update path in code

**Contact me with:**
- Screenshot of test-env.php output
- Screenshot of cPanel showing .env file
- Any errors from browser console
