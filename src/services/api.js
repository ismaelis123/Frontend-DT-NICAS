import axios from 'axios';
import { API_BASE_URL, STORAGE_KEYS } from '../utils/constants';

// Crear instancia de axios
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(STORAGE_KEYS.TOKEN);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor para responses
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      // Token expirado o inválido
      localStorage.removeItem(STORAGE_KEYS.TOKEN);
      localStorage.removeItem(STORAGE_KEYS.USER);
      window.location.href = '/login';
    }
    
    const message = error.response?.data?.message || error.message || 'Error de conexión';
    return Promise.reject(new Error(message));
  }
);

// Servicios de Autenticación
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
  getProfile: () => api.get('/auth/profile'),
  verifyToken: () => api.get('/auth/verify'),
};

// Servicios de Usuarios
export const usersAPI = {
  getUserProfile: (userId) => api.get(`/users/${userId}`),
  updateProfile: (userData) => api.put('/users/profile', userData),
  searchUsers: (query) => api.get(`/users/search?query=${encodeURIComponent(query)}`),
};

// Servicios de Posts
export const postsAPI = {
  createPost: (formData) => api.post('/posts', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  getPosts: (page = 1, limit = 10) => api.get(`/posts?page=${page}&limit=${limit}`),
  getUserPosts: (userId, page = 1, limit = 10) => 
    api.get(`/posts/user/${userId}?page=${page}&limit=${limit}`),
  getPost: (postId) => api.get(`/posts/${postId}`),
  likePost: (postId) => api.post(`/posts/${postId}/like`),
  funReaction: (postId) => api.post(`/posts/${postId}/fun`),
  addComment: (postId, text) => api.post(`/posts/${postId}/comment`, { text }),
  deleteComment: (postId, commentId) => api.delete(`/posts/${postId}/comment/${commentId}`),
  deletePost: (postId) => api.delete(`/posts/${postId}`),
};

// Servicios de Administración
export const adminAPI = {
  getAllUsers: (page = 1, limit = 20) => api.get(`/admin/users?page=${page}&limit=${limit}`),
  toggleBlockUser: (userId) => api.put(`/admin/users/${userId}/block`),
  deleteUser: (userId) => api.delete(`/admin/users/${userId}`),
  getAllPosts: (page = 1, limit = 20) => api.get(`/admin/posts?page=${page}&limit=${limit}`),
  deletePostAdmin: (postId) => api.delete(`/admin/posts/${postId}`),
  getStats: () => api.get('/admin/stats'),
};

// Función para verificar conexión
export const checkAPIHealth = () => api.get('/health');

export default api;