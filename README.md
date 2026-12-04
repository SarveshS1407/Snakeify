# Snakeify

Snakeify is a mobile-first take on the classic snake game, built with Expo and React Native.

## Stack

- Expo SDK 54
- React Native 0.81
- TypeScript
- Expo Router for file-based navigation

## Getting started

```bash
npm install
npm start
```

Use the Expo Go app to scan the QR code, or run `npm run ios` / `npm run android` with a simulator or device configured.

## Development commands

- `npm start` — start the Expo development server
- `npm run ios` — launch the iOS simulator
- `npm run android` — launch the Android emulator
- `npm run web` — launch the web preview
- `npm run typecheck` — check TypeScript types
- `npm test` — run the snake engine unit tests

## Features

- Dark Snakeify home dashboard with selectable mode previews, recent saved runs, and truthful empty states
- Home, Statistics, and Profile tab navigation
- Persisted game setup for mode, difficulty, skin, and audio preferences
- SQLite game history with personal best, games played, food collected, and recent sessions
- Playable Classic game route using the existing grid-based Snake engine; Pulse and Overdrive remain unavailable while their rules are being built
- Total playtime remains unreported until session duration tracking is implemented
- Local profile with editable display name, real game summaries, and available skin presets
- On-device settings for sound, music, vibration, and visual effects preferences
- Searchable Snakeify original demo catalogue with mood filters; audio preview is unavailable until licensed demo recordings are added

- Animated branded startup transition with ambient particles

For a self-hosted web build, serve the app with `Cross-Origin-Embedder-Policy: credentialless` and `Cross-Origin-Opener-Policy: same-origin` headers to support SQLite's WebAssembly worker. The included Metro config adds these headers to the Expo development server.
- Premium home dashboard with a prominent Play action, selectable mode previews, and empty states for unearned stats
