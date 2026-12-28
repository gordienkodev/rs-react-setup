import { useStore } from '../store';
import type { Product } from '../types';

interface ProductCardProps {
  product: Product;
}

export const ProductCard = function ProductCard({ product }: ProductCardProps) {
  const addToCart = useStore((state) => state.addToCart);

  return (
    <li>
      <h3>{product.title}</h3>
      <p>${product.price.toFixed(2)}</p>

      <button type="button" onClick={() => addToCart(product.id)}>
        Add to cart
      </button>
    </li>
  );
};
