import axios from 'axios'

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000',
  withCredentials: true, // Crucial for sending cookies to the backend
  headers: {
    'Content-Type': 'application/json'
  }
})

// Request interceptor - No longer need to manually attach Bearer tokens if using cookies
apiClient.interceptors.request.use(
  (config) => config,
  (error) => Promise.reject(error)
)

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      const { status } = error.response
      // Optional: Auto-logout on 401 if you want
      // if (status === 401) { ... }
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

// These paths map to your backend routes
export const getUserData = () => handleApiCall(() => apiClient.get('/user'))
export const getAdminData = () => handleApiCall(() => apiClient.get('/admin'))

export default apiClient
