import api from './api';
export const createLog = (data) => api.post('/logs', data, { headers: { 'Content-Type': 'multipart/form-data' } });
export const getAllLogs = (params) => api.get('/logs', { params });
export const getMyLogs = (params) => api.get('/logs/my', { params });
export const accessLog = (id) => api.post(`/logs/${id}/access`);
export const rateLog = (id, rating) => api.post(`/logs/${id}/rate`, { rating });
export const updateLog = (id, data) => api.put(`/logs/${id}`, data);
export const deleteLog = (id) => api.delete(`/logs/${id}`);
export const getTrendingLogs = () => api.get('/logs', { params: { sort: '-views', limit: 3 } });
