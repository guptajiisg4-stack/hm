# Firebase Query Examples

```ts
import { addMeal, fetchMeals, fetchFoods } from "@repo/firebase/queries";

await addMeal({
  userId: "u_123",
  mealType: "lunch",
  itemIds: ["mi_1", "mi_2"],
  totalCalories: 620,
});

const meals = await fetchMeals("u_123");
const allFoods = await fetchFoods();
const searchedFoods = await fetchFoods("roti");
```
