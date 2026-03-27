"use client";

import { useMemo, useState } from "react";
import type { Food, MealItem } from "../lib/types";
import { FoodSearch } from "./FoodSearch";

type Props = {
  foods: Food[];
};

export function MealLogger({ foods }: Props) {
  const [items, setItems] = useState<MealItem[]>([]);

  const addItem = (food: Food) => {
    setItems((prev) => [
      ...prev,
      {
        foodId: food.id ?? food.name,
        foodName: food.name,
        quantity: 1,
        portion: food.portion,
        calories: food.calories,
        protein: food.protein,
        carbs: food.carbs,
        fats: food.fats,
      },
    ]);
  };

  const totals = useMemo(
    () =>
      items.reduce(
        (acc, item) => ({
          calories: acc.calories + item.calories * item.quantity,
          protein: acc.protein + item.protein * item.quantity,
          carbs: acc.carbs + item.carbs * item.quantity,
          fats: acc.fats + item.fats * item.quantity,
        }),
        { calories: 0, protein: 0, carbs: 0, fats: 0 },
      ),
    [items],
  );

  return (
    <section className="grid gap-4 md:grid-cols-2">
      <FoodSearch foods={foods} onSelect={addItem} />

      <div className="rounded-2xl border border-orange-100 bg-white p-4 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-800">Today&apos;s Meal Log</h2>
        <p className="mb-3 text-xs text-slate-500">
          Portion-first tracking (roti, katori, plate)
        </p>

        <ul className="space-y-2">
          {items.map((item, idx) => (
            <li key={`${item.foodId}-${idx}`} className="rounded-xl border border-slate-100 p-2">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium">{item.foodName}</p>
                <p className="text-xs text-slate-500">{item.portion}</p>
              </div>
              <p className="text-xs text-orange-600">{item.calories} kcal</p>
            </li>
          ))}
        </ul>

        <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
          <p className="rounded-lg bg-orange-50 p-2">Calories: {Math.round(totals.calories)}</p>
          <p className="rounded-lg bg-orange-50 p-2">Protein: {totals.protein.toFixed(1)} g</p>
          <p className="rounded-lg bg-orange-50 p-2">Carbs: {totals.carbs.toFixed(1)} g</p>
          <p className="rounded-lg bg-orange-50 p-2">Fats: {totals.fats.toFixed(1)} g</p>
        </div>
      </div>
    </section>
  );
}
