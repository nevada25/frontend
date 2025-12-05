import axios from 'axios'

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080/api',
  timeout: 8000
})

export const getStatus = () => apiClient.get('/status')

export default apiClient
