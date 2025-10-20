import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// Get auth token
const getAuthToken = () => localStorage.getItem('admin_token');

// Create axios instance with auth
const apiClient = axios.create({
  baseURL: API,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
apiClient.interceptors.request.use((config) => {
  const token = getAuthToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// AI Tools API
export const toolsAPI = {
  getAll: async (params = {}) => {
    const response = await apiClient.get('/tools', { params });
    return response.data;
  },
  
  getById: async (id) => {
    const response = await apiClient.get(`/tools/${id}`);
    return response.data;
  },
  
  create: async (data) => {
    const response = await apiClient.post('/tools', data);
    return response.data;
  },
  
  update: async (id, data) => {
    const response = await apiClient.put(`/tools/${id}`, data);
    return response.data;
  },
  
  delete: async (id) => {
    const response = await apiClient.delete(`/tools/${id}`);
    return response.data;
  },
  
  getCategories: async () => {
    const response = await apiClient.get('/tools/categories/list');
    return response.data;
  }
};

// Tutorials API
export const tutorialsAPI = {
  getAll: async (params = {}) => {
    const response = await apiClient.get('/tutorials', { params });
    return response.data;
  },
  
  getById: async (id) => {
    const response = await apiClient.get(`/tutorials/${id}`);
    return response.data;
  },
  
  create: async (data) => {
    const response = await apiClient.post('/tutorials', data);
    return response.data;
  },
  
  update: async (id, data) => {
    const response = await apiClient.put(`/tutorials/${id}`, data);
    return response.data;
  },
  
  delete: async (id) => {
    const response = await apiClient.delete(`/tutorials/${id}`);
    return response.data;
  }
};

// Auth API
export const authAPI = {
  login: async (email, password) => {
    const formData = new FormData();
    formData.append('username', email);
    formData.append('password', password);
    
    const response = await apiClient.post('/auth/login', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },
  
  register: async (data) => {
    const response = await apiClient.post('/auth/register', data);
    return response.data;
  },
  
  getCurrentUser: async () => {
    const response = await apiClient.get('/auth/me');
    return response.data;
  }
};

export default apiClient;
