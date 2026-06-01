import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const BASE_URL = 'http://localhost:5000/api';

const api = axios.create({ baseURL: BASE_URL });

api.interceptors.request.use(async config => {
  const token = await AsyncStorage.getItem('doribot_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const authAPI = {
  login: (data) => api.post('/auth/login', data),
  register: (data) => api.post('/auth/register', data),
};

export const aiAPI = {
  chat: (message, history) => api.post('/ai/chat', { message, history }),
  analyzeMedicine: (medicineName) => api.post('/ai/analyze-medicine', { medicineName }),
};

export const scanAPI = {
  scanText: (text) => api.post('/scan/text', { text }),
};

export const reminderAPI = {
  getAll: (userId) => api.get(`/reminder/${userId}`),
  create: (data) => api.post('/reminder', data),
  delete: (id) => api.delete(`/reminder/${id}`),
};

export default api;
