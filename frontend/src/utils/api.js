import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000,
});

// Request interceptor
api.interceptors.request.use(
  (config) => config,
  (error) => Promise.reject(error)
);

// Response interceptor
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message = error.response?.data?.message || error.message || 'Network error';
    return Promise.reject(new Error(message));
  }
);

// Activity APIs
export const activityAPI = {
  create: (data) => api.post('/api/activity', data),
  getHistory: () => api.get('/api/activity/history'),
  getWeekly: () => api.get('/api/activity/weekly'),
};

// AI APIs
export const aiAPI = {
  getSuggestions: (data) => api.post('/api/ai/suggestions', data),
};

export default api;
