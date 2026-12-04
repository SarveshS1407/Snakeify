# Architecture

## Application

Snakeify is an Expo React Native app written in TypeScript. `App.tsx` coordinates the home and game screens, game loop, touch gestures, and direction buttons. Semantic colors are currently defined alongside the app screen.

## Game engine

`src/game/engine.ts` is a pure game-state module. It owns the grid size, snake segments, direction rules, food placement, score updates, and wall/self collision checks. The screen advances the engine on a timer and renders its state. The pure module is covered by Node's built-in test runner.

## Planned music and theme systems

Music playback will sit behind a provider abstraction so local playback and future catalogue sources remain decoupled from gameplay. A theme layer will expose semantic colors and mode-specific visual tokens.

## State and persistence

React state coordinates the active session and screen. `src/storage/stats.ts` initializes a local SQLite database, records completed Classic sessions, and reads aggregate best score and games played for the dashboard.

## Design system

`src/theme/tokens.ts` defines the shared color, type, spacing, radius, elevation, animation, and layout tokens. Shared primitives such as buttons, logo, stats, mode card, ambient background, and settings toggle live under `src/components/`.

## Startup and splash

The native splash uses the shared dark background. `App.tsx` keeps it visible until local game statistics load (or load fails), then the Reanimated overlay reveals the Snakeify mark and fades into the first screen. The transition does not wait on a separate fake loading timer.

## Home screen

`src/screens/HomeScreen.tsx` composes the logo, mode cards, stat cards, snake trail illustration, and primary action. It receives stats and navigation callbacks from `App.tsx`; modes remain local configuration until the setup and Zustand milestones.
