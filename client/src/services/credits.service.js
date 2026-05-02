import api from './api';
export const getBalance = () => api.get('/credits/balance');
export const getHistory = (params) => api.get('/credits/history', { params });
export const claimDailyBonus = () => api.post('/credits/daily-bonus');
