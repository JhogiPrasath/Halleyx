import axios from 'axios';

const API_BASE = 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
});

// ===== Orders =====
export const ordersApi = {
  getAll: (search = '') =>
    api.get(`/orders${search ? `?search=${encodeURIComponent(search)}` : ''}`),
  getById: (id) => api.get(`/orders/${id}`),
  create: (data) => api.post('/orders', data),
  update: (id, data) => api.put(`/orders/${id}`, data),
  delete: (id) => api.delete(`/orders/${id}`),
  getStats: (showDataFor = 'All time') =>
    api.get(`/orders/stats?show_data_for=${encodeURIComponent(showDataFor)}`),
  getWidgetData: (params) =>
    api.get('/orders/widget-data', { params }),
};

// ===== Dashboards =====
export const dashboardApi = {
  get: () => api.get('/dashboards'),
  save: (config) => api.post('/dashboards', config),
};

export default api;
