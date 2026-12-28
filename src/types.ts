export interface Product {
  id: number;
  title: string;
  price: number;
}

export interface CartItem {
  productId: number;
  quantity: number;
}

export interface ProductsSlice {
  products: Product[];
  setProducts: (products: Product[]) => void;
}

export interface CartSlice {
  cart: CartItem[];
  addToCart: (productId: number) => void;
  removeFromCart: (productId: number) => void;
  changeQuantity: (productId: number, quantity: number) => void;
}

export type StoreState = ProductsSlice & CartSlice;
