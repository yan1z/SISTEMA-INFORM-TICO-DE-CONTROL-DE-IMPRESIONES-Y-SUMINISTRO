import api from './api';

export const maintenanceService = {
  list: async () => (await api.get('/maintenance')).data.data,
  create: async (payload) => (await api.post('/maintenance', payload)).data.data,
  update: async (id, payload) => (await api.put(`/maintenance/${id}`, payload)).data.data
};
