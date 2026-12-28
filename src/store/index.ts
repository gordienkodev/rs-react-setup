import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { StoreState } from '.././types';
import { createProductsSlice } from './slices/productsSlice';
import { createCartSlice } from './slices/cartSlice';

export const useStore = create<StoreState>()(
  persist(
    (...args) => ({
      ...createProductsSlice(...args),
      ...createCartSlice(...args),
    }),
    {
      name: 'mini-shop-cart',
      partialize: (state) => ({
        cart: state.cart,
      }),
    },
  ),
);
