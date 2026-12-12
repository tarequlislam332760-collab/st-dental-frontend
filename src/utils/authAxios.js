// src/utils/authAxios.js  — main.jsx এর একদম উপরে একবার import করুন: import './utils/authAxios';
import axios from 'axios';

const API_HOSTS = ['https://st-dental-backend.vercel.app', 'http://localhost:5000'];
const isApiUrl = (url = '') => API_HOSTS.some((h) => url.startsWith(h));

// প্রতিটা API রিকোয়েস্টে admin token স্বয়ংক্রিয়ভাবে যুক্ত হবে
axios.interceptors.request.use((config) => {
  const token = localStorage.getItem('adminToken');
  if (token && isApiUrl(config.url)) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// token মেয়াদোত্তীর্ণ/ভুল হলে লগইন পেজে পাঠিয়ে দেওয়া (শুধু admin এলাকায়)
axios.interceptors.response.use(
  (res) => res,
  (err) => {
    const status = err.response?.status;
    const url = err.config?.url || '';
    const onAdmin = window.location.pathname.startsWith('/st-admin-secure');
    const onLogin = window.location.pathname.endsWith('/login');

    if (status === 401 && isApiUrl(url) && !url.includes('/api/auth/login') && onAdmin && !onLogin) {
      localStorage.removeItem('adminToken');
      localStorage.removeItem('adminName');
      window.location.replace('/st-admin-secure/login');
    }
    return Promise.reject(err);
  }
);