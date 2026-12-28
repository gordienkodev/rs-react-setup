import { beforeEach, describe, expect, it } from 'vitest';
import { useStore } from './index';
import { selectTotalPrice, selectTotalQuantity } from './selectors';

const products = [
  { id: 1, title: 'WOW', price: 1000 },
  { id: 2, title: 'LOW', price: 50 },
];

describe('Store', () => {
  beforeEach(() => {
    useStore.setState({
      products,
      cart: [],
    });

    localStorage.clear();
  });

  it('updates products', () => {
    useStore.getState().setProducts([products[0]]);

    expect(useStore.getState().products).toEqual([products[0]]);
  });

  it('adds, updates and removes cart items', () => {
    const { addToCart, changeQuantity, removeFromCart } = useStore.getState();

    addToCart(1);

    expect(useStore.getState().cart).toEqual([{ productId: 1, quantity: 1 }]);

    addToCart(1);

    expect(useStore.getState().cart[0]?.quantity).toBe(2);

    changeQuantity(1, 3);

    expect(useStore.getState().cart[0]?.quantity).toBe(3);

    changeQuantity(1, 0);

    expect(useStore.getState().cart).toEqual([]);

    addToCart(2);
    removeFromCart(2);

    expect(useStore.getState().cart).toEqual([]);
  });

  it('calculates total quantity and price', () => {
    useStore.setState({
      cart: [
        { productId: 1, quantity: 2 },
        { productId: 2, quantity: 3 },
      ],
    });

    const state = useStore.getState();

    expect(selectTotalQuantity(state)).toBe(5);
    expect(selectTotalPrice(state)).toBe(2150);
  });
});
