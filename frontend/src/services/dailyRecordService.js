import api from './api';

export const dailyRecordService = {
  list: async () => (await api.get('/daily-records')).data.data,
  create: async (payload) => (await api.post('/daily-records', payload)).data.data
};
