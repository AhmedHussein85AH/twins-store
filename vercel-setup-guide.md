# Vercel Deployment Guide (100% Free)

## Why Vercel?
- ✅ Completely FREE for personal projects
- ✅ Automatic deployments from GitHub
- ✅ Excellent performance and reliability
- ✅ Built-in HTTPS
- ✅ Global CDN
- ✅ No credit card required
- ✅ Serverless functions (perfect for APIs)

## What We've Set Up

### 1. API Structure (Serverless Functions)
- `api/health.ts` - Health check endpoint
- `api/products/index.ts` - GET/POST products
- `api/products/[id].ts` - GET/PUT/DELETE individual products

### 2. Configuration Files
- `vercel.json` - Vercel deployment configuration
- `package.json` - Updated with Vercel dependencies

## Step-by-Step Deployment

### Step 1: Upload to GitHub
1. Go to https://github.com
2. Click "New repository"
3. Name: `twins-store`
4. Make it **Public**
5. Don't initialize with README
6. Click "Create repository"

### Step 2: Upload Files
1. In your new repository, click "uploading an existing file"
2. Select ALL files from your project EXCEPT:
   - `node_modules/` (if exists)
   - `server/` folder (we converted it to `api/` folder)
   - `.env` files with secrets
3. Drag and drop files
4. Commit message: "Initial commit - Vercel deployment"
5. Click "Commit changes"

### Step 3: Deploy to Vercel
1. Go to https://vercel.com
2. Click "Sign up" and choose "Continue with GitHub"
3. After signing in, click "New Project"
4. Import your `twins-store` repository
5. **Project Settings:**
   - Framework Preset: **Vite**
   - Root Directory: **/** (leave empty)
   - Build Command: `npm run build`
   - Output Directory: `dist`
6. Click "Deploy"

### Step 4: Get Your API URL
After deployment (2-3 minutes):
1. Vercel will give you a URL like: `https://twins-store-abc123.vercel.app`
2. Your API endpoints will be:
   - `https://twins-store-abc123.vercel.app/api/health`
   - `https://twins-store-abc123.vercel.app/api/products`

### Step 5: Update Frontend Configuration
1. Update `.env.production`:
   ```
   VITE_API_URL=https://your-actual-vercel-url.vercel.app
   ```
2. Commit and push this change to GitHub
3. Vercel will auto-redeploy

## Testing Your Deployment

### Test API Endpoints:
```bash
# Health check
GET https://your-app.vercel.app/api/health

# Get products
GET https://your-app.vercel.app/api/products

# Create product
POST https://your-app.vercel.app/api/products
Content-Type: application/json
{
  "name": "Test Product",
  "price": 100,
  "image": "https://example.com/image.jpg",
  "category": "Test"
}
```

## Advantages Over Other Platforms

| Feature | Vercel | Render | Railway | Netlify |
|---------|--------|--------|---------|---------|
| **Free Tier** | ✅ Generous | ❌ Limited | ❌ Crashes | ✅ Good |
| **No Credit Card** | ✅ | ❌ | ❌ | ✅ |
| **Auto Deploy** | ✅ | ✅ | ✅ | ✅ |
| **Performance** | ✅ Excellent | ⚠️ OK | ⚠️ OK | ✅ Good |
| **Reliability** | ✅ | ⚠️ | ❌ | ✅ |
| **Ease of Use** | ✅ | ⚠️ | ⚠️ | ✅ |

## Troubleshooting

### Common Issues:
1. **404 on API calls**: Check that `vercel.json` is in root directory
2. **CORS errors**: API functions include CORS headers
3. **Build fails**: Make sure `@vercel/node` is in dependencies

### Success Indicators:
- ✅ Health endpoint returns 200
- ✅ GET /api/products returns product array
- ✅ POST /api/products creates new product
- ✅ Admin panel works without 404 errors

## Next Steps After Deployment
1. Test all API endpoints
2. Try adding a product in admin panel
3. Verify everything works
4. Optional: Set up custom domain (free on Vercel)