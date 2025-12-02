import React, { createContext, useContext, useEffect, useState } from 'react';
export interface CartProduct { product: string; qty: number; }

interface CartCtx {
  cart: CartProduct[];
  addToCart: (product: string, qty: number) => void;
  removeFromCart: (product: string) => void;
  updateQty: (product: string, qty: number) => void;
  clearCart: () => void;
}
const CartContext = createContext<CartCtx>({
  cart: [],
  addToCart: () => {},
  removeFromCart: () => {},
  updateQty: () => {},
  clearCart: () => {},
});

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartProduct[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem('babybliss_cart');
    if (stored) setCart(JSON.parse(stored));
  }, []);

  useEffect(() => {
    localStorage.setItem('babybliss_cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product: string, qty: number) => {
    setCart((old) => {
      const exists = old.find((item) => item.product === product);
      if (exists) {
        return old.map((item) =>
          item.product === product ? { ...item, qty: item.qty + qty } : item
        );
      }
      return [...old, { product, qty }];
    });
  };

  const removeFromCart = (product: string) => {
    setCart((old) => old.filter((item) => item.product !== product));
  };
  const updateQty = (product: string, qty: number) => {
    setCart((old) =>
      old.map((item) =>
        item.product === product ? { ...item, qty } : item
      )
    );
  };
  const clearCart = () => setCart([]);
  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQty, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};
export function useCart() {
  return useContext(CartContext);
}
