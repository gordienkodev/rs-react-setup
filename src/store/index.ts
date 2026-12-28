import { create } from 'zustand';
import type { StoreState } from '.././types';
import { createProductsSlice } from './slices/productsSlice';
import { createCartSlice } from './slices/cartSlice';

export const useStore = create<StoreState>()((...args) => ({
  ...createProductsSlice(...args),
  ...createCartSlice(...args),
}));
