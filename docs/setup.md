# Setup Instructions

## 1) Firebase
1. Create Firebase project in India-region-compatible setup.
2. Enable Auth providers (Email + Phone + Google).
3. Create Firestore database and Storage bucket.
4. Add web and expo app credentials.

## 2) Install dependencies
```bash
npm install
```

## 3) Environment
Copy `packages/firebase/.env.example` and fill values.
For Next.js, expose with `NEXT_PUBLIC_` prefix.
For Expo, mirror via `app.config.ts` extra fields.

## 4) Run web
```bash
cd apps/web
npm run dev
```

## 5) Run mobile
```bash
cd apps/mobile
npx expo start
```

## 6) Seed foods
Use `packages/shared/data/indian_foods.json` and upload to Firestore `indian_foods` collection.
