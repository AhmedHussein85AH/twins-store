# Railway Deployment Instructions

## Current Issue
Your Railway deployment is missing the POST /api/products endpoint. The server code in this repository has the correct endpoints, but Railway is running an older version.

## Files That Need to Be Deployed
- `server/src/index.ts` (contains all API endpoints)
- `server/package.json` (dependencies and scripts)
- `server/tsconfig.json` (TypeScript configuration)
- `railway.toml` (Railway configuration)

## Deployment Steps

### Option 1: GitHub Integration (Recommended)
1. Push this code to a GitHub repository
2. Connect Railway to your GitHub repository
3. Railway will auto-deploy when you push changes

### Option 2: Railway CLI
1. Install Railway CLI
2. Run `railway login`
3. Run `railway link` to connect to your project
4. Run `railway up` to deploy

### Option 3: Manual Upload
1. Go to Railway dashboard
2. Create new service from this codebase
3. Set build command: `cd server && npm run build`
4. Set start command: `cd server && npm run start`

## Environment Variables Needed
- PORT (Railway sets this automatically)

## Verification
After deployment, test these endpoints:
- GET https://twins-store-production.up.railway.app/api/health
- GET https://twins-store-production.up.railway.app/api/products
- POST https://twins-store-production.up.railway.app/api/products (with JSON body)