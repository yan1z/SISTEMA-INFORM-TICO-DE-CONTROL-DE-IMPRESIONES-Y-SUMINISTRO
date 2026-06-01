export const formatNumber = (value) => new Intl.NumberFormat('es-SV').format(Number(value || 0));
export const formatDate = (value) =>
  value ? new Intl.DateTimeFormat('es-SV', { dateStyle: 'medium' }).format(new Date(value)) : '-';

export const normalizeApiError = (error) =>
  error.response?.data?.message || 'No fue posible completar la operación.';
