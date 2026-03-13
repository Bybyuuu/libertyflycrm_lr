export const API_BASE_URL = '';

export const API_ENDPOINTS = {
  auth: {
    register: '/api/auth/register',
    login: '/api/auth/login',
  },
  dogs: {
    list: '/api/dogs',
    create: '/api/dogs',
    update: (id) => `/api/dogs/${id}`,
    remove: (id) => `/api/dogs/${id}`,
  },
  classes: {
    list: '/api/classes',
    create: '/api/classes',
    update: (id) => `/api/classes/${id}`,
    remove: (id) => `/api/classes/${id}`,
  },
  orders: {
    create: '/api/orders',
    cancel: (id) => `/api/orders/${id}`,
  },
  admin: {
    users: '/api/users',
    setUserRole: (id) => `/api/users/${id}/role`,
  },
  payment: {
    types: '/api/payment-types',
    statuses: '/api/payment-statuses',
  },
};
