import { api } from './api';

export const authService = {
  async login(login: string, password: string) {
    const response = await api.post('/api/auth/login', { login, password });
    return response?.data ?? response;
  },

  async register(user_name: string, login: string, password: string) {
    const response = await api.post('/api/auth/register', {
      user_name,
      login,
      password,
    });

    return response?.data ?? response;
  },

  async logout() {
    return api.post('/api/auth/logout');
  },
};