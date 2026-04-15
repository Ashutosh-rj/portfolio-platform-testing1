import api from './axiosConfig'

export const contactApi = {
  send:           data          => api.post('/contact/send',data).then(r=>r.data),
  getMessages:    (page=0,size=20) => api.get(`/contact/admin/messages?page=${page}&size=${size}`).then(r=>r.data.data),
  getMessage:     id            => api.get(`/contact/admin/messages/${id}`).then(r=>r.data.data),
  getUnreadCount: ()            => api.get('/contact/admin/messages/unread-count').then(r=>r.data.data.unreadCount),
  getDashboard:   ()            => api.get('/contact/admin/dashboard/summary').then(r=>r.data.data),
  markRead:       id            => api.patch(`/contact/admin/messages/${id}/read`).then(r=>r.data.data),
  reply:          (id,content)  => api.patch(`/contact/admin/messages/${id}/reply`,{content}).then(r=>r.data.data),
  markSpam:       id            => api.patch(`/contact/admin/messages/${id}/spam`).then(r=>r.data.data),
  archive:        id            => api.patch(`/contact/admin/messages/${id}/archive`).then(r=>r.data.data),
  deleteMessage:  id            => api.delete(`/contact/admin/messages/${id}`),
}
