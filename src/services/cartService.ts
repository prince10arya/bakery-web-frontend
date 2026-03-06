import api from './api';
import type { Cart, CartItem, CakeCustomization } from '@/types';

export const cartService = {
  getCart: async () => {
    const res = await api.get<Cart>('/cart');
    return res.data;
  },

  addItem: async (data: { cakeId: string; quantity?: number; customization?: CakeCustomization }) => {
    const res = await api.post<CartItem>('/cart', data);
    return res.data;
  },

  updateItem: async (id: string, data: { quantity: number }) => {
    const res = await api.put<CartItem>(`/cart/${id}`, data);
    return res.data;
  },

  removeItem: async (id: string) => {
    const res = await api.delete(`/cart/${id}`);
    return res.data;
  },
};
