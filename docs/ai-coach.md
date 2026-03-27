# AI Coach Design

## Sample Prompts

1. **Daily meal review**
   - "Analyze today's Indian meals and suggest two high-protein swaps while preserving taste preferences."
2. **Ghar ka khana detection**
   - "Classify this meal text as ghar ka khana, restaurant, or street food. Text: '2 roti, lauki sabzi, dal, dahi'."
3. **Regional personalization**
   - "User is Tamil vegetarian, office-goer. Suggest breakfast under 350 kcal from South Indian foods."
4. **Festival handling**
   - "User had sweets at Holi. Adjust remaining meals to keep daily calories in target without extreme restriction."

## Calorie Recommendation Logic

1. Compute **BMR (Mifflin-St Jeor)**:
   - Men: `10*weight + 6.25*height - 5*age + 5`
   - Women: `10*weight + 6.25*height - 5*age - 161`
2. Multiply by activity factor:
   - sedentary `1.2`, light `1.375`, moderate `1.55`, active `1.725`.
3. Goal adjustment:
   - fat loss: `-300 to -500 kcal`
   - muscle gain: `+200 to +300 kcal`
   - maintenance: `0`
4. Macro split baseline:
   - Protein: `1.6 - 2.2 g/kg`
   - Fat: `0.8 - 1.0 g/kg`
   - Carbs: remaining calories.
5. India-specific safety checks:
   - Minimum daily calories: women 1200, men 1400.
   - Minimum protein floor: 1.2 g/kg.
   - Enforce meal-level distribution across breakfast/lunch/dinner/snacks.
