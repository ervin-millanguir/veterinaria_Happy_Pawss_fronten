import axios from 'axios'
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api/v1',
  timeout: 12000,
  headers: { 'Content-Type': 'application/json' },
})
api.interceptors.request.use(config => {
  const token = localStorage.getItem('happyPawsToken')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})
api.interceptors.response.use(r => r, error => {
  const ruta = error.config?.url || ''
  const tokenActual = localStorage.getItem('happyPawsToken')
  const enviado = error.config?.headers?.Authorization
  if (error.response?.status === 401 && tokenActual && enviado === `Bearer ${tokenActual}` && !ruta.includes('/auth/login') && !ruta.includes('/auth/registro')) {
    localStorage.removeItem('happyPawsToken')
    localStorage.removeItem('sesionActual')
    window.dispatchEvent(new Event('happy-paws-sesion-vencida'))
  }
  return Promise.reject(error)
})
export default api
