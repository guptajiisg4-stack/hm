# Firestore Schema (Firebase-only)

## Collections

### `users`
```json
{
  "uid": "u_123",
  "email": "user@example.com",
  "phone": "+9199XXXXXX",
  "created_at": "timestamp",
  "last_login": "timestamp",
  "is_premium": false
}
```

### `profiles`
```json
{
  "user_id": "u_123",
  "full_name": "Aarav Sharma",
  "age": 29,
  "gender": "male",
  "height_cm": 172,
  "weight_kg": 78,
  "activity_level": "moderate",
  "diet_preference": "veg",
  "region": "North Indian",
  "goal": "fat_loss",
  "target_weight_kg": 72,
  "daily_calorie_target": 2050
}
```

### `indian_foods`
```json
{
  "name": "Roti",
  "category": "North Indian",
  "calories": 120,
  "protein": 3.2,
  "carbs": 18,
  "fats": 3.5,
  "portion": "1 roti",
  "search_tokens": ["roti", "north", "ghar"]
}
```

### `meals`
```json
{
  "user_id": "u_123",
  "meal_type": "lunch",
  "source": "ghar_ka_khana",
  "item_ids": ["mi_1", "mi_2"],
  "total_calories": 620,
  "meal_time": "2026-03-27T13:10:00.000Z",
  "created_at": "timestamp"
}
```

### `meal_items`
```json
{
  "meal_id": "m_001",
  "food_id": "food_roti",
  "food_name": "Roti",
  "quantity": 2,
  "portion": "1 roti",
  "calories": 240,
  "protein": 6.4,
  "carbs": 36,
  "fats": 7,
  "is_custom": false
}
```

### `custom_foods`
```json
{
  "user_id": "u_123",
  "name": "Mummy special dal",
  "category": "North Indian",
  "calories": 165,
  "protein": 8,
  "carbs": 20,
  "fats": 5,
  "portion": "1 katori",
  "notes": "less oil"
}
```

### `weight_logs`
```json
{
  "user_id": "u_123",
  "weight_kg": 77.6,
  "body_fat_pct": 24.1,
  "logged_at": "timestamp"
}
```

### `water_logs`
```json
{
  "user_id": "u_123",
  "amount_ml": 350,
  "source": "manual",
  "logged_at": "timestamp"
}
```

### `workouts`
```json
{
  "user_id": "u_123",
  "type": "strength",
  "duration_min": 55,
  "calories_burned": 420,
  "notes": "push day",
  "logged_at": "timestamp"
}
```

### `sleep_logs`
```json
{
  "user_id": "u_123",
  "sleep_start": "2026-03-26T17:30:00.000Z",
  "sleep_end": "2026-03-27T01:20:00.000Z",
  "duration_min": 470,
  "quality": "good"
}
```

### `goals`
```json
{
  "user_id": "u_123",
  "goal_type": "fat_loss",
  "daily_calories": 2050,
  "protein_g": 130,
  "carbs_g": 220,
  "fats_g": 65,
  "steps_target": 9000,
  "water_ml": 3000,
  "sleep_hours": 7.5
}
```
