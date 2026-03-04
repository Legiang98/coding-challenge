// TODO: Auth Provider Configuration
// 
// WHAT WAS REMOVED:
// - Keycloak SDK config (url, realm, clientId)
// - Keycloak init options (PKCE, silent SSO)
//
// WHAT YOU NEED TO IMPLEMENT:
// - Define your auth provider settings (OAuth server URL, client credentials, etc.)
// - If using OAuth/OIDC: authorization endpoint, token endpoint, scopes
// - If using custom auth: API base URL, endpoints for login/logout/refresh
//
// HINT: This file should export configuration objects that authService.js will use.

export const authConfig = {
  url: import.meta.env.VITE_KEYCLOAK_URL,
  realm: import.meta.env.VITE_KEYCLOAK_REALM,
  clientId: import.meta.env.VITE_KEYCLOAK_CLIENT_ID
}

export const authOptions = {
  
}