import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  where,
} from "firebase/firestore";
import { db } from "./config";

export async function addMeal(params: {
  userId: string;
  mealType: "breakfast" | "lunch" | "dinner" | "snack";
  itemIds: string[];
  totalCalories: number;
}) {
  return addDoc(collection(db, "meals"), {
    user_id: params.userId,
    meal_type: params.mealType,
    item_ids: params.itemIds,
    total_calories: params.totalCalories,
    source: "manual",
    created_at: serverTimestamp(),
  });
}

export async function fetchMeals(userId: string) {
  const mealsQuery = query(
    collection(db, "meals"),
    where("user_id", "==", userId),
    orderBy("created_at", "desc"),
    limit(20),
  );
  const meals = await getDocs(mealsQuery);
  return meals.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function fetchFoods(keyword?: string) {
  if (!keyword) {
    const snapshot = await getDocs(query(collection(db, "indian_foods"), limit(20)));
    return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
  }
  const key = keyword.toLowerCase();
  const byPrefix = await getDocs(
    query(
      collection(db, "indian_foods"),
      where("search_tokens", "array-contains", key),
      limit(30),
    ),
  );
  return byPrefix.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function fetchMealItems(mealId: string) {
  const mealDoc = await getDoc(doc(db, "meals", mealId));
  if (!mealDoc.exists()) return null;
  const meal = { id: mealDoc.id, ...mealDoc.data() } as any;
  const itemsSnapshot = await getDocs(
    query(collection(db, "meal_items"), where("meal_id", "==", mealId)),
  );
  return {
    meal,
    items: itemsSnapshot.docs.map((d) => ({ id: d.id, ...d.data() })),
  };
}
