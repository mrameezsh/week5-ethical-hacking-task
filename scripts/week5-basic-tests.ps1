Write-Host "Week 5 Basic Tests" -ForegroundColor Cyan
Write-Host "1. Health"
curl.exe -i http://localhost:5000/health

Write-Host "`n2. SQLi lab normal"
curl.exe -i "http://localhost:5000/lab/vulnerable-products?id=1"

Write-Host "`n3. SQLi lab injection-style payload"
curl.exe -i "http://localhost:5000/lab/vulnerable-products?id=1%20OR%201=1"

Write-Host "`n4. Fixed endpoint valid API key"
curl.exe -i -H "x-api-key: test-api-key-123" "http://localhost:5000/api/products?id=1"

Write-Host "`n5. Fixed endpoint blocks injection"
curl.exe -i -H "x-api-key: test-api-key-123" "http://localhost:5000/api/products?id=1%20OR%201=1"
