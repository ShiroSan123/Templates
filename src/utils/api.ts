import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000',
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const attachResponseInterceptor = (logout: () => void) => {
  api.interceptors.response.use(
    (res) => res,
    (err) => {
      if ([401, 403].includes(err?.response?.status)) logout();
      return Promise.reject(err);
    },
  );
};