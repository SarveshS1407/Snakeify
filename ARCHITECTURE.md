# Architecture

## Application

Snakeify is an Expo React Native app written in TypeScript. `App.tsx` is the current application entry screen. The initial dashboard establishes the visual foundation; gameplay modules will be separated as the game grows.

## Planned game engine

The game engine will own the grid, snake segments, direction, food placement, collision rules, and score. UI components will render engine state and translate touch gestures into direction changes.

## Planned music and theme systems

Music playback will sit behind a provider abstraction so local playback and future catalogue sources remain decoupled from gameplay. A theme layer will expose semantic colors and mode-specific visual tokens.

## Planned state and persistence

React state will coordinate the active session and screen. Durable scores and preferences will move to SQLite once the game loop and data model are established.
