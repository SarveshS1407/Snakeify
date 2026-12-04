# Changelog

## Unreleased

- Added an Expo Audio local provider boundary, playback queue/controller, missing-asset handling, and queue/controller tests.
- Added explicit creator and recording provenance to all 20 original Snakeify metadata entries.
- Added 20 original synthesized loop recordings and matching generated PNG cover art, plus a deterministic asset-generation script.
- Added catalogue play/pause, previous/next, seek, volume, playback progress, and app-background pause controls for local music.
- Kept the local player alive across route changes and linked food pickups to a reusable soundtrack/collectible HUD banner.
- Added isolated tests for missing track assets and documented authorized music-provider requirements.
- Added six deterministic theme palettes linked to catalogue theme identifiers.
- Initialized the Expo and TypeScript mobile app.
- Added the Snakeify dashboard and project setup documentation.
- Added playable Classic mode with grid movement, food, scoring, touch controls, and collision handling.
- Added SQLite persistence for game results and dashboard statistics.
- Added centralized design tokens and reusable foundation UI components.
- Added an animated Snakeify splash transition with app-readiness gating.
- Reworked the home screen with the Play hero, selectable game mode previews, and truthful empty statistics.
- Added Expo Router file-based navigation with Home, Statistics, and Profile tabs plus Setup and Settings stack routes.
- Added persisted game configuration, audio preferences, and player profile stores backed by SQLite preferences; setup now configures the existing playable Classic mode and routes into its game screen.
- Pulse and Overdrive remain unavailable in setup until their gameplay rules are implemented. Live setup interaction verification is blocked by a blank local browser preview.
- Replaced the statistics placeholder with SQLite-backed best score, games played, food count, best mode, and five recent runs; playtime remains explicitly unavailable until session duration is recorded.
- Statistics screen runtime verification is blocked by the same blank local browser preview.
- Replaced the profile preview with a local editable player name, real game summaries, available skin presets, and a settings shortcut; the home avatar now reflects the player's initial.
- Profile runtime verification is blocked by the same blank local browser preview.
- Added a settings screen with persistent sound, background music, vibration, and visual effects switches; preferences remain clearly separate from audio and haptic playback features still in development.
- Settings interaction verification is blocked by the same blank local browser preview.
- Expanded Home with the three most recent saved runs and a direct Settings shortcut in the header; the empty journey state remains clear for new players.
- Home runtime verification is blocked by the blank local browser preview.
- Added 20 original Snakeify demo catalogue entries with search, mood filters, selectable track cards, and persisted selection. No audio preview is claimed because demo recordings and artwork files are not yet included.
- Catalogue runtime verification is blocked by the blank local browser preview.
- Added a deterministic fixed-tick accumulator for Classic movement and moved the game loop to animation-frame timing with a five-step catch-up cap.
- Added Classic pause/resume controls, a resume overlay, and gradual score-based speed progression with a minimum tick duration.
- Pause/resume runtime verification is blocked by the blank local preview.
- Extended engine state with mode, obstacle, and score multiplier configuration; obstacles collide and exclude food, and a full board no longer places food on an occupied cell.
- Expanded deterministic engine tests for RNG bounds, tail-vacating turns, full-board completion, and repeatable seeded transitions.

- Gameplay now maps music-linked themes to the board, snake, food, collectible presentation, controls, and ambient glow.
- Gameplay theme changes now animate over 900 ms across the ambient backdrop, board, food, and score accent.
- Snake color transitions now follow the active music palette, and all six themes have automated contrast coverage.
- Added deterministic Pulse events, speed changes, combo scoring, golden collectibles, and an event status banner.
- Overdrive now starts faster, includes a safe obstacle layout, and awards 1.5× score.
- Pulse and Overdrive are now selectable from setup with mode-specific HUD information and obstacle rendering.
- SQLite now upgrades session storage through transactional, versioned migrations while preserving existing records.
- Completed runs now persist mode, score, duration, food collected, and soundtrack-linked collectibles.
- Added five achievement milestones with cosmetic skin/theme rewards saved in SQLite.
- Statistics now include all-mode bests, total playtime, food/music collectibles, and detailed recent runs.
# Unreleased

- Profile now shows all-mode progress, earned achievements, and unlocked cosmetic rewards. Players can select unlocked skins and themes, and game setup prevents selection of locked skins.
- Home refreshes its statistics preview whenever it regains focus.
