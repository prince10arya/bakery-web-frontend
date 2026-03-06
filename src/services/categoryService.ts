import api from './api';
import type { Category } from '@/types';

export const categoryService = {
  getAll: async () => {
    const res = await api.get<Category[]>('/categories');
    return res.data;
  },

  getById: async (id: string) => {
    const res = await api.get<Category>(`/categories/${id}`);
    return res.data;
  },

  create: async (data: { name: string; description?: string; imageUrl?: string }) => {
    const res = await api.post<Category>('/categories', data);
    return res.data;
  },

  update: async (id: string, data: Partial<Category>) => {
    const res = await api.put<Category>(`/categories/${id}`, data);
    return res.data;
  },

  delete: async (id: string) => {
    const res = await api.delete(`/categories/${id}`);
    return res.data;
  },
};
