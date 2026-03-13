import { api } from './api';

export type ClassItem = {
  id_class: number;
  name_class: string;
  id_teacher: number;
  type_lesson: string;
  class_date: string;
  is_open: number;
  max_dogs: number;
  booked_dogs: number;
};

export const classesService = {
  async getClasses(): Promise<ClassItem[]> {
    const response = await api.get('/api/classes');

    if (!response?.ok) {
      throw new Error(response?.error || 'Ошибка загрузки занятий');
    }

    return Array.isArray(response?.data?.items) ? response.data.items : [];
  },

  async createClass(data: {
    name_class: string;
    type_lesson: string;
    class_date: string;
    max_dogs: number;
    booked_dogs: number;
    id_teacher: number;
    is_open: number;
  }) {
    const response = await api.post('/api/classes', data);

    if (!response?.ok) {
      throw new Error(response?.error || 'Ошибка создания занятия');
    }

    return response;
  },

  async updateClass(
    id_class: number,
    data: {
      name_class: string;
      type_lesson: string;
      class_date: string;
      max_dogs: number;
      booked_dogs: number;
      id_teacher: number;
    }
  ) {
    const response = await api.put(`/api/classes/${id_class}`, data);

    if (!response?.ok) {
      throw new Error(response?.error || 'Ошибка обновления занятия');
    }

    return response;
  },

  async deleteClass(id_class: number) {
    const response = await api.delete(`/api/classes/${id_class}`);

    if (!response?.ok) {
      throw new Error(response?.error || 'Ошибка удаления занятия');
    }

    return response;
  },
};