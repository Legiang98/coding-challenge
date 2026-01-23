import Keycloak from 'keycloak-js'
import { keycloakConfig, keycloakInitOptions } from '../config/keycloak'

const keycloak = new Keycloak(keycloakConfig)
console.log(keycloak)

export const initKeycloak = async () => {
  try {
    const authenticated = await keycloak.init(keycloakInitOptions)

    if (authenticated) {
      keycloak.onTokenExpired = () => {
        keycloak.updateToken(70)
          .then((refreshed) => {
            if (refreshed) {
              console.log('Token refreshed successfully')
            }
          })
          .catch(() => {
            console.error('Failed to refresh token')
            keycloak.login()
          })
      }
    }

    return authenticated
  } catch (error) {
    console.error('Failed to initialize Keycloak:', error)
    return false
  }
}

export const login = () => {
  keycloak.login({
    redirectUri: window.location.origin + '/dashboard'
  })
}

export const logout = () => {
  keycloak.logout({
    redirectUri: window.location.origin
  })
}

export const getToken = () => keycloak.token

export const getUserInfo = () => ({
  id: keycloak.tokenParsed?.sub,
  email: keycloak.tokenParsed?.email,
  name: keycloak.tokenParsed?.name || keycloak.tokenParsed?.preferred_username,
  roles: keycloak.tokenParsed?.realm_access?.roles || [],
  resourceRoles: keycloak.tokenParsed?.resource_access?.[keycloakConfig.clientId]?.roles || []
})

export const isAuthenticated = () => keycloak.authenticated || false

export const hasRole = (role) => keycloak.hasRealmRole(role) || keycloak.hasResourceRole(role)

export const updateToken = async (minValidity = 70) => {
  try {
    return await keycloak.updateToken(minValidity)
  } catch (error) {
    console.error('Failed to update token:', error)
    return false
  }
}

export default keycloak
