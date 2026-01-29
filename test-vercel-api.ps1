# Test Vercel API Endpoints on Your Existing Site
# Update the $baseUrl with your actual Vercel site URL

$baseUrl = "https://your-existing-site.vercel.app"  # UPDATE THIS WITH YOUR ACTUAL SITE URL

Write-Host "Testing API on your existing Vercel site: $baseUrl" -ForegroundColor Yellow
Write-Host "Make sure to update the URL above with your actual site URL!" -ForegroundColor Cyan

# Test 1: Health Check
Write-Host "`n1. Testing Health Endpoint..." -ForegroundColor Cyan
try {
    $health = Invoke-WebRequest -Uri "$baseUrl/api/health" -Method GET -UseBasicParsing
    Write-Host "✅ Health Status: $($health.StatusCode)" -ForegroundColor Green
    Write-Host "Response: $($health.Content)" -ForegroundColor Green
} catch {
    Write-Host "❌ Health check failed: $($_.Exception.Message)" -ForegroundColor Red
    Write-Host "Make sure you've updated the URL in this script!" -ForegroundColor Yellow
}

# Test 2: GET Products
Write-Host "`n2. Testing GET Products..." -ForegroundColor Cyan
try {
    $products = Invoke-WebRequest -Uri "$baseUrl/api/products" -Method GET -UseBasicParsing
    Write-Host "✅ GET Products Status: $($products.StatusCode)" -ForegroundColor Green
    Write-Host "Products: $($products.Content)" -ForegroundColor Green
} catch {
    Write-Host "❌ GET products failed: $($_.Exception.Message)" -ForegroundColor Red
}

# Test 3: POST Product
Write-Host "`n3. Testing POST Product..." -ForegroundColor Cyan
try {
    $body = @{
        name = "Test Product from PowerShell"
        price = 99
        image = "https://via.placeholder.com/300"
        category = "Test Category"
    } | ConvertTo-Json

    $post = Invoke-WebRequest -Uri "$baseUrl/api/products" -Method POST -Body $body -ContentType "application/json" -UseBasicParsing
    Write-Host "✅ POST Product Status: $($post.StatusCode)" -ForegroundColor Green
    Write-Host "Created Product: $($post.Content)" -ForegroundColor Green
} catch {
    Write-Host "❌ POST product failed: $($_.Exception.Message)" -ForegroundColor Red
}

Write-Host "`n🎯 If all tests pass, your admin panel should work perfectly!" -ForegroundColor Yellow
Write-Host "Remember to update your .env.production file with the Vercel URL." -ForegroundColor Yellow

Write-Host "`n📝 Next Steps:" -ForegroundColor Cyan
Write-Host "1. Update the URL in this script with your actual Vercel URL" -ForegroundColor White
Write-Host "2. Update .env.production with your Vercel URL" -ForegroundColor White
Write-Host "3. Commit and push changes to GitHub" -ForegroundColor White
Write-Host "4. Vercel will auto-redeploy your frontend" -ForegroundColor White