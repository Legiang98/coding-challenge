# Web RBAC - Authentication & Authorization Flow

## Complete System Diagram

```
┌─────────────┐         ┌─────────────┐         ┌─────────────┐
│   Browser   │         │  Keycloak   │         │   Backend   │
│  (React)    │         │  (AuthZ)    │         │   (API)     │
└──────┬──────┘         └──────┬──────┘         └──────┬──────┘
       │                       │                       │
       │ 1. Visit /            │                       │
       │ App.jsx loads         │                       │
       │                       │                       │
       │ 2. initKeycloak()     │                       │
       │ Generate verifier     │                       │
       │ Hash → challenge      │                       │
       │                       │                       │
       │ 3. Redirect to login  │                       │
       ├──────────────────────>│                       │
       │ + code_challenge      │                       │
       │ + client_id           │                       │
       │                       │                       │
       │                       │ 4. User enters        │
       │                       │    credentials        │
       │                       │    Keycloak validates │
       │                       │                       │
       │ 5. Redirect back      │                       │
       │<──────────────────────┤                       │
       │ + authorization_code  │                       │
       │                       │                       │
       │ 6. Exchange code      │                       │
       │    for tokens         │                       │
       ├──────────────────────>│                       │
       │ POST /token           │                       │
       │ + code                │                       │
       │ + code_verifier       │                       │
       │ (NO SECRET!)          │                       │
       │                       │                       │
       │                       │ 7. Verify:            │
       │                       │    hash(verifier)     │
       │                       │    == challenge?      │
       │                       │                       │
       │ 8. Return JWT         │                       │
       │<──────────────────────┤                       │
       │ {                     │                       │
       │   access_token: "..." │                       │
       │   roles: ["user"]     │                       │
       │ }                     │                       │
       │                       │                       │
       │ Store in memory       │                       │
       │ (Keycloak.js)         │                       │
       │                       │                       │
       │ 9. Call API           │                       │
       │    /user endpoint     │                       │
       ├───────────────────────┼──────────────────────>│
       │ Authorization:        │                       │
       │ Bearer eyJhbG...      │                       │
       │                       │                       │
       │                       │                       │ 10. Verify JWT
       │                       │                       │     - Fetch JWKS
       │                       │<──────────────────────┤
       │                       │     GET /certs        │
       │                       │                       │
       │                       │ Return public keys    │
       │                       ├──────────────────────>│
       │                       │                       │
       │                       │                       │ 11. Validate:
       │                       │                       │     - Signature
       │                       │                       │     - Issuer
       │                       │                       │     - Expiry
       │                       │                       │     - Audience
       │                       │                       │
       │                       │                       │ 12. Extract roles
       │                       │                       │     from JWT
       │                       │                       │
       │                       │                       │ 13. Check: has
       │                       │                       │     'user' role?
       │                       │                       │     ✅ YES
       │                       │                       │
       │ 14. Return data       │                       │
       │<───────────────────────┼───────────────────────┤
       │ { message: "..." }    │                       │
       │                       │                       │
```

## Key Concepts

### Frontend (Public Client)
- **No client secret** - Uses PKCE instead
- **PKCE Flow**: Generate random verifier → Hash to challenge → Prove ownership later
- **Token storage**: In-memory only (Keycloak.js manages this)
- **Security**: Can't keep secrets (browser code is visible to users)

### Keycloak (Authorization Server)
- **Issues JWT tokens** after validating PKCE
- **Provides JWKS** (public keys) for JWT verification
- **Not called during API requests** - Only during login/token exchange

### Backend (Resource Server)
- **Validates JWT signature** using Keycloak's public key (JWKS)
- **Extracts roles** from JWT claims (`realm_access.roles`)
- **Enforces RBAC** - Checks if user has required role
- **Stateless** - No session storage needed

## Why This Architecture?

### Public vs Confidential Clients

**Frontend (Public)**
- Code runs in browser → Anyone can view source
- Cannot safely store secrets
- Uses PKCE to prove legitimacy without secrets

**Backend (Confidential)**
- Code runs on server → Private
- Can safely store client secret
- Uses secret for service-to-service auth (if needed)

### PKCE Security

**Without PKCE:**
Attacker could intercept authorization code and exchange it for tokens.

**With PKCE:**
1. Frontend generates random `code_verifier` (only frontend knows this)
2. Sends `hash(verifier)` as `code_challenge` to Keycloak
3. Keycloak stores the challenge
4. When exchanging code, frontend sends original `verifier`
5. Keycloak verifies: `hash(verifier) == stored_challenge`
6. Only the real frontend can complete this exchange

### JWT Validation (Backend)

**Why backend doesn't call Keycloak for every request:**
- JWT contains all needed info (user ID, roles, expiry)
- Signature proves it was issued by Keycloak
- Backend verifies signature using Keycloak's public key
- Public key is cached (fetched from JWKS endpoint once)

**What backend validates:**
1. **Signature** - Proves token wasn't tampered with
2. **Issuer (iss)** - Confirms it came from your Keycloak
3. **Audience (aud)** - Confirms it's meant for your API
4. **Expiry (exp)** - Ensures token is still valid
5. **Roles** - Extracts from `realm_access.roles` claim

## Quick Start

### 1. Start Services
```bash
docker-compose up -d
```

### 2. Configure Keycloak
- Create `frontend-client` (Public, PKCE enabled)
- Create `backend-client` (Confidential, for API validation)
- Add test users with roles

### 3. Run Frontend
```bash
cd web-rbac
yarn install
yarn dev
```

### 4. Run Backend
```bash
cd api-rbac
npm install
npm run dev
```

## Testing

Visit `http://localhost:5173/`
- Should redirect to Keycloak login
- Login with test user
- Test `/user` endpoint (any authenticated user)
- Test `/admin` endpoint (requires admin role)

## Learning Resources

- **OAuth 2.0 / OIDC**: [openid.net/specs](https://openid.net/specs/openid-connect-core-1_0.html)
- **PKCE RFC**: [RFC 7636](https://tools.ietf.org/html/rfc7636)
- **JWT**: [jwt.io](https://jwt.io)
- **Keycloak Docs**: [keycloak.org/documentation](https://www.keycloak.org/documentation)
