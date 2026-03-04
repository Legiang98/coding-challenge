import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

// Configure axios for credentials (cookies)
axios.defaults.withCredentials = true

export const login = async (username, password) => {
  try {
    const response = await axios.post(`${API_URL}/user/login`, {
      username,
      password
    })
    
    // Save user info for the UI (Role, etc.)
    const user = response.data
    localStorage.setItem('user', JSON.stringify(user))
    return user
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Login failed')
  }
}

export const logout = async () => {
  try {
    await axios.post(`${API_URL}/user/logout`)
    localStorage.removeItem('user')
    window.location.href = '/login'
  } catch (error) {
    console.error('Logout failed:', error)
  }
}

export const getUserInfo = () => {
  const user = localStorage.getItem('user')
  return user ? JSON.parse(user) : null
}

export const isAuthenticated = () => {
  return !!localStorage.getItem('user')
}

export const initAuth = async () => {
  // Since we use cookies, we can try to get the current profile to check if we are still authed
  try {
    const response = await axios.get(`${API_URL}/dashboard`)
    const user = response.data
    localStorage.setItem('user', JSON.stringify(user))
    return true
  } catch (error) {
    localStorage.removeItem('user')
    return false
  }
}

const authService = {
  login,
  logout,
  getUserInfo,
  isAuthenticated,
  initAuth
}

export default authService
