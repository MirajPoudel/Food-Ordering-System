"use client";

import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import FoodImage from "./FoodImage";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/format";

export default function CartView() {
  const { items, total, changeQuantity, removeItem } = useCart();

  if (!items.length) {
    return (
      <div className="py-16 text-center">
        <p className="mb-4 text-stone-600">Your cart is empty.</p>
        <Link href="/menu" className="rounded-full bg-orange-600 px-6 py-3 font-semibold text-white">Browse the menu</Link>
      </div>
    );
  }

  const button = "rounded-full border border-stone-300 p-1.5 hover:border-orange-600";

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[2fr_1fr]">
      <ul className="divide-y divide-stone-200">
        {items.map((item) => (
          <li key={item.id} className="flex gap-4 py-4">
            <FoodImage src={item.image} alt={item.name} className="h-20 w-20 shrink-0 rounded-xl" />
            <div className="flex-1 space-y-2">
              <div className="flex justify-between gap-2 font-bold">
                <span>{item.name}</span>
                <span>{formatPrice(item.price * item.quantity)}</span>
              </div>
              <div className="flex items-center gap-3">
                <button className={button} onClick={() => changeQuantity(item.id, -1)} aria-label={`Decrease ${item.name}`}><Minus size={14} /></button>
                <span>{item.quantity}</span>
                <button className={button} onClick={() => changeQuantity(item.id, 1)} aria-label={`Increase ${item.name}`}><Plus size={14} /></button>
                <button className="ml-auto text-stone-500 hover:text-red-700" onClick={() => removeItem(item.id)} aria-label={`Remove ${item.name}`}><Trash2 size={18} /></button>
              </div>
            </div>
          </li>
        ))}
      </ul>
      <aside className="space-y-4 rounded-2xl bg-orange-50 p-6">
        <div className="flex justify-between text-lg font-bold"><span>Total</span><span>{formatPrice(total)}</span></div>
        <button disabled className="w-full rounded-full bg-stone-300 py-3 font-semibold text-stone-600">Checkout coming soon</button>
      </aside>
    </div>
  );
}
