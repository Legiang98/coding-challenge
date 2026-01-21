import { verifyAccessToken, extractRoles, hasRole } from '../security/jwt.js';

/**
 * Middleware to authenticate requests using JWT Bearer tokens
 * Validates the token and attaches user info to req.user
 */
export async function authenticate(req, res, next) {
  try {
    // Extract token from Authorization header
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        error: 'Unauthorized',
        message: 'Missing or invalid Authorization header. Expected: Bearer <token>'
      });
    }

    const token = authHeader.substring(7); // Remove 'Bearer ' prefix

    // Verify token and get payload
    const payload = await verifyAccessToken(token);

    // Attach user information to request
    req.user = {
      sub: payload.sub,
      email: payload.email,
      name: payload.name || payload.preferred_username,
      roles: extractRoles(payload),
      payload // Full payload for debugging
    };

    next();
  } catch (error) {
    return res.status(401).json({
      error: 'Unauthorized',
      message: error.message
    });
  }
}

/**
 * Middleware factory to require specific roles
 * Returns a middleware function that checks if user has the required role
 * 
 * @param {string} requiredRole - Role name required to access the endpoint
 */
export function requireRole(requiredRole) {
  return (req, res, next) => {
    // User must be authenticated first
    if (!req.user) {
      return res.status(401).json({
        error: 'Unauthorized',
        message: 'Authentication required'
      });
    }

    // Check if user has the required role
    if (!req.user.roles.includes(requiredRole)) {
      return res.status(403).json({
        error: 'Forbidden',
        message: `Access denied. Required role: ${requiredRole}`,
        userRoles: req.user.roles
      });
    }

    next();
  };
}

export default {
  authenticate,
  requireRole
};
