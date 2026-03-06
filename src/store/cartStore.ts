'use client';

import { create } from 'zustand';
import type { CartItem, CakeCustomization } from '@/types';
import { cartService } from '@/services/cartService';

interface CartState {
  items: CartItem[];
  total: number;
  itemCount: number;
  isLoading: boolean;
  fetchCart: () => Promise<void>;
  addItem: (cakeId: string, quantity?: number, customization?: CakeCustomization) => Promise<void>;
  updateQuantity: (itemId: string, quantity: number) => Promise<void>;
  removeItem: (itemId: string) => Promise<void>;
  clearCart: () => void;
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  total: 0,
  itemCount: 0,
  isLoading: false,

  fetchCart: async () => {
    set({ isLoading: true });
    try {
      const cart = await cartService.getCart();
      set({ items: cart.items, total: cart.total, itemCount: cart.itemCount, isLoading: false });
    } catch {
      set({ isLoading: false });
    }
  },

  addItem: async (cakeId, quantity = 1, customization) => {
    try {
      await cartService.addItem({ cakeId, quantity, customization });
      await get().fetchCart();
    } catch (error) {
      throw error;
    }
  },

  updateQuantity: async (itemId, quantity) => {
    // Optimistic update
    const prevItems = get().items;
    set({
      items: prevItems.map((item) =>
        item.id === itemId ? { ...item, quantity } : item
      ),
    });

    try {
      await cartService.updateItem(itemId, { quantity });
      await get().fetchCart();
    } catch {
      set({ items: prevItems });
    }
  },

  removeItem: async (itemId) => {
    const prevItems = get().items;
    set({
      items: prevItems.filter((item) => item.id !== itemId),
      itemCount: get().itemCount - 1,
    });

    try {
      await cartService.removeItem(itemId);
      await get().fetchCart();
    } catch {
      set({ items: prevItems, itemCount: prevItems.length });
    }
  },

  clearCart: () => {
    set({ items: [], total: 0, itemCount: 0 });
  },
}));
