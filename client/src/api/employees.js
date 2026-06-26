import api from './axios.js';

export const fetchEmployees = (params) =>
  api.get('/employees', { params }).then((r) => r.data);

export const fetchEmployee = (id) =>
  api.get(`/employees/${id}`).then((r) => r.data);

export const createEmployee = (payload) =>
  api.post('/employees', payload).then((r) => r.data);

export const updateEmployee = (id, payload) =>
  api.put(`/employees/${id}`, payload).then((r) => r.data);

export const deleteEmployee = (id) =>
  api.delete(`/employees/${id}`).then((r) => r.data);

export const fetchAnalytics = () =>
  api.get('/employees/stats/analytics').then((r) => r.data);
