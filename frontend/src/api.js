import axios from 'axios';

const api = axios.create({
  baseURL: 'http://127.0.0.1:8000',
});

export const shortenUrl = (original_url) => api.post('/api/shorten/', { original_url });
export const getRecentUrls = () => api.get('/api/recent/');
export const getUrlStats = (shortCode) => api.get(`/api/stats/${shortCode}/`);

export default api;
