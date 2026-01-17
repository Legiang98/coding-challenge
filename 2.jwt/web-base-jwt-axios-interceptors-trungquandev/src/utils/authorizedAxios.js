import axios from "axios";
import { toast } from 'react-toastify'
import { StatusCodes } from 'http-status-codes'
import { API_ROOT  } from "./constants";
const authorizedAxiosInstance = axios.create()
authorizedAxiosInstance.defaults.timeout = 1000 * 60 * 10
authorizedAxiosInstance.defaults.withCredentials = true

authorizedAxiosInstance.interceptors.request.use(
  function (config) {
    const accessToken = localStorage.getItem('accessToken')
    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`
    }
    return config;
  }, 
  function (error) {
    return Promise.reject(error);
  }
);

authorizedAxiosInstance.interceptors.response.use(
  function onFulfilled(response) {
    return response;
  }, 
  async function onRejected(error) {
    const originalRequest = error.config;
    
    if (error.response?.status === StatusCodes.UNAUTHORIZED && 
        error.response?.data?.message === 'Token has expired!' &&
        !originalRequest._retry) {
      
      originalRequest._retry = true;
      
      try {
        const response = await axios.put(
          `${API_ROOT}/v1/users/refresh_token`,
          {},
          { withCredentials: true }
        );
        console.log(response)
        
        const newAccessToken = response.data.accessToken;
        console.log("Old access token", localStorage.getItem('accessToken'))
        localStorage.setItem('accessToken', newAccessToken);
        console.log("new access token", newAccessToken)
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
        
        return authorizedAxiosInstance(originalRequest);
        
      } catch (refreshError) {
        localStorage.clear();
        window.location.href = '/login';
        toast.error('Session expired. Please login again.');
        return Promise.reject(refreshError);
      }
    }
    
    toast.error(error.response?.data?.message || 'Something went wrong!');
    return Promise.reject(error);
  }
);

export default authorizedAxiosInstance