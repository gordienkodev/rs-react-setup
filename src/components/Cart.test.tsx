import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { useStore } from '../store';
import { Cart } from './Cart';

describe('Cart', () => {
  beforeEach(() => {
    useStore.setState({ cart: [] });
    localStorage.clear();
  });

  it('renders an empty cart', () => {
    render(<Cart />);

    expect(screen.getByText('Your cart is empty')).toBeInTheDocument();
  });

  it('renders a product in the cart', () => {
    useStore.setState({
      products: [{ id: 1, title: 'Laptop', price: 1000 }],
      cart: [{ productId: 1, quantity: 1 }],
    });

    render(<Cart />);

    expect(screen.getByText('Laptop')).toBeInTheDocument();
  });
});
