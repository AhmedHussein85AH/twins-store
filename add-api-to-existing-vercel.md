# Add API to Existing Vercel Project

## Current Situation
- ✅ Frontend already deployed on Vercel
- ❌ Backend API missing (causing 404 errors)
- 🎯 Goal: Add API to same Vercel project

## Solution: Add API Functions to Existing Project

### Step 1: Add API Files to Your Repository
You need to add these files to your existing GitHub repository:

**Required Files:**
- `api/health.ts`
- `api/products/index.ts` 
- `api/products/[id].ts`
- `vercel.json`
- Updated `package.json` (with @vercel/node dependency)

### Step 2: Update Your GitHub Repository
1. Go to your existing GitHub repository (the one connected to Vercel)
2. Add the new `api/` folder and files
3. Update `package.json` to include `@vercel/node` dependency
4. Add `vercel.json` configuration
5. Commit and push changes

### Step 3: Vercel Auto-Deployment
- Vercel will automatically detect the changes
- It will redeploy with both frontend AND backend
- Your API will be available at: `https://your-site.vercel.app/api/...`

### Step 4: Update Frontend Configuration
Since the API will be on the same domain, update your API base URL:

In `src/lib/api.ts`:
```typescript
// For same-domain deployment (recommended)
export const API_BASE = "";  // Empty string means same domain
```

Or use environment variable:
```typescript
export const API_BASE = import.meta.env.VITE_API_URL || "";
```

### Step 5: Test Everything
After deployment, your endpoints will be:
- `https://your-site.vercel.app/api/health`
- `https://your-site.vercel.app/api/products`
- `https://your-site.vercel.app/api/products/[id]`

## Advantages of This Approach
- ✅ Same domain (no CORS issues)
- ✅ One deployment to manage
- ✅ Faster API calls (same server)
- ✅ Simpler configuration
- ✅ Still 100% free