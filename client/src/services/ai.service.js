import api from './api';
export const chatWithAI = (messages) => api.post('/ai/chat', { messages });
export const generateStudyPlan = (data) => api.post('/ai/study-plan', data);
export const generateQuiz = (data) => api.post('/ai/quiz', data);
export const getDailySummary = () => api.get('/ai/daily-summary');
