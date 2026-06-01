Write-Host "Week 5 CSRF Tests" -ForegroundColor Cyan
Set-Content -Path .\update-email.json -Value '{"email":"changed@example.com"}'

Write-Host "1. Vulnerable lab endpoint without CSRF token"
curl.exe -i -X POST "http://localhost:5000/lab/no-csrf-profile-email" -H "Content-Type: application/json" --data-binary "@update-email.json"

Write-Host "`n2. Secure endpoint without CSRF token. Expected 403."
curl.exe -i -X POST "http://localhost:5000/api/profile/email" -H "Content-Type: application/json" -H "x-api-key: test-api-key-123" --data-binary "@update-email.json"

Write-Host "`n3. Get CSRF token. Copy csrfToken from response."
curl.exe -c cookies.txt http://localhost:5000/api/csrf-token

Write-Host "`n4. Then run manually with token:"
Write-Host 'curl.exe -b cookies.txt -i -X POST "http://localhost:5000/api/profile/email" -H "Content-Type: application/json" -H "x-api-key: test-api-key-123" -H "csrf-token: PASTE_TOKEN_HERE" --data-binary "@update-email.json"'
