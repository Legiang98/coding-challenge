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
    audience: process.env.JWT_AUDIENCE || 'account',
    accessTokenSecretSignature: process.env.ACCESS_TOKEN_SECRET_SIGNATURE,
    refreshTokenSecretSignature: process.env.REFRESH_TOKEN_SECRET_SIGNATURE,
    accessTokenExpiresIn: process.env.ACCESS_TOKEN_EXPIRES_IN,
    refreshTokenExpiresIn: process.env.REFRESH_TOKEN_EXPIRES_IN
  }
};

export default config;
