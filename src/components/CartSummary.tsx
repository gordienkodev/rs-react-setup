import { useStore } from '../store';
import { selectTotalPrice, selectTotalQuantity } from '../store/selectors';

export function CartSummary() {
  const totalQuantity = useStore(selectTotalQuantity);
  const totalPrice = useStore(selectTotalPrice);

  return (
    <section>
      <h2>Cart summary</h2>
      <p>Total quantity: {totalQuantity}</p>
      <p>Total price: ${totalPrice.toFixed(2)}</p>
    </section>
  );
}
