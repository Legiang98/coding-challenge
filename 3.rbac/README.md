# RBAC Backend with Keycloak

A clean, production-ready OAuth 2.0 Resource Server implementation with Role-Based Access Control (RBAC) using Keycloak as the Authorization Server.

## 🎯 Project Overview

This is a **backend-only** learning lab that demonstrates correct OAuth 2.0 / OIDC architecture:

- **Backend**: Acts as an OAuth 2.0 Resource Server (validates JWT tokens)
- **Keycloak**: Acts as the Authorization Server (issues JWT tokens)
- **No authentication logic in backend code** - all auth is delegated to Keycloak
- **RBAC enforcement** based on roles in JWT claims

## 📁 Project Structure

```
3.rbac/
├── api-rbac/                   # Node.js Resource Server
│   ├── src/
│   │   ├── config/
│   │   │   └── env.js         # Environment configuration
│   │   ├── security/
│   │   │   ├── jwks.js        # JWKS endpoint configuration
│   │   │   └── jwt.js         # JWT verification & role extraction
│   │   ├── middleware/
│   │   │   └── auth.js        # Authentication & authorization middleware
│   │   ├── routes/
│   │   │   ├── public.js      # Public endpoints
│   │   │   ├── user.js        # User endpoints (auth required)
│   │   │   ├── admin.js       # Admin endpoints (admin role required)
│   │   │   └── index.js       # Route aggregator
│   │   ├── swagger/
│   │   │   └── openapi.yaml   # OpenAPI specification
│   │   ├── app.js             # Express application setup
│   │   └── server.js          # Server bootstrap
│   ├── .env.example           # Environment variables template
│   ├── Dockerfile             # Container definition
│   └── package.json           # Dependencies
├── keycloak/
│   └── realm-export.json      # Keycloak realm configuration
├── scripts/
│   └── get-token.sh           # Helper script to get access tokens
├── postman/
│   └── RBAC-Backend.postman_collection.json  # Postman collection
├── docker-compose.yml         # Docker Compose configuration
└── README.md                  # This file
```

## 🚀 Quick Start

### Prerequisites

- Docker & Docker Compose
- Node.js 20+ (for local development)
- curl or Postman (for testing)

### 1. Start the Services

```bash
# Navigate to the project directory
cd 3.rbac

# Start Keycloak and Backend
docker-compose up -d

# Check logs
docker-compose logs -f
```

**Wait for services to be healthy** (~60 seconds for Keycloak to start)

### 2. Verify Services

```bash
# Check Keycloak
curl http://localhost:8080/health/ready

# Check Backend
curl http://localhost:3000/health
```

### 3. Access Services

- **Backend API**: http://localhost:3000
- **API Documentation**: http://localhost:3000/api-docs
- **Keycloak Admin Console**: http://localhost:8080
  - Username: `admin`
  - Password: `admin`

## 🔐 Authentication & Authorization

### Pre-configured Test Users

| Username | Password | Roles |
|----------|----------|-------|
| `testuser` | `password123` | `user` |
| `testadmin` | `admin123` | `user`, `admin` |

### Getting an Access Token

#### Option 1: Using the Helper Script

```bash
# Make script executable
chmod +x scripts/get-token.sh

# Get token for regular user
./scripts/get-token.sh testuser password123

# Get token for admin
./scripts/get-token.sh testadmin admin123
```

The script will:
- Request a token from Keycloak
- Save it to `.token` file
- Test all endpoints automatically

#### Option 2: Using curl

```bash
# Request token
curl -X POST http://localhost:8080/realms/rbac-lab/protocol/openid-connect/token \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "client_id=backend-client" \
  -d "client_secret=backend-client-secret-change-in-production" \
  -d "grant_type=password" \
  -d "username=testuser" \
  -d "password=password123"

# Extract access_token from response and save it
export TOKEN="<your-access-token>"
```

#### Option 3: Using Postman

1. Import the collection from `postman/RBAC-Backend.postman_collection.json`
2. Run "Get Token (User)" or "Get Token (Admin)"
3. The token will be automatically saved to collection variables
4. Use other requests - they'll automatically use the saved token

## 🧪 Testing Endpoints

### Public Endpoint (No Auth Required)

```bash
curl http://localhost:3000/public
```

**Expected Response:**
```json
{
  "message": "This is a public endpoint. No authentication required.",
  "timestamp": "2026-01-21T08:37:22.000Z"
}
```

### User Endpoint (Authentication Required)

```bash
curl -H "Authorization: Bearer $TOKEN" http://localhost:3000/user
```

**Expected Response (Success):**
```json
{
  "message": "Welcome! You are authenticated.",
  "user": {
    "id": "user-uuid",
    "name": "Test User",
    "email": "user@example.com",
    "roles": ["user"]
  },
  "timestamp": "2026-01-21T08:37:22.000Z"
}
```

**Expected Response (No Token):**
```json
{
  "error": "Unauthorized",
  "message": "Missing or invalid Authorization header. Expected: Bearer <token>"
}
```

### Admin Endpoint (Admin Role Required)

```bash
curl -H "Authorization: Bearer $TOKEN" http://localhost:3000/admin
```

**Expected Response (Admin User):**
```json
{
  "message": "Welcome to the admin area!",
  "admin": {
    "id": "admin-uuid",
    "name": "Test Admin",
    "email": "admin@example.com",
    "roles": ["user", "admin"]
  },
  "timestamp": "2026-01-21T08:37:22.000Z"
}
```

**Expected Response (Regular User):**
```json
{
  "error": "Forbidden",
  "message": "Access denied. Required role: admin",
  "userRoles": ["user"]
}
```

## 🏗️ Architecture

### OAuth 2.0 / OIDC Flow

```
┌─────────────┐                  ┌─────────────┐                  ┌─────────────┐
│             │                  │             │                  │             │
│   Client    │                  │  Keycloak   │                  │   Backend   │
│  (Postman)  │                  │  (AuthZ)    │                  │  (Resource) │
│             │                  │             │                  │             │
└──────┬──────┘                  └──────┬──────┘                  └──────┬──────┘
       │                                │                                │
       │  1. Request Token              │                                │
       │  (username + password)         │                                │
       ├───────────────────────────────>│                                │
       │                                │                                │
       │  2. Return JWT Access Token    │                                │
       │<───────────────────────────────┤                                │
       │                                │                                │
       │  3. Call API with Token        │                                │
       │  (Authorization: Bearer <JWT>) │                                │
       ├────────────────────────────────┼───────────────────────────────>│
       │                                │                                │
       │                                │  4. Verify JWT Signature       │
       │                                │  (fetch JWKS)                  │
       │                                │<───────────────────────────────┤
       │                                │                                │
       │                                │  5. Return Public Keys         │
       │                                ├───────────────────────────────>│
       │                                │                                │
       │                                │  6. Validate Claims            │
       │                                │  (iss, aud, exp, roles)        │
       │                                │                                │
       │  7. Return Protected Resource  │                                │
       │<────────────────────────────────────────────────────────────────┤
       │                                │                                │
```

### JWT Verification Process

The backend validates JWT tokens by:

1. **Signature Verification**: Uses JWKS endpoint to fetch Keycloak's public keys
2. **Issuer Validation**: Checks `iss` claim matches expected Keycloak realm
3. **Audience Validation**: Checks `aud` claim matches expected audience
4. **Expiration Check**: Validates `exp` claim (with 10s clock tolerance)
5. **Role Extraction**: Extracts roles from `realm_access.roles` claim
6. **Role Enforcement**: Checks if user has required role for endpoint

### Security Layers

```
Request → Helmet (Security Headers)
       → CORS (Cross-Origin)
       → JWT Verification (authenticate middleware)
       → Role Check (requireRole middleware)
       → Route Handler
```

## 🔧 Local Development

### Running Backend Locally (without Docker)

```bash
cd api-rbac

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Start Keycloak (still needs Docker)
docker-compose up -d keycloak

# Run backend locally
npm run dev
```

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Backend server port | `3000` |
| `NODE_ENV` | Environment | `development` |
| `KEYCLOAK_URL` | Keycloak base URL | `http://localhost:8080` |
| `KEYCLOAK_REALM` | Keycloak realm name | `rbac-lab` |
| `KEYCLOAK_CLIENT_ID` | Client ID | `backend-client` |
| `JWT_ISSUER` | Expected JWT issuer | `http://localhost:8080/realms/rbac-lab` |
| `JWT_AUDIENCE` | Expected JWT audience | `account` |

## 📚 API Documentation

Interactive API documentation is available at:

**http://localhost:3000/api-docs**

The Swagger UI includes:
- Full endpoint documentation
- Request/response schemas
- Bearer token authentication support
- Try-it-out functionality

## 🧩 Key Components

### JWT Verification (`src/security/jwt.js`)

```javascript
// Verify token signature and claims
const payload = await verifyAccessToken(token);

// Extract roles from token
const roles = extractRoles(payload);

// Check if user has specific role
const isAdmin = hasRole(payload, 'admin');
```

### Authentication Middleware (`src/middleware/auth.js`)

```javascript
// Require authentication
app.get('/protected', authenticate, handler);

// Require specific role
app.get('/admin', authenticate, requireRole('admin'), handler);
```

## 🔒 Security Best Practices

✅ **Implemented:**
- JWT signature verification via JWKS
- Standard claims validation (iss, aud, exp)
- Helmet for security headers
- CORS protection
- No passwords or secrets in code
- Separation of concerns (auth logic isolated)

⚠️ **For Production:**
- Change Keycloak admin password
- Change client secret
- Use HTTPS everywhere
- Enable Keycloak SSL
- Use production database (not H2)
- Implement rate limiting
- Add request logging
- Set up monitoring

## 🛠️ Troubleshooting

### Keycloak Not Starting

```bash
# Check logs
docker-compose logs keycloak

# Restart with clean state
docker-compose down -v
docker-compose up -d
```

### Token Verification Fails

```bash
# Check JWKS endpoint is accessible
curl http://localhost:8080/realms/rbac-lab/protocol/openid-connect/certs

# Verify issuer matches
# JWT iss claim should be: http://localhost:8080/realms/rbac-lab
```

### Backend Can't Connect to Keycloak

```bash
# If running backend locally, use localhost
KEYCLOAK_URL=http://localhost:8080

# If running in Docker, use service name
KEYCLOAK_URL=http://keycloak:8080
```

## 📖 Learning Resources

### OAuth 2.0 / OIDC Concepts

- **Authorization Server**: Keycloak - issues tokens
- **Resource Server**: Backend - validates tokens and serves protected resources
- **Access Token**: JWT containing user identity and roles
- **JWKS**: JSON Web Key Set - public keys for verifying JWT signatures
- **Claims**: Data embedded in JWT (sub, iss, aud, exp, roles)

### Token Anatomy

A JWT has three parts (separated by `.`):

```
eyJhbGc...  .  eyJzdWI...  .  SflKxwRJ...
  Header       Payload        Signature
```

Decode at: https://jwt.io

### Keycloak Realm Structure

```
rbac-lab (Realm)
├── Clients
│   └── backend-client (Confidential)
├── Realm Roles
│   ├── user
│   └── admin
└── Users
    ├── testuser (role: user)
    └── testadmin (roles: user, admin)
```

## 🧪 Testing Scenarios

### Scenario 1: Unauthenticated Access

```bash
# Try to access protected endpoint without token
curl http://localhost:3000/user

# Expected: 401 Unauthorized
```

### Scenario 2: Regular User Access

```bash
# Get token for regular user
TOKEN=$(./scripts/get-token.sh testuser password123 | grep "Access Token" -A 1 | tail -1)

# Access user endpoint - SUCCESS
curl -H "Authorization: Bearer $TOKEN" http://localhost:3000/user

# Try admin endpoint - FORBIDDEN
curl -H "Authorization: Bearer $TOKEN" http://localhost:3000/admin
```

### Scenario 3: Admin Access

```bash
# Get token for admin
TOKEN=$(./scripts/get-token.sh testadmin admin123 | grep "Access Token" -A 1 | tail -1)

# Access user endpoint - SUCCESS
curl -H "Authorization: Bearer $TOKEN" http://localhost:3000/user

# Access admin endpoint - SUCCESS
curl -H "Authorization: Bearer $TOKEN" http://localhost:3000/admin
```

### Scenario 4: Expired Token

```bash
# Wait for token to expire (5 minutes by default)
# Or manually use an old token

# Expected: 401 Unauthorized with "JWT verification failed" message
```

## 🎓 What You'll Learn

1. **OAuth 2.0 Architecture**
   - Separation of Authorization Server and Resource Server
   - Token-based authentication
   - Stateless authentication

2. **JWT Handling**
   - Token structure and claims
   - Signature verification using JWKS
   - Claims validation

3. **RBAC Implementation**
   - Role extraction from tokens
   - Role-based middleware
   - Authorization vs Authentication

4. **Security Best Practices**
   - No authentication logic in application code
   - Delegated authentication to identity provider
   - Proper error handling for auth failures

## 📝 License

MIT

## 🤝 Contributing

This is a learning lab. Feel free to experiment and modify!

---

**Happy Learning! 🚀**
