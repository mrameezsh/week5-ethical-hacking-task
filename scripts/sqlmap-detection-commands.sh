#!/usr/bin/env bash
set -euo pipefail

# Authorized local testing only.
sqlmap -u "http://localhost:5000/lab/vulnerable-products?id=1" --batch --level=1 --risk=1 --flush-session
sqlmap -u "http://localhost:5000/api/products?id=1" --headers="x-api-key: test-api-key-123" --batch --level=1 --risk=1 --flush-session
