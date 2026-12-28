import type { StoreState } from '../types';

export const selectTotalQuantity = (state: StoreState): number =>
  state.cart.reduce((total, item) => total + item.quantity, 0);

export const selectTotalPrice = (state: StoreState): number =>
  state.cart.reduce((total, item) => {
    const product = state.products.find((product) => product.id === item.productId);

    return total + (product?.price ?? 0) * item.quantity;
  }, 0);
