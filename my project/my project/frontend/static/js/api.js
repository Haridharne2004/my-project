/* API Client - All backend calls */
const API_BASE = '';

const api = {
  _token: () => localStorage.getItem('token') || '',

  _headers(extra = {}) {
    return {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${this._token()}`,
      ...extra
    };
  },

  async _fetch(url, opts = {}) {
    try {
      const res = await fetch(API_BASE + url, {
        ...opts,
        headers: { ...this._headers(), ...(opts.headers || {}) }
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
      return data;
    } catch (e) {
      throw e;
    }
  },

  /* ─── AUTH ─── */
  registerFace: (payload) => api._fetch('/api/auth/register-face', { method: 'POST', body: JSON.stringify(payload) }),
  loginFace: (payload) => api._fetch('/api/auth/login-face', { method: 'POST', body: JSON.stringify(payload) }),
  getMe: () => api._fetch('/api/auth/me'),

  /* ─── USERS ─── */
  getUsers: (role) => api._fetch(`/api/users${role ? `?role=${role}` : ''}`),
  getUser: (id) => api._fetch(`/api/users/${id}`),
  updateUser: (id, data) => api._fetch(`/api/users/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  getMentees: () => api._fetch('/api/users/mentees'),
  getDigitalTwin: (id) => api._fetch(`/api/users/${id}/digital-twin`),
  getRisk: (id) => api._fetch(`/api/users/${id}/risk`),
  getSkillDNA: (id) => api._fetch(`/api/users/${id}/skill-dna`),
  submitFeedback: (data) => api._fetch('/api/feedback', { method: 'POST', body: JSON.stringify(data) }),
  getFeedback: (id) => api._fetch(`/api/feedback/${id}`),
  getLeaderboard: () => api._fetch('/api/leaderboard'),

  /* ─── TASKS ─── */
  getTasks: (userId) => api._fetch(`/api/tasks${userId ? `?user_id=${userId}` : ''}`),
  completeTask: (id) => api._fetch(`/api/tasks/${id}/complete`, { method: 'POST' }),
  updateTaskStatus: (id, status) => api._fetch(`/api/tasks/${id}/status`, { method: 'PUT', body: JSON.stringify({ status }) }),
  getTaskStats: (userId) => api._fetch(`/api/tasks/stats${userId ? `?user_id=${userId}` : ''}`),
  getMilestones: (userId) => api._fetch(`/api/milestones${userId ? `?user_id=${userId}` : ''}`),

  /* ─── ASSESSMENTS ─── */
  getAssessments: () => api._fetch('/api/assessments'),
  getAssessment: (id) => api._fetch(`/api/assessments/${id}`),
  submitAssessment: (id, data) => api._fetch(`/api/assessments/${id}/submit`, { method: 'POST', body: JSON.stringify(data) }),
  runCode: (code, language) => api._fetch('/api/assessments/run-code', { method: 'POST', body: JSON.stringify({ code, language }) }),
  generateMCQ: (data) => api._fetch('/api/assessments/generate-mcq', { method: 'POST', body: JSON.stringify(data) }),
  getSubmissions: (userId) => api._fetch(`/api/assessments/submissions${userId ? `?user_id=${userId}` : ''}`),

  /* ─── VIDEOS ─── */
  getVideos: (userId) => api._fetch(`/api/videos${userId ? `?user_id=${userId}` : ''}`),
  uploadVideo: (formData) => {
    return fetch(API_BASE + '/api/videos/upload', {
      method: 'POST',
      headers: { Authorization: `Bearer ${api._token()}` },
      body: formData
    }).then(r => r.json());
  },
  compareTimeCapsule: (userId) => api._fetch(`/api/videos/time-capsule/compare${userId ? `?user_id=${userId}` : ''}`),

  /* ─── TICKETS ─── */
  getTickets: () => api._fetch('/api/tickets'),
  createTicket: (data) => api._fetch('/api/tickets', { method: 'POST', body: JSON.stringify(data) }),
  respondTicket: (id, data) => api._fetch(`/api/tickets/${id}/respond`, { method: 'POST', body: JSON.stringify(data) }),

  /* ─── AI / SENTIMENT / BLOGS ─── */
  logSentiment: (data) => api._fetch('/api/ai/sentiment', { method: 'POST', body: JSON.stringify(data) }),
  getSentimentHistory: (userId) => api._fetch(`/api/ai/sentiment/history${userId ? `?user_id=${userId}` : ''}`),
  generateLearningPath: (data) => api._fetch('/api/ai/learning-path', { method: 'POST', body: JSON.stringify(data) }),
  getLearningPath: (userId) => api._fetch(`/api/ai/learning-path${userId ? `?user_id=${userId}` : ''}`),
  getActivityAlerts: () => api._fetch('/api/ai/activity-alerts'),
  getAdminInsights: () => api._fetch('/api/ai/admin-insights'),
  getBlogs: () => api._fetch('/api/blogs'),
  getBlog: (id) => api._fetch(`/api/blogs/${id}`),
  generateBlog: (data) => api._fetch('/api/ai/blogs/generate', { method: 'POST', body: JSON.stringify(data) }),
  submitWebinar: (data) => api._fetch('/api/ai/webinar-check', { method: 'POST', body: JSON.stringify(data) }),
  getWebinars: () => api._fetch('/api/webinars'),
  approveWebinar: (id, data) => api._fetch(`/api/webinars/${id}/approve`, { method: 'POST', body: JSON.stringify(data) }),
  getProjects: () => api._fetch('/api/projects'),
  createProject: (data) => api._fetch('/api/projects', { method: 'POST', body: JSON.stringify(data) }),
};
