# Deployment Guide for SilverLux

## 🚀 Hostinger Deployment

### Step 1: Build the Project
```bash
npm run build
```

### Step 2: Upload to Hostinger
1. **Access Hostinger File Manager**:
   - Log into your Hostinger control panel
   - Go to "File Manager"
   - Navigate to your domain directory: `public_html/`

2. **Upload Files**:
   - Upload **ALL** contents from the `dist/` folder to your `public_html/` directory
   - Make sure the `.htaccess` file is uploaded to the root of your domain

3. **File Structure Should Look Like**:
   ```
   public_html/
   ├── .htaccess
   ├── index.html
   ├── assets/
   │   ├── index-[hash].css
   │   └── index-[hash].js
   └── [other files...]
   ```

### Step 3: Verify Configuration
- Ensure `.htaccess` file is in the root directory
- Check that `mod_rewrite` is enabled in Hostinger
- Verify all files have proper permissions (644 for files, 755 for directories)

### Step 4: Test Your Routes
After deployment, test these URLs:
- ✅ `silverlux.bishalmondal.com` (Home page)
- ✅ `silverlux.bishalmondal.com/products` (Products page)
- ✅ `silverlux.bishalmondal.com/cart` (Cart page)
- ✅ `silverlux.bishalmondal.com/admin` (Admin page) ← This should now work!
- ✅ `silverlux.bishalmondal.com/contact` (Contact page)

## 🔧 Troubleshooting

### If Admin Page Still Doesn't Work:

1. **Check .htaccess File**:
   - Ensure the `.htaccess` file is uploaded to the root directory
   - Verify it contains the rewrite rules

2. **Enable mod_rewrite**:
   - Contact Hostinger support if mod_rewrite is not enabled
   - Or check your hosting plan includes Apache with mod_rewrite

3. **Clear Browser Cache**:
   - Hard refresh (Ctrl+F5) or clear browser cache
   - Try incognito/private browsing mode

4. **Check File Permissions**:
   - Files: 644
   - Directories: 755
   - .htaccess: 644

### Alternative Solutions:

If `.htaccess` doesn't work, try these alternatives:

1. **Contact Hostinger Support**:
   - Ask them to enable mod_rewrite for your domain
   - Request SPA routing configuration

2. **Use Hostinger's Node.js Hosting** (if available):
   - Deploy as a Node.js application
   - Use Express.js to serve the React app

## 🌐 Other Hosting Platforms

### Vercel
```bash
npm install -g vercel
vercel
```

### Netlify
1. Upload `dist/` folder contents
2. The `_redirects` file will handle routing

### GitHub Pages
1. Add `"homepage": "https://silverlux.bishalmondal.com"` to package.json
2. Use `gh-pages` package for deployment

## 📝 Important Notes

1. **Admin Access**:
   - Username: `admin`
   - Password: `silverlux2025`

2. **File Updates**:
   - Always rebuild (`npm run build`) after making changes
   - Upload the new `dist/` contents to replace old files

3. **SSL Certificate**:
   - Ensure SSL is enabled for secure admin access
   - Use `https://silverlux.bishalmondal.com/admin`

4. **Performance**:
   - The `.htaccess` file includes caching and compression rules
   - This will improve loading times

## 🆘 Still Having Issues?

If you're still experiencing problems:

1. **Check Hostinger Error Logs**:
   - Look for any server errors in the hosting control panel

2. **Test with a Simple Route**:
   - Try accessing `/products` first to see if routing works

3. **Contact Support**:
   - Hostinger Support: For hosting-specific issues
   - Developer: [bishalmondal.com](https://bishalmondal.com)

## 🔄 Update Process

When you need to update the website:

1. Make your changes locally
2. Run `npm run build`
3. Upload the new `dist/` contents to Hostinger
4. Clear browser cache and test

---

**Developed with ❤️ by [Bishal Mondal](https://bishalmondal.com)** 