import FoodCard from "./FoodCard";
import type { Food } from "@/types/food";

export default function FoodGrid({ foods }: { foods: Food[] }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {foods.map((food) => <FoodCard key={food.id} food={food} />)}
    </div>
  );
}
