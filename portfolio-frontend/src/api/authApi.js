import api from './axiosConfig'

export const authApi = {
  login:   data  => api.post('/auth/login',data).then(r=>r.data.data),
  logout:  token => api.post(`/auth/logout?refreshToken=${token}`),
  refresh: token => api.post(`/auth/refresh?refreshToken=${token}`).then(r=>r.data.data),
}
