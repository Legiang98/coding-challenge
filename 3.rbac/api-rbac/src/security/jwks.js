import { createRemoteJWKSet } from 'jose';
import config from '../config/env.js';

/**
 * JWKS (JSON Web Key Set) endpoint for Keycloak
 * This is used to verify JWT signatures
 */
const jwksUrl = `${config.keycloak.url}/realms/${config.keycloak.realm}/protocol/openid-connect/certs`;

/**
 * Remote JWKS instance
 * jose library will automatically fetch and cache the keys
 */
export const JWKS = createRemoteJWKSet(new URL(jwksUrl));

export default JWKS;
