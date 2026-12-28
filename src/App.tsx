/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to build the
 * whole Mini-shop here — read docs/TASK.md, plan the approach with your assistant, and
 * build it in small, understood steps. Replace this component as you go, and
 * record each decision in CHANGELOG.md.
 */
import { Cart } from './components/Cart';
import { ProductList } from './components/ProductList';
import { useStore } from './store';

export function App() {
  const products = useStore((state) => state.products);
  return (
    <main>
      <h1>Mini-shop — start here</h1>
      <ProductList />
      <Cart />
      <p>Count: {products.length}</p>
    </main>
  );
}
