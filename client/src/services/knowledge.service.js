import api from './api';

export const getKnowledgeGraph = (subject) => api.get(`/knowledge/graph/${subject}`);
export const getUserKnowledge = () => api.get('/knowledge/user-state');
export const getRecommendation = (subject) => api.get('/knowledge/recommendation', { params: { subject } });
