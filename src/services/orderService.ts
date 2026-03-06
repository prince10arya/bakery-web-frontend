import api from './api';
import type { Order, OrderListResponse, Analytics } from '@/types';

export const orderService = {
  create: async (data: { deliveryAddress: string; deliveryDate?: string; notes?: string }) => {
    const res = await api.post<Order>('/orders', data);
    return res.data;
  },

  getUserOrders: async () => {
    const res = await api.get<Order[]>('/orders');
    return res.data;
  },

  getAll: async (params?: Record<string, string | number>) => {
    const res = await api.get<OrderListResponse>('/orders/all', { params });
    return res.data;
  },

  getById: async (id: string) => {
    const res = await api.get<Order>(`/orders/${id}`);
    return res.data;
  },

  updateStatus: async (id: string, status: string) => {
    const res = await api.put<Order>(`/orders/${id}/status`, { status });
    return res.data;
  },

  getAnalytics: async () => {
    const res = await api.get<Analytics>('/orders/analytics');
    return res.data;
  },
};
