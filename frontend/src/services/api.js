// src/services/api.js
import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Helper to resolve avatar URLs cleanly across local uploads and external URLs
export const resolveAssetUrl = (url) => {
  if (!url) return null;
  if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('data:')) {
    return url;
  }
  const backendOrigin = API_URL.replace(/\/api\/?$/, '');
  return `${backendOrigin}${url.startsWith('/') ? '' : '/'}${url}`;
};

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  timeout: 10000,
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const requestUrl = error.config?.url || '';
    const isAuthAttempt =
      requestUrl.includes('/auth/login') ||
      requestUrl.includes('/auth/register') ||
      requestUrl.includes('/auth/google') ||
      requestUrl.includes('/auth/forgot-password') ||
      requestUrl.includes('/auth/reset-password');

    if (status === 401 && !isAuthAttempt) {
      localStorage.removeItem('token');
      localStorage.removeItem('userId');
      const path = window.location.pathname;
      const publicPaths = ['/', '/login', '/register', '/about', '/forgot-password', '/teams', '/users'];
      const isPublicPage = publicPaths.some((p) => path === p) || path.startsWith('/reset-password') || path.startsWith('/teams/') || path.startsWith('/profile/');
      if (!isPublicPage) {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

// Public stats API
export const statsAPI = {
  getStats: () => api.get('/stats')
};

// Authentication API
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
  googleLogin: (credential) => api.post('/auth/google', { credential }),
  forgotPassword: (email) => api.post('/auth/forgot-password', { email }),
  resetPassword: (token, password) => api.post(`/auth/reset-password/${token}`, { password }),
  getProfile: () => api.get('/auth/me'),
  updateProfile: (data, config) => api.put('/auth/profile', data, config),
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userId');
    window.location.href = '/login';
  }
};

// Teams API
export const teamsAPI = {
  getTeams: (params) => api.get('/teams', { params }),
  createTeam: (teamData) => api.post('/teams', teamData),
  getTeam: (id) => api.get(`/teams/${id}`),
  updateTeam: (id, data) => api.put(`/teams/${id}`, data),
  deleteTeam: (id) => api.delete(`/teams/${id}`),
  applyToTeam: (id, message) => api.post(`/teams/${id}/apply`, { message }),
  removeMember: (teamId, memberId) => api.put(`/teams/${teamId}/members/${memberId}`),
  handleApplication: (teamId, appId, status, role) =>
    api.put(`/teams/${teamId}/applications/${appId}`, { status, role }),
  getMyTeams: () => api.get('/teams/my-teams'),
  leaveTeam: (id) => api.delete(`/teams/${id}/leave`),
  inviteToTeam: (id, email) => api.post(`/teams/${id}/invite`, { email })
};

// Messages API
export const messagesAPI = {
  getMessages: (teamId, params) => api.get(`/messages/${teamId}`, { params }),
  sendMessage: (teamId, message) => api.post(`/messages/${teamId}`, message),
  editMessage: (messageId, content) => api.put(`/messages/${messageId}`, { content }),
  deleteMessage: (messageId) => api.delete(`/messages/${messageId}`)
};

// Notifications API
export const notificationsAPI = {
  getNotifications: (params) => api.get('/notifications', { params }),
  getUnreadCount: () => api.get('/notifications/unread-count'),
  markAsRead: (id) => api.put(`/notifications/${id}/read`),
  markAllAsRead: () => api.put('/notifications/read-all'),
  deleteNotification: (id) => api.delete(`/notifications/${id}`)
};

// Reviews API
export const reviewsAPI = {
  submitReview: (reviewData) => api.post('/reviews', reviewData),
  getReviewsForUser: (userId, params) => api.get(`/reviews/user/${userId}`, { params }),
  getMySubmittedReviews: (params) => api.get('/reviews/my', { params }),
};

// Users API
export const usersAPI = {
  getUser: (id) => api.get(`/auth/${id}`),
  searchUsers: (params) => api.get('/auth', { params }),
  rateUser: (id, rating, review) => api.post(`/users/${id}/rate`, { rating, review })
};

export default api;
