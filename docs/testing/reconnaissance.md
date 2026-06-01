# Reconnaissance Guide

Scope: `http://localhost:5000` only.

## Basic HTTP Recon

```powershell
curl.exe -i http://localhost:5000/health
curl.exe -i http://localhost:5000/api/profile
curl.exe -i "http://localhost:5000/lab/vulnerable-products?id=1"
```

Record:

- Host: localhost
- Port: 5000
- Technology: Node.js/Express
- Auth required on protected endpoints: API key
- Security headers visible: CSP, HSTS, X-Content-Type-Options, Referrer-Policy

## Nmap Recon

```bash
nmap -sV -p 5000 localhost
```

Add screenshot/output in the Week 5 report.
