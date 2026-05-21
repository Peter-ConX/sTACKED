# STACKD Architecture

Production-grade React Native / Expo structure. **Foundation layers are built before UI.**

## Directory Structure

```
app/                 # Expo Router — thin route re-exports only
  providers/         # AppProviders, ErrorBoundary wrapper
  (tabs)/            # Tab route entrypoints → screens/
  finance/           # Stack routes → screens/
  ...

screens/             # Screen containers (state + ScreenShell + feature UI)
features/            # Feature logic, hooks, domain UI modules
  home/
  market/
  ...

navigation/          # Tab config, stack screens, deep linking
constants/           # theme, ROUTES (single source of truth)
types/               # Domain, API, navigation, screen state types
services/            # API client, domain services, mock data
  api/               # client, errors, network
  data/              # mockData (swap for remote)
hooks/               # useScreenResource, useNetworkStatus, useAppRouter
store/               # Zustand app.store + selectors
components/          # Shared UI
  boundaries/        # ErrorBoundary
  layouts/           # ScreenShell
  ui/                # GlassCard, GlowButton, etc.
  sky/               # DynamicSky
utils/               # timeOfDay, delay
assets/              # Images, fonts
```

## Layer Responsibilities

| Layer | Role |
|-------|------|
| `app/` | Routing only — `export { default } from '@/screens/...'` |
| `screens/` | Compose hooks + ScreenShell + feature content |
| `features/` | Feature-specific hooks and modules |
| `services/` | All data access via `apiRequest` (retry, offline, timeout) |
| `hooks/` | Reusable async + navigation helpers |
| `store/` | Global persisted client state |
| `components/` | Design system + fallbacks |

## Screen State Contract

Every screen uses `ScreenShell` with one of:

- `loading` / `idle`
- `success`
- `error` + retry
- `offline` + retry
- `empty` + CTA

`useScreenResource(fetcher)` maps API results to these states automatically.

## Navigation

- `constants/routes.ts` — all paths
- `hooks/useAppRouter.ts` — type-safe `router.push` wrappers
- `navigation/tabConfig.ts` — bottom tabs
- `navigation/linking.ts` — deep links

## API Layer

`services/api/client.ts`:

- Timeout (12s default)
- Retry with backoff
- Offline detection via `networkService`
- Typed `ApiError` codes

Domain services (`dashboardService`, `marketService`, `studyService`) wrap mock or remote data.

## Adding a New Screen

1. Add route to `constants/routes.ts` + `navigation/tabConfig` or `STACK_SCREENS`
2. Create `screens/MyScreen.tsx` with `ScreenShell` + `useScreenResource`
3. Add `app/my-screen.tsx` → `export { default } from '@/screens/MyScreen'`
4. Navigate via `useAppRouter().toX()`
