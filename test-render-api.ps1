# Test Render API Endpoints
# Update the $baseUrl with your actual Render URL after deployment

$baseUrl = "https://twins-store-backend.onrender.com"  # UPDATE THIS

Write-Host "Testing Render API at: $baseUrl" -ForegroundColor Yellow

# Test 1: Health Check
Write-Host "`n1. Testing Health Endpoint..." -ForegroundColor Cyan
try {
    $health = Invoke-WebRequest -Uri "$baseUrl/api/health" -Method GET -UseBasicParsing
    Write-Host "✅ Health Status: $($health.StatusCode)" -ForegroundColor Green
    Write-Host "Response: $($health.Content)" -ForegroundColor Green
} catch {
    Write-Host "❌ Health check failed: $($_.Exception.Message)" -ForegroundColor Red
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

Write-Host "`n🎯 If all tests pass, your admin panel should work!" -ForegroundColor Yellow
Write-Host "Don't forget to update your frontend .env.production file with the correct URL." -ForegroundColor Yellow