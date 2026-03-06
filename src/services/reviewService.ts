import api from './api';
import type { Review } from '@/types';

export const reviewService = {
  create: async (data: { cakeId: string; rating: number; review?: string }) => {
    const res = await api.post<Review>('/reviews', data);
    return res.data;
  },

  getByCakeId: async (cakeId: string) => {
    const res = await api.get<Review[]>(`/reviews/${cakeId}`);
    return res.data;
  },

  delete: async (id: string) => {
    const res = await api.delete(`/reviews/${id}`);
    return res.data;
  },
};
