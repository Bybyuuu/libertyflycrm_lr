import { api } from './api';
import { getCurrentUser } from './auth';

export type RecentBooking = {
  id_order: number;
  name_class: string;
  type_lesson: string;
  class_date: string;
};

export type StatsResponse = {
  totalBookings: number;
  upcomingBookings: number;
  pastBookings: number;
  openClasses: number;
  recentBookings: RecentBooking[];
};

export type AdminPopularClass = {
  id_class: number;
  name_class: string;
  type_lesson: string;
  class_date: string;
  bookings_count: number;
};

export type AdminStatsResponse = {
  totalBookings: number;
  totalUsers: number;
  totalClasses: number;
  popularClasses: AdminPopularClass[];
};

export const statsService = {
  async getMyStats(): Promise<StatsResponse> {
    const user = getCurrentUser();

    if (!user?.id_user) {
      throw new Error('Пользователь не авторизован');
    }

    const response = await api.get(`/api/statistics/${user.id_user}`);

    if (!response?.ok) {
      throw new Error(response?.error || 'Ошибка загрузки статистики');
    }

    return response.data;
  },

  async getAdminStats(): Promise<AdminStatsResponse> {
    const response = await api.get('/api/statistics/admin');

    if (!response?.ok) {
      throw new Error(response?.error || 'Ошибка загрузки статистики администратора');
    }

    return response.data;
  },
};