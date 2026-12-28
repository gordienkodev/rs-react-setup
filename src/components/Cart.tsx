import { useStore } from '../store';
import { CartItem } from './CartItem';

export function Cart() {
  const cart = useStore((state) => state.cart);

  return (
    <section aria-label="Cart">
      <h2>Cart</h2>

      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <ul>
          {cart.map((item) => (
            <CartItem key={item.productId} item={item} />
          ))}
        </ul>
      )}
    </section>
  );
}
