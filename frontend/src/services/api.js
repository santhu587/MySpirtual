import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || ''
const API_BASE = API_BASE_URL ? `${API_BASE_URL}/api` : '/api'

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
})

export { API_BASE_URL }

// Add JWT to requests when available (for when you integrate auth)
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// 401: clear token so user can log in again
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('accessToken')
      localStorage.removeItem('refreshToken')
    }
    return Promise.reject(err)
  }
)

export const authApi = {
  register: (data) => api.post('/auth/register/', data),
  login: (data) => api.post('/auth/login/', data),
  me: () => api.get('/auth/me/'),
  refreshToken: (refresh) => api.post('/auth/token/refresh/', { refresh }),
}

export const poojasApi = {
  list: (params) => api.get('/poojas/', { params }),
  get: (id) => api.get(`/poojas/${id}/`),
}

export const panditsApi = {
  list: (params) => api.get('/pandits/', { params }),
  get: (id) => api.get(`/pandits/${id}/`),
  create: (data) => api.post('/pandits/', data),
}

export const bookingsApi = {
  list: () => api.get('/bookings/'),
  get: (id) => api.get(`/bookings/${id}/`),
  create: (data) => api.post('/bookings/', data),
}

export const paymentsApi = {
  createOrder: (bookingId) => api.post('/payments/create-order/', { booking_id: bookingId }),
  verify: (data) => api.post('/payments/verify/', data),
}

export default api
