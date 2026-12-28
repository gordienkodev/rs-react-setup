import type { StateCreator } from 'zustand';
import type { StoreState, ProductsSlice } from '../../types';
import products from '../../data/products.json';

export const createProductsSlice: StateCreator<StoreState, [], [], ProductsSlice> = (set) => ({
  products,
  setProducts: (products) => set({ products }),
});
