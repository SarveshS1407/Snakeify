import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { sqliteStateStorage } from '../storage/zustandStorage';

type ProfileStore = {
  displayName: string;
  avatarSeed: number;
  hydrated: boolean;
  setDisplayName: (displayName: string) => void;
  setAvatarSeed: (avatarSeed: number) => void;
  setHydrated: (hydrated: boolean) => void;
};

export const useProfileStore = create<ProfileStore>()(persist(
  (set) => ({
    displayName: 'Player',
    avatarSeed: 1,
    hydrated: false,
    setDisplayName: (displayName) => set({ displayName: displayName.trim() || 'Player' }),
    setAvatarSeed: (avatarSeed) => set({ avatarSeed: Math.max(1, Math.trunc(avatarSeed)) }),
    setHydrated: (hydrated) => set({ hydrated }),
  }),
  {
    name: 'snakeify-profile-v1',
    storage: createJSONStorage(() => sqliteStateStorage),
    onRehydrateStorage: () => (state) => state?.setHydrated(true),
  },
));
