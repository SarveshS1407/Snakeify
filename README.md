# Snakeify

Snakeify is a mobile-first take on the classic snake game, built with Expo and React Native.

## Stack

- Expo SDK 54
- React Native 0.81
- TypeScript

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

- Dark Snakeify dashboard with a Classic mode entry point
- Playable grid-based snake game with food, score, and wall/self collision rules
- Swipe gestures and on-screen direction buttons
- Restart flow after a game ends
- Local SQLite persistence for best score and games played

For a self-hosted web build, serve the app with `Cross-Origin-Embedder-Policy: credentialless` and `Cross-Origin-Opener-Policy: same-origin` headers to support SQLite's WebAssembly worker. The included Metro config adds these headers to the Expo development server.
- Animated branded startup transition with ambient particles
- Premium home dashboard with a prominent Play action, selectable mode previews, and empty states for unearned stats
