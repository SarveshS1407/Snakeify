import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { sqliteStateStorage } from '../storage/zustandStorage';

type SettingsStore = {
  soundEffects: boolean;
  backgroundMusic: boolean;
  vibration: boolean;
  visualEffects: boolean;
  musicVolume: number;
  controlSensitivity: number;
  hydrated: boolean;
  setSoundEffects: (enabled: boolean) => void;
  setBackgroundMusic: (enabled: boolean) => void;
  setVibration: (enabled: boolean) => void;
  setVisualEffects: (enabled: boolean) => void;
  setMusicVolume: (volume: number) => void;
  setControlSensitivity: (sensitivity: number) => void;
  setHydrated: (hydrated: boolean) => void;
};

export const useSettingsStore = create<SettingsStore>()(persist(
  (set) => ({
    soundEffects: true,
    backgroundMusic: true,
    vibration: true,
    visualEffects: true,
    musicVolume: 0.7,
    controlSensitivity: 0.5,
    hydrated: false,
    setSoundEffects: (soundEffects) => set({ soundEffects }),
    setBackgroundMusic: (backgroundMusic) => set({ backgroundMusic }),
    setVibration: (vibration) => set({ vibration }),
    setVisualEffects: (visualEffects) => set({ visualEffects }),
    setMusicVolume: (musicVolume) => set({ musicVolume: Math.min(1, Math.max(0, musicVolume)) }),
    setControlSensitivity: (controlSensitivity) => set({ controlSensitivity: Math.min(1, Math.max(0, controlSensitivity)) }),
    setHydrated: (hydrated) => set({ hydrated }),
  }),
  {
    name: 'snakeify-settings-v1',
    storage: createJSONStorage(() => sqliteStateStorage),
    onRehydrateStorage: () => (state) => state?.setHydrated(true),
  },
));
