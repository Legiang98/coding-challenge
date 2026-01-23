import { useState, useEffect } from 'react'
import { initKeycloak, isAuthenticated, getUserInfo } from '~/services/authService'

export function useAuth() {
  const [initialized, setInitialized] = useState(false)
  const [authenticated, setAuthenticated] = useState(false)
  const [userInfo, setUserInfo] = useState(null)

  useEffect(() => {
    const init = async () => {
      try {
        const isAuth = await initKeycloak()
        setAuthenticated(isAuth)
        if (isAuth) {
          setUserInfo(getUserInfo())
        }
      } catch (error) {
        console.error('Failed to initialize Keycloak:', error)
      } finally {
        setInitialized(true)
      }
    }

    init()
  }, [])

  return {
    initialized,
    authenticated: isAuthenticated(),
    userInfo: userInfo || getUserInfo()
  }
}
