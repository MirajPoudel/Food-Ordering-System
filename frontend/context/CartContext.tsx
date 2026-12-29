"use client";

import { createContext, useContext, useState } from "react";
import type { CartItem, Food } from "@/types/food";

type Cart = {
  items: CartItem[];
  count: number;
  total: number;
  addItem: (food: Food) => void;
  changeQuantity: (id: string, amount: number) => void;
  removeItem: (id: string) => void;
};

const CartContext = createContext<Cart | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  const addItem = (food: Food) =>
    setItems((current) =>
      current.some((i) => i.id === food.id)
        ? current.map((i) => (i.id === food.id ? { ...i, quantity: i.quantity + 1 } : i))
        : [...current, { ...food, quantity: 1 }]
    );

  const changeQuantity = (id: string, amount: number) =>
    setItems((current) =>
      current
        .map((i) => (i.id === id ? { ...i, quantity: i.quantity + amount } : i))
        .filter((i) => i.quantity > 0)
    );

  const removeItem = (id: string) =>
    setItems((current) => current.filter((i) => i.id !== id));

  const count = items.reduce((sum, i) => sum + i.quantity, 0);
  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <CartContext.Provider value={{ items, count, total, addItem, changeQuantity, removeItem }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const cart = useContext(CartContext);
  if (!cart) throw new Error("useCart must be used inside CartProvider");
  return cart;
}
