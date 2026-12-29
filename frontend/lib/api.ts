import { imageFor } from "@/lib/images";
import type { Food } from "@/types/food";

const API_URL = process.env.API_URL ?? "http://127.0.0.1:8000";

// The shape returned by GET /foods in FastAPI.
type ApiFood = {
  id: string;
  name: string;
  description: string | null;
  price: number | string;
  category: string;
  is_available: boolean;
};

export async function getFoods(): Promise<Food[]> {
  const response = await fetch(`${API_URL}/foods`, { cache: "no-store" });
  if (!response.ok) throw new Error(`Failed to load foods: ${response.status}`);

  const foods: ApiFood[] = await response.json();
  return foods.map((food) => ({
    id: food.id,
    name: food.name,
    description: food.description ?? "",
    price: Number(food.price),
    category: food.category,
    image: imageFor(food.category),
    available: food.is_available,
  }));
}
