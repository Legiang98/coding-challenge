# Architecture Overview

## System Components

```
┌─────────────────────────────────────────────────────────────────┐
│                         Docker Network                          │
│                                                                 │
│  ┌──────────────────────┐         ┌──────────────────────┐    │
│  │                      │         │                      │    │
│  │     Keycloak         │         │    Backend API       │    │
│  │  (Authorization      │◄────────┤  (Resource Server)   │    │
│  │     Server)          │  JWKS   │                      │    │
│  │                      │         │                      │    │
│  │  Port: 8080          │         │  Port: 3000          │    │
│  │                      │         │                      │    │
│  └──────────────────────┘         └──────────────────────┘    │
│           ▲                                  ▲                 │
│           │                                  │                 │
└───────────┼──────────────────────────────────┼─────────────────┘
            │                                  │
            │ 1. Get Token                     │ 2. Call API
            │                                  │    with Token
            │                                  │
      ┌─────┴──────────────────────────────────┴─────┐
      │                                              │
      │              Client (Postman/curl)           │
      │                                              │
      └──────────────────────────────────────────────┘
```

## Request Flow

### 1. Token Acquisition

```
Client                    Keycloak
  │                          │
  │  POST /token             │
  │  - username              │
  │  - password              │
  │  - client_id             │
  │  - client_secret         │
  ├─────────────────────────►│
  │                          │
  │                          │ Validate credentials
  │                          │ Generate JWT
  │                          │
  │  JWT Access Token        │
  │◄─────────────────────────┤
  │                          │
```

### 2. API Request with JWT

```
Client                    Backend                   Keycloak
  │                          │                          │
  │  GET /user               │                          │
  │  Authorization: Bearer   │                          │
  ├─────────────────────────►│                          │
  │                          │                          │
  │                          │  GET /certs (JWKS)       │
  │                          ├─────────────────────────►│
  │                          │                          │
  │                          │  Public Keys             │
  │                          │◄─────────────────────────┤
  │                          │                          │
  │                          │ Verify JWT signature     │
  │                          │ Validate claims          │
  │                          │ Extract roles            │
  │                          │ Check authorization      │
  │                          │                          │
  │  Protected Resource      │                          │
  │◄─────────────────────────┤                          │
  │                          │                          │
```

## Security Layers

```
HTTP Request
    │
    ▼
┌─────────────────────────┐
│  Helmet (Security)      │  ← Security headers
└─────────────────────────┘
    │
    ▼
┌─────────────────────────┐
│  CORS                   │  ← Cross-origin policy
└─────────────────────────┘
    │
    ▼
┌─────────────────────────┐
│  JWT Verification       │  ← Signature + Claims
│  (authenticate)         │
└─────────────────────────┘
    │
    ▼
┌─────────────────────────┐
│  Role Check             │  ← RBAC enforcement
│  (requireRole)          │
└─────────────────────────┘
    │
    ▼
┌─────────────────────────┐
│  Route Handler          │  ← Business logic
└─────────────────────────┘
```

## JWT Structure

```
Header (Algorithm & Type)
{
  "alg": "RS256",
  "typ": "JWT",
  "kid": "key-id"
}

Payload (Claims)
{
  "sub": "user-uuid",
  "iss": "http://localhost:8080/realms/rbac-lab",
  "aud": "account",
  "exp": 1737450000,
  "iat": 1737449700,
  "email": "user@example.com",
  "name": "Test User",
  "realm_access": {
    "roles": ["user"]
  }
}

Signature (Verification)
RSASHA256(
  base64UrlEncode(header) + "." +
  base64UrlEncode(payload),
  privateKey
)
```

## Keycloak Realm Structure

```
rbac-lab (Realm)
│
├── Clients
│   └── backend-client
│       ├── Type: Confidential
│       ├── Secret: backend-client-secret-change-in-production
│       ├── Protocol: openid-connect
│       └── Flows: Direct Access Grants, Service Accounts
│
├── Realm Roles
│   ├── user (Standard user role)
│   └── admin (Administrator role)
│
└── Users
    ├── testuser
    │   ├── Email: user@example.com
    │   ├── Password: password123
    │   └── Roles: [user]
    │
    └── testadmin
        ├── Email: admin@example.com
        ├── Password: admin123
        └── Roles: [user, admin]
```

## Backend Code Structure

```
src/
│
├── config/
│   └── env.js                 ← Environment configuration
│
├── security/
│   ├── jwks.js                ← JWKS endpoint setup
│   └── jwt.js                 ← JWT verification & role extraction
│
├── middleware/
│   └── auth.js                ← authenticate() & requireRole()
│
├── routes/
│   ├── public.js              ← No auth required
│   ├── user.js                ← Auth required
│   ├── admin.js               ← Admin role required
│   └── index.js               ← Route aggregator
│
├── swagger/
│   └── openapi.yaml           ← API documentation
│
├── app.js                     ← Express setup
└── server.js                  ← Server bootstrap
```

## Endpoint Authorization Matrix

| Endpoint | Auth Required | Role Required | Description |
|----------|---------------|---------------|-------------|
| `GET /health` | ❌ | - | Health check |
| `GET /public` | ❌ | - | Public data |
| `GET /user` | ✅ | Any authenticated | User data |
| `GET /admin` | ✅ | `admin` | Admin data |

## Environment Variables Flow

```
.env file
    │
    ▼
config/env.js
    │
    ├──► security/jwks.js  (KEYCLOAK_URL, REALM)
    │
    ├──► security/jwt.js   (JWT_ISSUER, JWT_AUDIENCE)
    │
    └──► server.js         (PORT, NODE_ENV)
```
