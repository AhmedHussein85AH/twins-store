# Test Railway Endpoints After Deployment

# Test health endpoint
Write-Host "Testing health endpoint..."
try {
    $health = Invoke-WebRequest -Uri "https://twins-store-production.up.railway.app/api/health" -Method GET -UseBasicParsing
    Write-Host "Health Status: $($health.StatusCode)" -ForegroundColor Green
    Write-Host "Response: $($health.Content)" -ForegroundColor Green
} catch {
    Write-Host "Health check failed: $($_.Exception.Message)" -ForegroundColor Red
}

# Test GET products
Write-Host "`nTesting GET products..."
try {
    $products = Invoke-WebRequest -Uri "https://twins-store-production.up.railway.app/api/products" -Method GET -UseBasicParsing
    Write-Host "GET Products Status: $($products.StatusCode)" -ForegroundColor Green
    Write-Host "Products: $($products.Content)" -ForegroundColor Green
} catch {
    Write-Host "GET products failed: $($_.Exception.Message)" -ForegroundColor Red
}

# Test POST products
Write-Host "`nTesting POST products..."
try {
    $body = '{"name":"Test Product","price":100,"image":"https://example.com/image.jpg","category":"Test"}'
    $post = Invoke-WebRequest -Uri "https://twins-store-production.up.railway.app/api/products" -Method POST -Body $body -ContentType "application/json" -UseBasicParsing
    Write-Host "POST Product Status: $($post.StatusCode)" -ForegroundColor Green
    Write-Host "Created Product: $($post.Content)" -ForegroundColor Green
} catch {
    Write-Host "POST product failed: $($_.Exception.Message)" -ForegroundColor Red
}

Write-Host "`nIf POST still fails with 404, the deployment hasn't updated yet."