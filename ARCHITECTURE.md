# Architecture

## Application

Snakeify is an Expo React Native app written in TypeScript. `App.tsx` coordinates the home and game screens, game loop, touch gestures, and direction buttons. Semantic colors are currently defined alongside the app screen.

## Game engine

`src/game/engine.ts` is a pure game-state module. It owns the grid size, snake segments, direction rules, food placement, score updates, and wall/self collision checks. The screen advances the engine on a timer and renders its state. The pure module is covered by Node's built-in test runner.

## Planned music and theme systems

Music playback will sit behind a provider abstraction so local playback and future catalogue sources remain decoupled from gameplay. A theme layer will expose semantic colors and mode-specific visual tokens.

## Planned state and persistence

React state currently coordinates the active session and screen. Durable scores and preferences will move to SQLite once the game data model is established.
