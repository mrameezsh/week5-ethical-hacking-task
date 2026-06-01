# Burp Suite CSRF Testing Guide

Scope: `http://localhost:5000` only.

## Vulnerable Route

Endpoint:

```text
POST /lab/no-csrf-profile-email
```

Body:

```json
{"email":"changed@example.com"}
```

Expected: request works without CSRF token. Mark as vulnerable lab behavior.

## Secure Route Without Token

Endpoint:

```text
POST /api/profile/email
```

Headers:

```text
Content-Type: application/json
x-api-key: test-api-key-123
```

Body:

```json
{"email":"changed@example.com"}
```

Expected: `403 Forbidden`.

## Secure Route With Token

1. Request `GET /api/csrf-token`.
2. Copy token from response.
3. Keep cookie from token response.
4. Send POST `/api/profile/email` with:
   - `x-api-key: test-api-key-123`
   - `csrf-token: TOKEN_VALUE`
   - Cookie from token response

Expected: `200 OK`.

## Screenshots to Capture

- Vulnerable route succeeds without CSRF
- Secure route fails without CSRF
- Token response from `/api/csrf-token`
- Secure route succeeds with token
