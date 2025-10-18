import { create } from 'zustand';
import type { CartStore, Product, Order, CartItem } from '../types';

export const useCartStore = create<CartStore>((set, get) => ({
  items: JSON.parse(localStorage.getItem('cart-items') || '[]'),
  orders: JSON.parse(localStorage.getItem('orders') || '[]'),
  
  addItem: (product: Product) => {
    const { items } = get();
    const existingItem = items.find((item: CartItem) => item.product.id === product.id);
    let newItems;
    
    if (existingItem) {
      newItems = items.map((item: CartItem) =>
        item.product.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    } else {
      newItems = [...items, { product, quantity: 1 }];
    }
    
    set({ items: newItems });
    localStorage.setItem('cart-items', JSON.stringify(newItems));
  },
  
  removeItem: (productId: string) => {
    const { items } = get();
    const newItems = items.filter((item: CartItem) => item.product.id !== productId);
    set({ items: newItems });
    localStorage.setItem('cart-items', JSON.stringify(newItems));
  },
  
  updateQuantity: (productId: string, quantity: number) => {
    const { items } = get();
    if (quantity <= 0) {
      get().removeItem(productId);
      return;
    }
    const newItems = items.map((item: CartItem) =>
      item.product.id === productId
        ? { ...item, quantity }
        : item
    );
    set({ items: newItems });
    localStorage.setItem('cart-items', JSON.stringify(newItems));
  },
  
  clearCart: () => {
    set({ items: [] });
    localStorage.setItem('cart-items', JSON.stringify([]));
  },
  
  getTotalPrice: () => {
    const { items } = get();
    return items.reduce((total: number, item: CartItem) => total + (item.product.price * item.quantity), 0);
  },
  
  getTotalItems: () => {
    const { items } = get();
    return items.reduce((total: number, item: CartItem) => total + item.quantity, 0);
  },
  
  addOrder: (order: Order) => {
    const { orders } = get();
    const newOrders = [order, ...orders];
    set({ orders: newOrders });
    localStorage.setItem('orders', JSON.stringify(newOrders));
  },
  
  getOrders: () => {
    return get().orders;
  }
}));