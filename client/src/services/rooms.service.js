import api from './api';

export const getRooms = () => api.get('/rooms');
export const createRoom = (data) => api.post('/rooms', data);
export const getRoom = (id) => api.get(`/rooms/${id}`);
export const joinRoom = (id) => api.post(`/rooms/${id}/join`);
export const leaveRoom = (id) => api.post(`/rooms/${id}/leave`);
