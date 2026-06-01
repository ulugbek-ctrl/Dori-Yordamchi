import axios from 'axios';

const api = axios.create({ baseURL: '/api' });

api.interceptors.request.use(config => {
  const token = localStorage.getItem('doribot_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
};

export const aiAPI = {
  chat: (message, history) => api.post('/ai/chat', { message, history }),
  analyzeMedicine: (medicineName) => api.post('/ai/analyze-medicine', { medicineName }),
};

export const medicineAPI = {
  search: (query) => api.get(`/medicine?search=${query}`),
  getById: (id) => api.get(`/medicine/${id}`),
};

export const reminderAPI = {
  getAll: (userId) => api.get(`/reminder/${userId}`),
  create: (data) => api.post('/reminder', data),
  update: (id, data) => api.put(`/reminder/${id}`, data),
  delete: (id) => api.delete(`/reminder/${id}`),
};

export const scanAPI = {
  scanImage: (formData) => api.post('/scan/image', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  scanText: (text) => api.post('/scan/text', { text }),
};

export default api;
