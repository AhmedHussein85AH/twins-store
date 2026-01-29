# Clean Vercel Deployment Checklist

## Current Issue
Vercel error: "Function Runtimes must have a valid version"

## Root Cause
- Conflicting `server/` folder with old Express configuration
- Vercel trying to deploy wrong server setup

## Fix Steps

### 1. Clean Up Repository
**Remove these from your GitHub repository:**
- [ ] Delete entire `server/` folder
- [ ] Delete `vercel.json` (if exists)
- [ ] Remove `@vercel/node` from package.json dependencies

**Keep these files:**
- [ ] `api/health.js`
- [ ] `api/products/index.js`
- [ ] `api/products/[id].js`
- [ ] `api/test.js`
- [ ] All React app files (`src/`, `package.json`, etc.)

### 2. Update GitHub
1. Go to your GitHub repository
2. Delete the `server/` folder
3. Make sure `api/` folder is there with `.js` files
4. Commit: "Clean up for Vercel deployment"

### 3. Vercel Auto-Deploy
- Vercel will detect changes
- Should deploy successfully without runtime errors
- Takes 1-2 minutes

### 4. Test Endpoints
After successful deployment:
- `https://your-site.vercel.app/api/test` (should return "Hello from Vercel API!")
- `https://your-site.vercel.app/api/health` (should return status)
- `https://your-site.vercel.app/api/products` (should return products)

### 5. Verify Admin Panel
- Go to your admin page
- Try adding a product
- Should work without 404 errors

## Expected Result
✅ Clean deployment without runtime errors
✅ API endpoints working
✅ Admin panel functional
✅ No more "Function Runtimes" error