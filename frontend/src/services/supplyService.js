import api from './api';

export const supplyService = {
  list: async (q = '') => (await api.get('/supplies', { params: q ? { q } : {} })).data.data,
  get: async (id) => (await api.get(`/supplies/${id}`)).data.data,
  create: async (payload) => (await api.post('/supplies', payload)).data.data,
  update: async (id, payload) => (await api.put(`/supplies/${id}`, payload)).data.data,
  remove: async (id) => (await api.delete(`/supplies/${id}`)).data,
  movement: async (id, payload) => (await api.post(`/supplies/${id}/movements`, payload)).data.data
};
