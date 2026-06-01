# Week 5 Run Commands

## Start Project

```powershell
cd backend
Copy-Item .env.example .env
npm.cmd install
npm.cmd run dev
```

## Health

```powershell
curl.exe -i http://localhost:5000/health
```

## SQL Injection Lab

```powershell
curl.exe -i "http://localhost:5000/lab/vulnerable-products?id=1"
curl.exe -i "http://localhost:5000/lab/vulnerable-products?id=1%20OR%201=1"
curl.exe -i "http://localhost:5000/lab/vulnerable-products?id=1'"
```

## Fixed SQLi Endpoint

```powershell
curl.exe -i "http://localhost:5000/api/products?id=1"
curl.exe -i -H "x-api-key: test-api-key-123" "http://localhost:5000/api/products?id=1"
curl.exe -i -H "x-api-key: test-api-key-123" "http://localhost:5000/api/products?id=1%20OR%201=1"
```

## SQLMap Detection Only

```bash
sqlmap -u "http://localhost:5000/lab/vulnerable-products?id=1" --batch --level=1 --risk=1 --flush-session
sqlmap -u "http://localhost:5000/api/products?id=1" --headers="x-api-key: test-api-key-123" --batch --level=1 --risk=1 --flush-session
```

## CSRF Test

```powershell
Set-Content -Path .\update-email.json -Value '{"email":"changed@example.com"}'

curl.exe -i -X POST "http://localhost:5000/lab/no-csrf-profile-email" -H "Content-Type: application/json" --data-binary "@update-email.json"

curl.exe -i -X POST "http://localhost:5000/api/profile/email" -H "Content-Type: application/json" -H "x-api-key: test-api-key-123" --data-binary "@update-email.json"

curl.exe -c cookies.txt http://localhost:5000/api/csrf-token

curl.exe -b cookies.txt -i -X POST "http://localhost:5000/api/profile/email" -H "Content-Type: application/json" -H "x-api-key: test-api-key-123" -H "csrf-token: PASTE_TOKEN_HERE" --data-binary "@update-email.json"
```
