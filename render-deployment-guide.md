# Complete Render Deployment Guide

## Phase 1: Upload Code to GitHub

### 1.1 Create GitHub Repository
1. Go to https://github.com
2. Click "New repository"
3. Name: `twins-store`
4. Make it Public
5. Don't initialize with README
6. Click "Create repository"

### 1.2 Upload Your Files
1. In the new repository, click "uploading an existing file"
2. Select ALL files from your project folder EXCEPT:
   - node_modules/ (any folder named this)
   - server/dist/
   - .env files (if any exist)
3. Drag and drop or select files
4. Commit message: "Initial commit"
5. Click "Commit changes"

## Phase 2: Deploy Backend to Render

### 2.1 Create Render Service
1. Go to https://render.com
2. Sign up/Sign in
3. Click "New +" → "Web Service"
4. Connect your GitHub account
5. Select your `twins-store` repository

### 2.2 Configure Service Settings
- **Name:** `twins-store-backend`
- **Environment:** `Node`
- **Region:** Choose closest to you
- **Branch:** `main`
- **Root Directory:** `server`
- **Build Command:** `npm install && npm run build`
- **Start Command:** `npm run start`
- **Auto-Deploy:** Yes

### 2.3 Advanced Settings
- **Node Version:** 18 (or latest LTS)
- **Environment Variables:** None needed initially

### 2.4 Deploy
1. Click "Create Web Service"
2. Wait for deployment (5-10 minutes)
3. Note your service URL (e.g., https://twins-store-backend.onrender.com)

## Phase 3: Update Frontend Configuration

### 3.1 Update API URL
After backend deployment, update `.env.production`:
```
VITE_API_URL=https://your-actual-render-url.onrender.com
```

### 3.2 Test Backend
Test these endpoints in browser or Postman:
- GET https://your-render-url.onrender.com/api/health
- GET https://your-render-url.onrender.com/api/products
- POST https://your-render-url.onrender.com/api/products (with JSON body)

## Phase 4: Deploy Frontend (Optional)

### 4.1 Frontend on Render
1. Create another Render service
2. **Type:** Static Site
3. **Build Command:** `npm install && npm run build`
4. **Publish Directory:** `dist`
5. **Environment Variables:** 
   - `VITE_API_URL=https://your-backend-url.onrender.com`

### 4.2 Frontend on Netlify/Vercel (Alternative)
- Netlify: Drag and drop `dist` folder after running `npm run build`
- Vercel: Connect GitHub repo, auto-deploy

## Troubleshooting

### Backend Issues
- Check Render logs in dashboard
- Verify `server/package.json` has correct scripts
- Ensure `server/src/index.ts` has all endpoints

### Frontend Issues
- Check browser console for API errors
- Verify VITE_API_URL is correct
- Test API endpoints directly first

### Common Render Settings
- **Health Check Path:** `/api/health`
- **Port:** Render auto-detects (uses PORT env var)
- **Timeout:** 30 seconds (default)

## Success Verification
1. Backend health check returns 200
2. GET /api/products returns product list
3. POST /api/products creates new product
4. Admin panel can add products without 404 errors