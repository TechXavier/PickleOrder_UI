import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product } from '@/types/database';

interface CartItemLocal {
  product: Product;
  quantity: number;
  weight_option: string;
}

interface CartContextType {
  items: CartItemLocal[];
  addToCart: (product: Product, quantity: number, weight_option: string) => void;
  removeFromCart: (productId: string, weight_option: string) => void;
  updateQuantity: (productId: string, weight_option: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItemLocal[]>(() => {
    const saved = localStorage.getItem('pickle-cart');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('pickle-cart', JSON.stringify(items));
  }, [items]);

  const addToCart = (product: Product, quantity: number, weight_option: string) => {
    setItems(prev => {
      const existingIndex = prev.findIndex(
        item => item.product.id === product.id && item.weight_option === weight_option
      );

      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      }

      return [...prev, { product, quantity, weight_option }];
    });
  };

  const removeFromCart = (productId: string, weight_option: string) => {
    setItems(prev => 
      prev.filter(item => !(item.product.id === productId && item.weight_option === weight_option))
    );
  };

  const updateQuantity = (productId: string, weight_option: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId, weight_option);
      return;
    }

    setItems(prev => 
      prev.map(item => 
        item.product.id === productId && item.weight_option === weight_option
          ? { ...item, quantity }
          : item
      )
    );
  };

  const clearCart = () => setItems([]);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  
  const totalPrice = items.reduce((sum, item) => {
    const weightMultiplier = 
      item.weight_option === '500g' ? 2 : 
      item.weight_option === '1kg' ? 4 : 1;
    return sum + (item.product.price * item.quantity * weightMultiplier);
  }, 0);

  return (
    <CartContext.Provider value={{
      items,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      totalItems,
      totalPrice,
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
