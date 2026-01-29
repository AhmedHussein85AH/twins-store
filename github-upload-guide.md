# GitHub Upload Guide for Render Deployment

## Step 1: Create GitHub Repository
1. Go to https://github.com
2. Click "New repository" (green button)
3. Repository name: `twins-store`
4. Description: `Twin Store E-commerce Application`
5. Make it **Public** (easier for Render)
6. **DO NOT** check "Add a README file" (you already have files)
7. Click "Create repository"

## Step 2: Upload Files
Since you don't have Git CLI, use the web interface:

1. **In your new GitHub repository**, you'll see instructions
2. **Click "uploading an existing file"** link
3. **Select all your project files** EXCEPT:
   - `node_modules/` folder (if it exists)
   - `server/node_modules/` folder (if it exists)
   - `server/dist/` folder (if it exists)
   - Any `.env` files with secrets

## Step 3: Drag and Drop Files
1. **Open your project folder** in Windows Explorer
2. **Select all files and folders** (Ctrl+A)
3. **Drag them into the GitHub upload area**
4. **Wait for upload to complete**
5. **Add commit message**: "Initial commit - Twin Store application"
6. **Click "Commit changes"**

## Step 4: Verify Upload
Check that these key files are uploaded:
- `server/src/index.ts`
- `server/package.json`
- `server/tsconfig.json`
- `render.yaml`
- `src/` folder with your React app
- `package.json` (root level)

## Alternative: Zip Upload
If drag-and-drop doesn't work:
1. **Create a zip file** of your project (exclude node_modules)
2. **In GitHub**, click "Add file" → "Upload files"
3. **Upload the zip file**
4. **GitHub will extract it automatically**