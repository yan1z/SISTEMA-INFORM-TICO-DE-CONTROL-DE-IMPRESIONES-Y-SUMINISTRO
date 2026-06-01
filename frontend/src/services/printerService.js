import api from './api';

export const printerService = {
  list: async () => (await api.get('/printers')).data.data,
  get: async (id) => (await api.get(`/printers/${id}`)).data.data,
  create: async (payload) => (await api.post('/printers', payload)).data.data,
  update: async (id, payload) => (await api.put(`/printers/${id}`, payload)).data.data,
  remove: async (id) => (await api.delete(`/printers/${id}`)).data
};
