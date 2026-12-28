import { useStore } from '../store';
import { ProductCard } from './ProductCard';

export function ProductList() {
  const products = useStore((state) => state.products);

  return (
    <section>
      <h2>Products</h2>

      <ul>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </ul>
    </section>
  );
}
