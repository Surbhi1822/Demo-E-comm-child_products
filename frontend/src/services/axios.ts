import axios from 'axios';

const getBaseURL = () => {
  const envURL = import.meta.env.VITE_API_BASE;
  if (envURL) {
    return envURL.endsWith('/api') ? envURL : `${envURL}/api`;
  }
  return 'http://localhost:5000/api';
};

const api = axios.create({
  baseURL: getBaseURL(),
  withCredentials: true,
});

console.log('API Base URL:', getBaseURL());

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('bb_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export default api;
