# Architecture

## Application

Snakeify is an Expo React Native app written in TypeScript. Expo Router owns navigation: `app/_layout.tsx` defines the root stack, `app/(tabs)/_layout.tsx` defines the Home, Statistics, and Profile tabs, and the setup and settings routes sit on the root stack. Screen implementations live under `src/screens/`.

## Game engine

`src/game/engine.ts` is a pure game-state module. It owns the grid size, snake segments, direction rules, food placement, score updates, wall/self/obstacle collision checks, mode, and score multiplier. Food avoids both the snake and configured obstacles; a full board produces no food instead of placing it on an occupied cell. `src/game/fixedTick.ts` converts animation-frame elapsed time into deterministic simulation ticks and caps catch-up at five steps after a delayed frame. `src/game/difficulty.ts` maps the selected difficulty and score to a bounded tick duration. The game screen owns the requestAnimationFrame lifecycle and cancels it on pause/game over/unmount. Engine, scheduler, and speed progression behavior are covered by Node's built-in test runner.

## Music and theme systems

`src/music/catalogue.ts` holds 20 original Snakeify demo metadata entries, typed moods/themes, and pure search/filter logic. Each entry attributes the metadata to Snakeify Studio and links a generated WAV loop and PNG cover. `scripts/generate_demo_assets.py` deterministically creates all 20 original loops and covers using the Python standard library. `src/music/assets.ts` statically bundles these files. `src/music/types.ts` defines the provider and playback snapshot contract; `LocalMusicProvider` wraps one Expo Audio player and reports missing assets; `MusicQueueManager` chooses tracks without immediate repeats; and `PlaybackController` serializes selections, cancels stale loads on pause, and avoids duplicate playback. A root `MusicPlaybackProvider` keeps the single player alive across route changes, follows app-state interruptions, and lets game screens observe the selected soundtrack. `useMusicPlayback` applies persisted volume and background-music settings. `collectibleEvents.ts` maps snake growth to typed food/music events; the game screen shows current track artwork and collectible count without adding playback dependencies to the game engine. Spotify playback is disabled by policy. A theme layer will expose semantic colors and mode-specific visual tokens.

Provider permissions and the Spotify boundary are detailed in [`src/music/PROVIDER_POLICY.md`](src/music/PROVIDER_POLICY.md).

## State and persistence

Zustand stores under `src/stores/` hold game configuration, player profile, and settings. `src/storage/zustandStorage.ts` persists JSON state in the shared SQLite `app_preferences` table. `src/storage/database.ts` owns database initialization and runs ordered, transactional schema migrations from `src/storage/migrations.ts` using SQLite `user_version`. Version 1 creates `game_sessions` and `app_preferences`; version 2 adds duration and collection counters to sessions and a mode/date index. Existing version 0 installations upgrade from the current tables without recreating or deleting user data. `src/storage/stats.ts` records each completed run with mode, score, elapsed duration, food count, and soundtrack-linked collectible count, and reads the five latest session records. `sessionRecord.ts` validates values before building a parameterized insert. Legacy rows keep their score and use safe zero defaults for the new columns; cross-mode summaries use a score-based food estimate only for legacy rows without a stored food count. `src/progression/achievementRules.ts` derives five achievements and skin/theme rewards from session totals; `achievementStore.ts` syncs them idempotently after a completed run. `src/storage/progression.ts` reads earned achievements and cosmetic rewards as a profile snapshot. The profile exposes earned skins and themes, achievement progress, and summary totals; game setup disables locked skins. Selected skin and optional theme override live in the persisted game configuration store, while the default soundtrack-linked theme remains available when no override is selected.

## Design system

`src/theme/tokens.ts` defines the shared color, type, spacing, radius, elevation, animation, and layout tokens. Shared primitives such as buttons, logo, stats, mode card, ambient background, and settings toggle live under `src/components/`.

`src/theme/musicThemes.ts` defines six deterministic palettes linked to catalogue theme IDs; UI/gameplay mapping and transitions are implemented in later Phase 5 tasks.

## Startup and splash

The native splash uses the shared dark background. `app/_layout.tsx` keeps it visible until local storage preparation completes (or fails), then the Reanimated overlay reveals the Snakeify mark and fades into the first route. The transition does not wait on a separate fake loading timer.

## Home screen

`src/screens/HomeScreen.tsx` composes the logo, mode cards, stat cards, recent run list, snake trail illustration, and primary action. It receives statistics and recent runs from SQLite, mode selection from the persisted game configuration store, and a player initial from the profile store.

## Navigation routes

- `/` — Home tab.
- `/stats` — Statistics aggregates and recent sessions from SQLite.
- `/profile` — Local player name, game summaries, available skin presets, and settings shortcut.
- `/setup` — Persisted mode, difficulty, skin, and audio preference configuration.
- `/game` — Existing Classic game engine screen; other modes are unavailable until their rules are implemented.
- `/music` — Searchable local demo catalogue and mood filters; selections persist in game configuration. Audio preview stays unavailable until licensed recordings are included.
- `/settings` — SQLite-persisted sound, background music, vibration, and visual effects preferences.


## Music providers and Spotify boundary

The game integrates only through a provider-independent music interface. The default catalogue and playback must use original or properly licensed local demo assets; no sample metadata should be represented as a Spotify catalogue. Spotify gameplay integration is disabled: Spotify's Developer Policy prohibits creating games and prohibits synchronizing sound recordings with visual media. Any future authorized provider must remain separate from the game engine, use approved OAuth/token handling, and be reviewed against the then-current policy before implementation. No Spotify connection screen or playback claim is part of the app. See the [Spotify Developer Policy](https://developer.spotify.com/policy).
