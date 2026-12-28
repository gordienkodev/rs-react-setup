import { memo } from 'react';
import { useStore } from '../store';
import type { CartItem as CartItemType } from '../types';

interface CartItemProps {
  item: CartItemType;
}

export const CartItem = memo(function CartItem({ item }: CartItemProps) {
  const product = useStore((state) =>
    state.products.find((product) => product.id === item.productId),
  );

  const removeFromCart = useStore((state) => state.removeFromCart);

  const changeQuantity = useStore((state) => state.changeQuantity);

  if (!product) {
    return null;
  }

  return (
    <li>
      <h3>{product.title}</h3>
      <p>${product.price.toFixed(2)}</p>

      <button
        type="button"
        aria-label={`Decrease ${product.title} quantity`}
        onClick={() => changeQuantity(item.productId, item.quantity - 1)}
      >
        −
      </button>

      <span>{item.quantity}</span>

      <button
        type="button"
        aria-label={`Increase ${product.title} quantity`}
        onClick={() => changeQuantity(item.productId, item.quantity + 1)}
      >
        +
      </button>

      <button type="button" onClick={() => removeFromCart(item.productId)}>
        Remove
      </button>
    </li>
  );
});
