import api from './api';

export const getReviewQueue = () => api.get('/repetition/queue');
export const submitReview = (id, rating) => api.post(`/repetition/${id}/review`, { rating });
