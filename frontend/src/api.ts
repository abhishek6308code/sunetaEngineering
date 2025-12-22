import axios from 'axios';

export const API = axios.create({
  baseURL: 'https://sunetaengineeringbackend.onrender.com/api',
});

API.interceptors.request.use((req) => {
  const token = localStorage.getItem('admin_token');
  if (token) req.headers.Authorization = `Bearer ${token}`;
  return req;
});
