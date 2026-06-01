# Week 5 Ethical Hacking & Exploiting Vulnerabilities Task

This project is a safe local lab for the Week 5 cybersecurity internship task. It includes:

- Reconnaissance commands for a local test API
- SQL injection lab endpoint for authorized testing
- SQL injection fixed endpoint using validation and prepared-statement style pattern
- CSRF vulnerable lab endpoint for Burp Suite testing
- CSRF protected endpoint using `csurf`
- API key authentication
- Security headers, CORS, and rate limiting from Week 4 foundation
- Ethical hacking report template

> Only test your own localhost/lab application. Do not run SQLMap, Burp active scans, Nikto, ZAP, or similar tools against public websites or systems you do not own or have written permission to test.

---

## 1. Run the project on Windows PowerShell

Open VS Code terminal in the project root, then run:

```powershell
cd backend
Copy-Item .env.example .env
npm.cmd install
npm.cmd run dev
```

If PowerShell blocks npm scripts, use `npm.cmd` exactly as shown.

Open health route:

```text
http://localhost:5000/health
```

Or test using terminal:

```powershell
curl.exe -i http://localhost:5000/health
```

Expected: `HTTP/1.1 200 OK`.

---

## 2. Reconnaissance

Basic service check:

```powershell
curl.exe -i http://localhost:5000/health
curl.exe -i http://localhost:5000/api/profile
```

If using Kali/Linux and Nmap is installed:

```bash
nmap -sV -p 5000 localhost
```

Document these in `security-reports/week5-ethical-hacking-report.md`.

---

## 3. SQL Injection Lab Test

### 3.1 Vulnerable lab endpoint

Normal request:

```powershell
curl.exe -i "http://localhost:5000/lab/vulnerable-products?id=1"
```

Injection-style request:

```powershell
curl.exe -i "http://localhost:5000/lab/vulnerable-products?id=1%20OR%201=1"
```

Expected: response shows multiple products and `vulnerable: true`.

Syntax-break test:

```powershell
curl.exe -i "http://localhost:5000/lab/vulnerable-products?id=1'"
```

Expected: simulated SQL syntax error from lab endpoint.

### 3.2 SQLMap detection-only command

Run only against localhost lab endpoint:

```bash
sqlmap -u "http://localhost:5000/lab/vulnerable-products?id=1" --batch --level=1 --risk=1 --flush-session
```

Do not dump data. This lab is only for detection and report evidence.

### 3.3 Fixed endpoint

Secure endpoint without API key:

```powershell
curl.exe -i "http://localhost:5000/api/products?id=1"
```

Expected: `401 Unauthorized`.

Secure endpoint with API key:

```powershell
curl.exe -i -H "x-api-key: test-api-key-123" "http://localhost:5000/api/products?id=1"
```

Expected: `200 OK`.

Attempt SQL injection against fixed endpoint:

```powershell
curl.exe -i -H "x-api-key: test-api-key-123" "http://localhost:5000/api/products?id=1%20OR%201=1"
```

Expected: `400 Bad Request`, because only numeric product IDs are accepted.

SQLMap retest of fixed endpoint:

```bash
sqlmap -u "http://localhost:5000/api/products?id=1" --headers="x-api-key: test-api-key-123" --batch --level=1 --risk=1 --flush-session
```

Document that the fixed endpoint validates input and uses a prepared-statement/bound-parameter pattern.

---

## 4. CSRF Testing

### 4.1 Create request body file

PowerShell:

```powershell
Set-Content -Path .\update-email.json -Value '{"email":"changed@example.com"}'
```

### 4.2 Vulnerable lab endpoint without CSRF

```powershell
curl.exe -i -X POST "http://localhost:5000/lab/no-csrf-profile-email" -H "Content-Type: application/json" --data-binary "@update-email.json"
```

Expected: `200 OK` and `vulnerable: true`.

### 4.3 Secure endpoint without CSRF token

```powershell
curl.exe -i -X POST "http://localhost:5000/api/profile/email" -H "Content-Type: application/json" -H "x-api-key: test-api-key-123" --data-binary "@update-email.json"
```

Expected: `403 Forbidden` with `Invalid or missing CSRF token`.

### 4.4 Get CSRF token

```powershell
curl.exe -c cookies.txt http://localhost:5000/api/csrf-token
```

Copy the token value from the response.

### 4.5 Secure endpoint with CSRF token

Replace `PASTE_TOKEN_HERE` with the token you copied:

```powershell
curl.exe -b cookies.txt -i -X POST "http://localhost:5000/api/profile/email" -H "Content-Type: application/json" -H "x-api-key: test-api-key-123" -H "csrf-token: PASTE_TOKEN_HERE" --data-binary "@update-email.json"
```

Expected: `200 OK` and `fixed: true`.

---

## 5. Burp Suite Test

1. Open Burp Suite Community.
2. Configure browser proxy to `127.0.0.1:8080`.
3. Visit `http://localhost:5000/health`.
4. Send a POST request to `/api/profile/email` without `csrf-token`.
5. Confirm response is `403 Forbidden`.
6. Get token from `/api/csrf-token` and repeat with the valid token.
7. Confirm secure endpoint returns `200 OK` only with valid API key and CSRF token.

Save screenshots for your report.

---

## 6. Deliverables Checklist

- [ ] Reconnaissance evidence added
- [ ] SQL injection lab test screenshots added
- [ ] SQLMap detection screenshot added
- [ ] Secure SQLi fix screenshot added
- [ ] Burp CSRF missing-token screenshot added
- [ ] CSRF token success screenshot added
- [ ] `security-reports/week5-ethical-hacking-report.md` completed
- [ ] GitHub repository updated

