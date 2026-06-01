import api from './api';

export const reportService = {
  monthly: async (params) => (await api.get('/reports/monthly', { params })).data.data,
  tonerPerformance: async () => (await api.get('/reports/toner-performance')).data.data,
  projections: async () => (await api.get('/reports/projections')).data.data
};
