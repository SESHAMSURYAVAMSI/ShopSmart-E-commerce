"use client";

import { createContext, useContext, useState, useEffect } from "react";
import { Product } from "@/types/product";

type CartItem = {
  product: Product;
  quantity: number;
};

type CartContextType = {
  cart: CartItem[];
  addToCart: (product: Product) => void;
  increase: (id: number) => void;
  decrease: (id: number) => void;
  remove: (id: number) => void;
  clearCart: () => void;

};

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);

  // useEffect(() => {
  //   const stored = localStorage.getItem("cart");
  //   // if (stored) setCart(JSON.parse(stored));
  //   if (stored) setCart(JSON.parse(stored) as CartItem[]);

  // }, []);
  useEffect(() => {
  try {
    const stored = localStorage.getItem("cart");
    if (stored) setCart(JSON.parse(stored) as CartItem[]);
  } catch {
    setCart([]);
  }
}, []);


  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product: Product) => {
    const found = cart.find((i) => i.product.id === product.id);

    if (found) {
      setCart(
        cart.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { product, quantity: 1 }]);
    }
  };

  const increase = (id: number) => {
    setCart(
      cart.map((item) =>
        item.product.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decrease = (id: number) => {
    setCart(
      cart
        .map((item) =>
          item.product.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const remove = (id: number) => {
    setCart(cart.filter((item) => item.product.id !== id));
  };

  const clearCart = () => setCart([]);


  return (
    <CartContext.Provider
      value={{ cart, addToCart, increase, decrease, remove, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext)!;
