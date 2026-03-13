import { api } from './api';

export type AdminUser = {
  id_user: number;
  user_name: string;
  login: string;
  id_status: number;
};

export type AdminClassStatsBooking = {
  id_order: number;
  id_user: number;
  is_attended: number;
  user_name: string;
  login: string;
};

export type AdminClassStatsResponse = {
  class: {
    id_class: number;
    name_class: string;
    type_lesson: string;
    class_date: string;
    max_dogs: number;
    booked_dogs: number;
  };
  bookings: AdminClassStatsBooking[];
  totalBookings: number;
  attendedCount: number;
};

export const adminService = {
  async getUsers(): Promise<AdminUser[]> {
    const response = await api.get('/api/admin/users');

    if (!response?.ok) {
      throw new Error(response?.error || 'Ошибка загрузки пользователей');
    }

    const items = Array.isArray(response?.data?.items) ? response.data.items : [];

    return items.map((item: any) => ({
      ...item,
      id_user: Number(item.id_user),
      id_status: Number(item.id_status),
    }));
  },

  async updateRole(id_user: number, id_status: number) {
    const response = await api.post('/api/admin/role', {
      id_user,
      id_status,
    });

    if (!response?.ok) {
      throw new Error(response?.error || 'Ошибка обновления роли');
    }

    return response;
  },

  async getClassStats(id_class: number): Promise<AdminClassStatsResponse> {
    const response = await api.get(`/api/admin/class-stats?id_class=${id_class}`);

    if (!response?.ok) {
      throw new Error(response?.error || 'Ошибка загрузки статистики занятия');
    }

    return response.data;
  },

  async updateAttendance(id_order: number, is_attended: number) {
    const response = await api.post('/api/admin/attendance', {
      id_order,
      is_attended,
    });

    if (!response?.ok) {
      throw new Error(response?.error || 'Ошибка обновления посещения');
    }

    return response;
  },
};