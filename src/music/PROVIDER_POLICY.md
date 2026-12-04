# Music provider boundary

Snakeify uses its bundled original local catalogue by default. A recording may be added only when Snakeify created it or its license explicitly allows the intended in-game playback and distribution. Catalogue metadata and audio recording provenance remain separate.

`MusicProvider` is an app-side playback abstraction. A future remote provider must be independently authorized for game use, follow that provider's current developer terms, use approved OAuth/token storage, and avoid sending credentials to the game engine or UI. A generic provider interface is not evidence that any third-party catalogue is authorized.

Spotify gameplay playback and audiovisual synchronization are intentionally disabled. Do not add a Spotify sign-in, catalogue lookup, playback, or track-sync flow to Snakeify. Reassess third-party integrations against their current official policies before proposing a provider.
