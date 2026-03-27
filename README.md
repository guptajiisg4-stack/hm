# AI-Powered Indian Health & Fitness Platform

Production-ready starter for:
- **Web app**: Next.js + Tailwind + Recharts
- **Mobile app**: React Native + Expo
- **Backend**: Firebase (Auth, Firestore, Storage, FCM)

## Monorepo Structure

```text
apps/
  web/                    # Next.js app
  mobile/                 # Expo app
packages/
  firebase/               # Shared firebase client + queries
  shared/
    data/indian_foods.json
    firestore-schema.md   # Collection design + sample documents
docs/
  build-roadmap.md
  ai-coach.md
```

See `docs/build-roadmap.md` for phased implementation and deployment.
