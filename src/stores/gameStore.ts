import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { Difficulty, GameMode } from '../game/engine';
import type { MusicTheme } from '../music/catalogue';
import { sqliteStateStorage } from '../storage/zustandStorage';

export type { Difficulty, GameMode } from '../game/engine';
export type SnakeSkin = 'classic-green' | 'emerald-glow' | 'shadow' | 'aurora-skin' | 'coral-skin' | 'prism-skin';

type GameConfigStore = {
  mode: GameMode;
  difficulty: Difficulty;
  skin: SnakeSkin;
  selectedTrackId: string | null;
  selectedTheme: MusicTheme | null;
  hydrated: boolean;
  setMode: (mode: GameMode) => void;
  setDifficulty: (difficulty: Difficulty) => void;
  setSkin: (skin: SnakeSkin) => void;
  setSelectedTrackId: (trackId: string | null) => void;
  setSelectedTheme: (theme: MusicTheme | null) => void;
  setHydrated: (hydrated: boolean) => void;
};

export const useGameStore = create<GameConfigStore>()(persist(
  (set) => ({
    mode: 'classic',
    difficulty: 'normal',
    skin: 'classic-green',
    selectedTrackId: null,
    selectedTheme: null,
    hydrated: false,
    setMode: (mode) => set({ mode }),
    setDifficulty: (difficulty) => set({ difficulty }),
    setSkin: (skin) => set({ skin }),
    setSelectedTrackId: (selectedTrackId) => set({ selectedTrackId }),
    setSelectedTheme: (selectedTheme) => set({ selectedTheme }),
    setHydrated: (hydrated) => set({ hydrated }),
  }),
  {
    name: 'snakeify-game-config-v1',
    storage: createJSONStorage(() => sqliteStateStorage),
    onRehydrateStorage: () => (state) => state?.setHydrated(true),
  },
));
