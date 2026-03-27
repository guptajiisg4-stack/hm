export type Food = {
  id?: string;
  name: string;
  category: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  portion: string;
};

export type MealItem = {
  foodId: string;
  foodName: string;
  quantity: number;
  portion: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
};
