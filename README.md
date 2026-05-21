# STACKD

A premium gamified student ecosystem — finance, markets, AI study, prayer tracking, quests, and leaderboards.

## Tech Stack

- **React Native** + **Expo** (SDK 52)
- **Expo Router** (file-based navigation)
- **TypeScript**
- **Zustand** (persisted state)
- **React Native Reanimated** (animations — Framer Motion equivalent on mobile)
- **Firebase** & **Supabase** (optional — configure via `.env`)

## Run

```bash
npm install
npx expo start
```

Scan the QR code with Expo Go, or press `a` for Android emulator / `i` for iOS simulator.

## Features

- **Dynamic Sun & Moon** — time-based animated sky on Home
- **6 fully connected tabs** — Home, Market, Study, Quests, Leaderboard, Profile
- **Premium gating** — blurred market intelligence for free users
- **Study flow** — upload → difficulty → AI quiz/session
- **Empty & error states** — onboarding guidance everywhere
- **Onboarding** — leaderboard privacy choice

## Configure Backend (Optional)

Copy `.env.example` to `.env` and add Firebase / Supabase keys. The app runs fully offline with local mock data when keys are absent.

## Project Structure

See [ARCHITECTURE.md](./ARCHITECTURE.md) for the full layered design.

```
app/           # Thin Expo Router re-exports
screens/       # Screen containers + ScreenShell
features/      # Feature hooks & modules
navigation/    # Tabs, stack, linking
services/      # API layer + domain services
hooks/         # useScreenResource, useAppRouter
store/         # Zustand persisted state
components/    # UI, ErrorBoundary, ScreenShell
constants/     # Theme + ROUTES
types/         # TypeScript types
utils/         # Helpers
```
