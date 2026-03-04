import { authConfig } from '../config/auth'
import Keycloak from 'keycloak-js'

const keycloak = new Keycloak(authConfig)

export const initAuth = () => {
  return keycloak.init({
    onLoad: 'check-sso',
    silentCheckSsoRedirectUri: window.location.origin + '/silent-check-sso.html',
    pkceMethod: 'S256',
  })
    .then((authenticated) => {
      if (authenticated) {
        console.log('User is authenticated')
      } else {
        console.log('User is not authenticated')
      }
      return authenticated
    })
    .catch((error) => {
      console.error('Failed to initialize Keycloak:', error)
      return false
    })
}

export const login = () => keycloak.login()

export const logout = () => keycloak.logout()

export const getToken = () => keycloak.token

export const getUserInfo = () => keycloak.tokenParsed

export const isAuthenticated = () => keycloak.authenticated

export const hasRole = (role) => keycloak.hasRealmRole(role)

export const updateToken = async (minValidity = 70) => {
  return keycloak.updateToken(minValidity)
}

const authService = {
  initAuth,
  login,
  logout,
  getToken,
  getUserInfo,
  isAuthenticated,
  hasRole,
  updateToken
}
export default authService
