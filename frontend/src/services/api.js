import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_BACKEND_URL + '/api';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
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
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/';
    }
    return Promise.reject(error.response?.data || error.message);
  }
);

// API Services
export const authAPI = {
  login: async (credentials) => {
    return await api.post('/auth/login', credentials);
  },
  
  register: async (userData) => {
    return await api.post('/auth/register', userData);
  },
  
  verifyToken: async (token) => {
    return await api.get('/auth/verify', {
      headers: { Authorization: `Bearer ${token}` }
    });
  },
  
  refreshToken: async () => {
    return await api.post('/auth/refresh');
  },
};

export const videoAPI = {
  getVideos: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return await api.get(`/videos?${queryString}`);
  },
  
  getVideoById: async (id) => {
    return await api.get(`/videos/${id}`);
  },
  
  searchVideos: async (query) => {
    return await api.get(`/videos/search?q=${encodeURIComponent(query)}`);
  },
  
  uploadVideo: async (formData) => {
    return await api.post('/videos/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },
  
  updateVideo: async (id, data) => {
    return await api.put(`/videos/${id}`, data);
  },
  
  deleteVideo: async (id) => {
    return await api.delete(`/videos/${id}`);
  },
  
  likeVideo: async (id) => {
    return await api.post(`/videos/${id}/like`);
  },
  
  unlikeVideo: async (id) => {
    return await api.delete(`/videos/${id}/like`);
  },
  
  getVideoComments: async (id) => {
    return await api.get(`/videos/${id}/comments`);
  },
  
  addComment: async (videoId, comment) => {
    return await api.post(`/videos/${videoId}/comments`, comment);
  },
  
  updateComment: async (videoId, commentId, comment) => {
    return await api.put(`/videos/${videoId}/comments/${commentId}`, comment);
  },
  
  deleteComment: async (videoId, commentId) => {
    return await api.delete(`/videos/${videoId}/comments/${commentId}`);
  },
};

export const userAPI = {
  getProfile: async () => {
    return await api.get('/user/profile');
  },
  
  updateProfile: async (data) => {
    return await api.put('/user/profile', data);
  },
  
  getSubscriptions: async () => {
    return await api.get('/user/subscriptions');
  },
  
  subscribe: async (channelId) => {
    return await api.post(`/user/subscribe/${channelId}`);
  },
  
  unsubscribe: async (channelId) => {
    return await api.delete(`/user/subscribe/${channelId}`);
  },
  
  getWatchHistory: async () => {
    return await api.get('/user/history');
  },
  
  addToWatchHistory: async (videoId) => {
    return await api.post(`/user/history/${videoId}`);
  },
  
  getLikedVideos: async () => {
    return await api.get('/user/liked-videos');
  },
};

export const channelAPI = {
  getChannel: async (id) => {
    return await api.get(`/channels/${id}`);
  },
  
  getChannelVideos: async (id) => {
    return await api.get(`/channels/${id}/videos`);
  },
  
  createChannel: async (data) => {
    return await api.post('/channels', data);
  },
  
  updateChannel: async (id, data) => {
    return await api.put(`/channels/${id}`, data);
  },
};

export default api;