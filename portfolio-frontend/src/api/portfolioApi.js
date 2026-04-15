import api from './axiosConfig'

// export const portfolioApi = {
//   getProjects:         (page=0,size=10) => api.get(`/portfolio/projects?page=${page}&size=${size}&sortBy=displayOrder`).then(r=>r.data.data),
//   getFeaturedProjects: ()               => api.get('/portfolio/projects/featured').then(r=>r.data.data),
//   getProject:          id               => api.get(`/portfolio/projects/${id}`).then(r=>r.data.data),
//   searchProjects:      keyword          => api.get(`/portfolio/projects/search?keyword=${keyword}`).then(r=>r.data.data),
//   createProject:       data             => api.post('/portfolio/projects',data).then(r=>r.data.data),
//   updateProject:       (id,data)        => api.put(`/portfolio/projects/${id}`,data).then(r=>r.data.data),
//   deleteProject:       id               => api.delete(`/portfolio/projects/${id}`),
//   getSkillsGrouped:    ()               => api.get('/portfolio/skills/grouped').then(r=>r.data.data),
//   getExperiences:      ()               => api.get('/portfolio/experiences').then(r=>r.data.data),
//   getAchievements:     ()               => api.get('/portfolio/achievements').then(r=>r.data.data),
//   getFeaturedAchievements: ()           => api.get('/portfolio/achievements/featured').then(r=>r.data.data),
//   getStats:            ()               => api.get('/portfolio/stats').then(r=>r.data.data),
// }


// export const portfolioApi = {
//   getProjects: (page=0,size=10) => api.get(`/portfolio/projects?page=${page}&size=${size}&sort=displayOrder,asc`).then(r=>r.data.data),

//   getFeaturedProjects: () =>
//     api.get('/api/v1/portfolio/projects/featured').then(r=>r.data.data),

//   getProject: id =>
//     api.get(`/api/v1/portfolio/projects/${id}`).then(r=>r.data.data),

//   searchProjects: keyword =>
//     api.get(`/portfolio/projects/search?keyword=${keyword}`).then(r=>r.data.data),

//   createProject: data =>
//     api.post('/api/v1/portfolio/projects',data).then(r=>r.data.data),

//   updateProject: (id,data) =>
//     api.put(`/api/v1/portfolio/projects/${id}`,data).then(r=>r.data.data),

//   deleteProject: id =>
//     api.delete(`/api/v1/portfolio/projects/${id}`),
// }


//15april working
// export const portfolioApi = {
//   getProjects:             (page=0,size=10) => api.get(`/portfolio/projects?page=${page}&size=${size}&sort=displayOrder,asc`).then(r=>r.data.data),
//   getFeaturedProjects:     ()               => api.get('/portfolio/projects/featured').then(r=>r.data.data),
//   getProject:              id               => api.get(`/portfolio/projects/${id}`).then(r=>r.data.data),
//   searchProjects:          keyword          => api.get(`/portfolio/projects/search?keyword=${keyword}`).then(r=>r.data.data),
//   createProject:           data             => api.post('/portfolio/projects', data).then(r=>r.data.data),
//   updateProject:           (id,data)        => api.put(`/portfolio/projects/${id}`, data).then(r=>r.data.data),
//   deleteProject:           id               => api.delete(`/portfolio/projects/${id}`),
//   getSkillsGrouped:        ()               => api.get('/portfolio/skills/grouped').then(r=>r.data.data),
//   getExperiences:          ()               => api.get('/portfolio/experiences').then(r=>r.data.data),
//   getAchievements:         ()               => api.get('/portfolio/achievements').then(r=>r.data.data),
//   getFeaturedAchievements: ()               => api.get('/portfolio/achievements/featured').then(r=>r.data.data),
//   getStats:                ()               => api.get('/portfolio/stats').then(r=>r.data.data),
// }


 
export const portfolioApi = {
  // ── Projects ──────────────────────────────────────────────────────────────
  getProjects:         (page=0,size=10) => api.get(`/portfolio/projects?page=${page}&size=${size}&sortBy=displayOrder`).then(r=>r.data.data),
  getFeaturedProjects: ()               => api.get('/portfolio/projects/featured').then(r=>r.data.data),
  getProject:          id               => api.get(`/portfolio/projects/${id}`).then(r=>r.data.data),
  searchProjects:      keyword          => api.get(`/portfolio/projects/search?keyword=${keyword}`).then(r=>r.data.data),
  createProject:       data             => api.post('/portfolio/projects', data).then(r=>r.data.data),
  updateProject:       (id, data)       => api.put(`/portfolio/projects/${id}`, data).then(r=>r.data.data),
  deleteProject:       id               => api.delete(`/portfolio/projects/${id}`),
 
  // ── Skills ────────────────────────────────────────────────────────────────
  getSkillsGrouped:    ()               => api.get('/portfolio/skills/grouped').then(r=>r.data.data),
  createSkill:         data             => api.post('/portfolio/skills', data).then(r=>r.data.data),
  updateSkill:         (id, data)       => api.put(`/portfolio/skills/${id}`, data).then(r=>r.data.data),
  deleteSkill:         id               => api.delete(`/portfolio/skills/${id}`),
 
  // ── Other ─────────────────────────────────────────────────────────────────
  getExperiences:          ()           => api.get('/portfolio/experiences').then(r=>r.data.data),
  getAchievements:         ()           => api.get('/portfolio/achievements').then(r=>r.data.data),
  getFeaturedAchievements: ()           => api.get('/portfolio/achievements/featured').then(r=>r.data.data),
  getStats:                ()           => api.get('/portfolio/stats').then(r=>r.data.data),
}