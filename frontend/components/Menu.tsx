"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import FoodGrid from "./FoodGrid";
import type { Food } from "@/types/food";

export default function Menu({ foods }: { foods: Food[] }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = ["All", ...new Set(foods.map((f) => f.category))];
  const results = foods.filter(
    (f) =>
      (category === "All" || f.category === category) &&
      f.name.toLowerCase().includes(search.trim().toLowerCase())
  );

  return (
    <div className="space-y-6">
      <label className="flex items-center gap-2 rounded-full border border-stone-300 px-4 py-3 focus-within:border-orange-600 sm:max-w-md">
        <Search size={18} className="text-stone-500" />
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search food" aria-label="Search food" className="w-full outline-none" />
      </label>
      <div className="flex flex-wrap gap-2">
        {categories.map((name) => (
          <button
            key={name}
            onClick={() => setCategory(name)}
            aria-pressed={category === name}
            className={`rounded-full border px-4 py-1.5 text-sm font-semibold ${category === name ? "border-orange-600 bg-orange-600 text-white" : "border-stone-300 hover:border-orange-600"}`}
          >
            {name}
          </button>
        ))}
      </div>
      {results.length ? <FoodGrid foods={results} /> : <p className="py-10 text-stone-600">{foods.length ? "No food matches. Try another name or choose All." : "No food on the menu yet."}</p>}
    </div>
  );
}
