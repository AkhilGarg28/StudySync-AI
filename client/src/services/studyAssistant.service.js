import api from './api';

export const generateStudyMaterial = async (data) => {
  return await api.post('/ai/study-assistant', data);
};

export const generateStudyRoadmap = async (data) => {
  return await api.post('/ai/study-planner', data);
};
