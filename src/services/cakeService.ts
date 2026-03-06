import api from './api';
import type { Cake, CakeListResponse } from '@/types';

export const cakeService = {
  getAll: async (params?: Record<string, string | number | boolean>) => {
    const res = await api.get<CakeListResponse>('/cakes', { params });
    return res.data;
  },

  getFeatured: async () => {
    const res = await api.get<Cake[]>('/cakes/featured');
    return res.data;
  },

  getById: async (id: string) => {
    const res = await api.get<Cake>(`/cakes/${id}`);
    return res.data;
  },

  create: async (data: Partial<Cake>) => {
    const res = await api.post<Cake>('/cakes', data);
    return res.data;
  },

  update: async (id: string, data: Partial<Cake>) => {
    const res = await api.put<Cake>(`/cakes/${id}`, data);
    return res.data;
  },

  delete: async (id: string) => {
    const res = await api.delete(`/cakes/${id}`);
    return res.data;
  },
};
