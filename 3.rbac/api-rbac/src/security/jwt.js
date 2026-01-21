import { jwtVerify } from 'jose';
import { JWKS } from './jwks.js';
import config from '../config/env.js';

/**
 * Verify and decode a JWT access token from Keycloak
 * 
 * @param {string} token - The JWT access token
 * @returns {Promise<object>} Decoded and verified token payload
 * @throws {Error} If token is invalid, expired, or signature verification fails
 */
export async function verifyAccessToken(token) {
  try {
    // Verify token signature using JWKS and validate standard claims
    const { payload } = await jwtVerify(token, JWKS, {
      issuer: config.jwt.issuer,
      audience: config.jwt.audience,
      clockTolerance: 10 // Allow 10 seconds clock skew
    });

    return payload;
  } catch (error) {
    throw new Error(`JWT verification failed: ${error.message}`);
  }
}

/**
 * Extract roles from the JWT payload
 * Keycloak stores roles in different locations depending on configuration
 * 
 * @param {object} payload - Decoded JWT payload
 * @returns {string[]} Array of role names
 */
export function extractRoles(payload) {
  const roles = [];

  // Realm roles
  if (payload.realm_access?.roles) {
    roles.push(...payload.realm_access.roles);
  }

  // Client roles (for the specific client)
  if (payload.resource_access?.[config.keycloak.clientId]?.roles) {
    roles.push(...payload.resource_access[config.keycloak.clientId].roles);
  }

  return roles;
}

/**
 * Check if user has a specific role
 * 
 * @param {object} payload - Decoded JWT payload
 * @param {string} requiredRole - Role to check for
 * @returns {boolean} True if user has the role
 */
export function hasRole(payload, requiredRole) {
  const roles = extractRoles(payload);
  return roles.includes(requiredRole);
}

export default {
  verifyAccessToken,
  extractRoles,
  hasRole
};
