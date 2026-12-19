import axios from 'axios'
export const api = axios.create({ baseURL: '/api/v1', timeout: 10000 })
api.interceptors.request.use(config => {
  const user = JSON.parse(localStorage.getItem('kindkart-user') || 'null')
  if (user?.token) config.headers.Authorization = `Bearer ${user.token}`
  return config
})
api.interceptors.response.use(r => r, error => Promise.reject(error))
export const getDonations = async () => {
  try { return (await api.get('/donations')).data } catch { return (await import('./data')).donations }
}
