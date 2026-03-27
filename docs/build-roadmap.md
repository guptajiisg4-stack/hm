# Step-by-Step Build Plan (Mentor Mode)

## Phase 1: Setup + Auth
- Create monorepo (`apps/web`, `apps/mobile`, `packages/firebase`, `packages/shared`).
- Configure Firebase project and environment variables.
- Implement Firebase Auth (email/phone/Google).
- Add onboarding form (height, weight, goal, diet type, region).

## Phase 2: Food DB + Meal Logging
- Seed `indian_foods` with 300+ entries and search tokens.
- Build portion-based meal logger (`roti`, `katori`, `plate`).
- Add custom food creation and smart tags (ghar ka khana, street, restaurant).
- Store logs in `meals` + `meal_items` collections.

## Phase 3: Dashboard
- Build daily summary cards (calories, macros, hydration, sleep, workouts).
- Add Recharts trend charts (7-day, 30-day).
- Add consistency scoring and weekly coaching insights.

## Phase 4: AI Integration
- Connect AI coach endpoint.
- Enable natural language meal parsing ("2 roti + dal + paneer").
- Generate culturally-aware recommendations (regional foods, fasting days).
- Add nudges via FCM notifications.

## Phase 5: Mobile App
- Build Expo screens for home, log meal, progress.
- Add offline-first caching + sync.
- Enable push notifications and deep links.
- Publish OTA updates with EAS update.

## Deployment
- **Web**: Vercel (connected to monorepo).
- **Mobile**: Expo EAS build.
- **Backend**: Firebase (Auth, Firestore, Storage, FCM) with security rules.
