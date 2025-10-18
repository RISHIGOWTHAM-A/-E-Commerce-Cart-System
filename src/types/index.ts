export type Section = 'home' | 'products' | 'features' | 'colors' |  'reviews' | 'cart';

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice: number;
  image: string;
  color?: string;
  description: string;
  features: string[];
  category: string;
  rating: number;
  inStock: boolean;
  specs: {
    battery: string;
    connectivity: string;
    weight: string;
    drivers: string;
  };
  badge?: 'new' | 'bestseller' | 'sale' | 'limited';
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  total: number;
  customer: {
    name: string;
    email: string;
  };
  status: 'confirmed' | 'shipped' | 'delivered';
}

export interface CartStore {
  items: CartItem[];
  orders: Order[];
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
  getTotalItems: () => number;
  addOrder: (order: Order) => void;
  getOrders: () => Order[];
}