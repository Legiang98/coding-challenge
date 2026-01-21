import dotenv from 'dotenv';

dotenv.config();

export const config = {
  server: {
    port: process.env.PORT || 3000,
    env: process.env.NODE_ENV || 'development'
  },
  keycloak: {
    url: process.env.KEYCLOAK_URL || 'http://localhost:8080',
    realm: process.env.KEYCLOAK_REALM || 'rbac-lab',
    clientId: process.env.KEYCLOAK_CLIENT_ID || 'backend-client'
  },
  jwt: {
    issuer: process.env.JWT_ISSUER || 'http://localhost:8080/realms/rbac-lab',
    audience: process.env.JWT_AUDIENCE || 'account'
  }
};

export default config;
