/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to build the
 * whole Mini-shop here — read docs/TASK.md, plan the approach with your assistant, and
 * build it in small, understood steps. Replace this component as you go, and
 * record each decision in CHANGELOG.md.
 */
import { useState } from 'react';
import { Cart } from './components/Cart';
import { CartSummary } from './components/CartSummary';
import { ProductList } from './components/ProductList';
import { ThemeToggle } from './components/ThemeToggle';

type Page = 'products' | 'cart';

export function App() {
  const [page, setPage] = useState<Page>('products');
  return (
    <main>
      <h1>Mini-shop — start here</h1> <ThemeToggle />
      <CartSummary />
      <nav>
        <button type="button" onClick={() => setPage('products')}>
          Products
        </button>

        <button type="button" onClick={() => setPage('cart')}>
          Cart
        </button>
      </nav>
      {page === 'products' ? <ProductList /> : <Cart />}
    </main>
  );
}
