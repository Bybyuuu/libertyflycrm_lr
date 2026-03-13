import { api } from './api';

export type BookingItem = {
  id_order: number;
  id_user: number;
  id_dog: number;
  id_class: number;
  id_payment_type: number;
  id_payment_status: number;
  sum_order: number;
  order_date: string;
  name_class: string;
  class_date: string;
  type_lesson: string;
};

export const bookingService = {
  async getBookings(id_user?: number): Promise<BookingItem[]> {
    const query = id_user ? `?id_user=${id_user}` : '';
    const response = await api.get(`/api/orders${query}`);

    if (!response?.ok) {
      throw new Error(response?.error || 'Ошибка загрузки записей');
    }

    return Array.isArray(response?.data?.items) ? response.data.items : [];
  },

  async createBooking(data: {
    id_user: number;
    id_dog: number;
    id_class: number;
    id_payment_type: number;
  }) {
    const response = await api.post('/api/orders', data);

    if (!response?.ok) {
      throw new Error(response?.error || 'Ошибка записи');
    }

    return response;
  },

  async cancelBooking(id: number) {
    const response = await api.delete(`/api/orders/${id}`);

    if (!response?.ok) {
      throw new Error(response?.error || 'Ошибка отмены записи');
    }

    return response;
  },
};