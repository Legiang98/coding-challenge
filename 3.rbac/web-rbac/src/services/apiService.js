import axios from 'axios'
import { getToken, updateToken } from './authService'

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

apiClient.interceptors.request.use(
  async (config) => {
    await updateToken(70)
    const token = getToken()

    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }

    return config
  },
  (error) => Promise.reject(error)
)

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      const { status } = error.response
      const errorMessages = {
        401: 'Unauthorized - Invalid or expired token',
        403: 'Forbidden - Insufficient permissions',
        404: 'Not Found',
        500: 'Internal Server Error'
      }
      console.error(errorMessages[status] || `Error: ${status}`)
    }
    return Promise.reject(error)
  }
)

const handleApiCall = async (apiCall) => {
  try {
    const response = await apiCall()
    return {
      success: true,
      data: response.data,
      status: response.status
    }
  } catch (error) {
    return {
      success: false,
      error: error.response?.data?.message || error.message,
      status: error.response?.status
    }
  }
}

export const getUserData = () => handleApiCall(() => apiClient.get('/user'))

export const getAdminData = () => handleApiCall(() => apiClient.get('/admin'))

export default apiClient
