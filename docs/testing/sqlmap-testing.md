# SQLMap Testing Guide

Use only against your local lab route.

## Vulnerable Lab Route

```bash
sqlmap -u "http://localhost:5000/lab/vulnerable-products?id=1" --batch --level=1 --risk=1 --flush-session
```

Purpose: detect SQL injection behavior in a lab endpoint.

## Fixed Route Retest

```bash
sqlmap -u "http://localhost:5000/api/products?id=1" --headers="x-api-key: test-api-key-123" --batch --level=1 --risk=1 --flush-session
```

Expected result: no exploitable injection, because the secure endpoint validates numeric ID input and uses a prepared-statement/bound-parameter pattern.

## Manual Proof

```powershell
curl.exe -i "http://localhost:5000/lab/vulnerable-products?id=1%20OR%201=1"
curl.exe -i -H "x-api-key: test-api-key-123" "http://localhost:5000/api/products?id=1%20OR%201=1"
```

The lab route returns multiple rows; the fixed route returns `400 Bad Request`.
