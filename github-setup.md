# GitHub Setup for Railway Deployment

## Step 1: Create GitHub Repository
1. Go to https://github.com
2. Click "New repository"
3. Name it "twins-store"
4. Make it public or private
5. Don't initialize with README (since you have files already)

## Step 2: Upload Your Code
Since Git CLI isn't available, use GitHub's web interface:

1. **Zip your project folder** (exclude node_modules)
2. **Go to your new GitHub repository**
3. **Click "uploading an existing file"**
4. **Drag and drop your zip file** or select files
5. **Commit the files**

## Step 3: Connect Railway to GitHub
1. **In Railway dashboard**, go to your project
2. **Click "Connect Repo"** or create new service
3. **Select your GitHub repository**
4. **Railway will auto-deploy**

## Step 4: Configure Railway Settings
- **Root Directory:** `server`
- **Build Command:** `npm install && npm run build`
- **Start Command:** `npm run start`

This is the most reliable method for continuous deployment.