"use client";

import { useMemo, useState } from "react";
import type { Food } from "../lib/types";

type Props = {
  foods: Food[];
  onSelect: (food: Food) => void;
};

export function FoodSearch({ foods, onSelect }: Props) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return foods.slice(0, 15);
    return foods
      .filter(
        (food) =>
          food.name.toLowerCase().includes(q) ||
          food.category.toLowerCase().includes(q),
      )
      .slice(0, 20);
  }, [foods, query]);

  return (
    <div className="rounded-2xl border border-orange-100 bg-white p-4 shadow-sm">
      <label className="mb-2 block text-sm font-medium text-slate-700">
        Search Indian foods
      </label>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Try: roti, dal, idli, vada pav, chai"
        className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none ring-orange-200 focus:ring"
      />
      <ul className="mt-3 max-h-64 space-y-2 overflow-y-auto">
        {filtered.map((food, idx) => (
          <li key={`${food.name}-${idx}`}>
            <button
              onClick={() => onSelect(food)}
              className="flex w-full items-center justify-between rounded-xl border border-slate-100 px-3 py-2 text-left hover:bg-orange-50"
            >
              <span>
                <p className="text-sm font-semibold text-slate-800">{food.name}</p>
                <p className="text-xs text-slate-500">{food.portion}</p>
              </span>
              <span className="text-xs font-medium text-orange-600">
                {food.calories} kcal
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
