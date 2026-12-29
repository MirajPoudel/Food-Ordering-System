"use client";

import { Plus } from "lucide-react";
import FoodImage from "./FoodImage";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/format";
import type { Food } from "@/types/food";

export default function FoodCard({ food }: { food: Food }) {
  const { items, addItem } = useCart();
  const inCart = items.find((i) => i.id === food.id)?.quantity;

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-stone-200">
      <FoodImage src={food.image} alt={food.name} className={`h-44 w-full ${food.available ? "" : "grayscale"}`} />
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex justify-between gap-2">
          <h3 className="font-bold">{food.name}</h3>
          <span className="whitespace-nowrap font-bold text-orange-700">{formatPrice(food.price)}</span>
        </div>
        <p className="flex-1 text-sm text-stone-600">{food.description}</p>
        <p className={`text-xs font-semibold ${food.available ? "text-green-700" : "text-red-700"}`}>
          {food.available ? "Available" : "Sold out"}
        </p>
        <button
          onClick={() => addItem(food)}
          disabled={!food.available}
          className="flex items-center justify-center gap-2 rounded-full bg-orange-600 py-2 font-semibold text-white hover:bg-orange-700 disabled:cursor-not-allowed disabled:bg-stone-200 disabled:text-stone-500"
        >
          <Plus size={18} /> Add to Cart{inCart ? ` (${inCart})` : ""}
        </button>
      </div>
    </article>
  );
}
