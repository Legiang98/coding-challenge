import { useState, useEffect } from 'react'
import { initAuth, getUserInfo, isAuthenticated } from '~/services/authService'

export function useAuth() {
  const [initialized, setInitialized] = useState(false)
  const [authenticated, setAuthenticated] = useState(false)
  const [userInfo, setUserInfo] = useState(null)

  useEffect(() => {
    const init = async () => {
      try {
        const isAuth = await initAuth() 
        setAuthenticated(isAuth)
        
        if (isAuth) {
           setUserInfo(getUserInfo())
        }
      } catch (error) {
        console.error('Failed to initialize Auth:', error)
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
