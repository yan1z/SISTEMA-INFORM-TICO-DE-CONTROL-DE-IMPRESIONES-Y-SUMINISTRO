import api from './api';

export const authService = {
  login: async (payload) => (await api.post('/auth/login', payload)).data.data,
  logout: async () => (await api.post('/auth/logout')).data,
  profile: async () => (await api.get('/auth/profile')).data.data
};
