export const keycloakConfig = {
  url: import.meta.env.VITE_KEYCLOAK_URL,
  realm: import.meta.env.VITE_KEYCLOAK_REALM,
  clientId: import.meta.env.VITE_KEYCLOAK_CLIENT_ID
}

export const keycloakInitOptions = {
  pkceMethod: 'S256',
  onLoad: 'check-sso',
  enableLogging: true
}