/**
 * Login Controller
 * Handles authentication requests against Keycloak
 */

/**
 * Login function
 * POST /login
 * 
 * Flow:
 * 1. Validate request body (username, password)
 * 2. Construct Keycloak token endpoint URL
 * 3. Make POST request to Keycloak with:
 *    - client_id
 *    - client_secret
 *    - grant_type: 'password'
 *    - username
 *    - password
 * 4. Handle Keycloak response:
 *    - If success: Return access_token, refresh_token, etc.
 *    - If 401/403: Return invalid credentials error
 *    - If other error: Return 500 internal server error
 */
export const login = async (req, res, next) => {
  try {
    // TODO: Extract username and password from req.body

    // TODO: Validate input presence

    // TODO: Prepare Keycloak token endpoint parameters
    // const params = new URLSearchParams();
    // params.append('client_id', process.env.KEYCLOAK_CLIENT_ID);
    // ...

    // TODO: Call Keycloak Token API (using axios or fetch)
    
    // TODO: Return tokens to client
    
    res.status(501).json({ message: 'Login endpoint not implemented yet' });
  } catch (error) {
    next(error);
  }
};

/**
 * Logout function (Optional)
 * POST /logout
 * 
 * Flow:
 * 1. Get refresh_token from request
 * 2. Call Keycloak logout endpoint to invalidate session
 */
export const logout = async (req, res, next) => {
  try {
    // TODO: Implement logout logic
    res.status(501).json({ message: 'Logout endpoint not implemented yet' });
  } catch (error) {
    next(error);
  }
};
