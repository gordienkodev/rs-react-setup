import type { StateCreator } from 'zustand';
import type { StoreState, CartSlice } from '../../types';

export const createCartSlice: StateCreator<StoreState, [], [], CartSlice> = (set) => ({
  cart: [],

  addToCart: (productId) =>
    set((state) => {
      const existing = state.cart.find((item) => item.productId === productId);

      return {
        cart: existing
          ? state.cart.map((item) =>
              item.productId === productId ? { ...item, quantity: item.quantity + 1 } : item,
            )
          : [...state.cart, { productId, quantity: 1 }],
      };
    }),

  removeFromCart: (productId) =>
    set((state) => ({
      cart: state.cart.filter((item) => item.productId !== productId),
    })),

  changeQuantity: (productId, quantity) =>
    set((state) => ({
      cart:
        quantity <= 0
          ? state.cart.filter((item) => item.productId !== productId)
          : state.cart.map((item) => (item.productId === productId ? { ...item, quantity } : item)),
    })),
});
