import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { AppState } from 'react-native';
import { musicCatalogue } from './catalogue';
import { LocalMusicProvider } from './LocalMusicProvider';
import { MusicQueueManager } from './MusicQueueManager';
import { PlaybackController } from './PlaybackController';
import type { PlaybackSnapshot } from './types';

type MusicPlaybackContextValue = {
  controller: PlaybackController;
  snapshot: PlaybackSnapshot;
  error: string | null;
  setError: (error: string | null) => void;
};

const MusicPlaybackContext = createContext<MusicPlaybackContextValue | null>(null);

export function MusicPlaybackProvider({ children }: { children: ReactNode }) {
  const [controller] = useState(() => new PlaybackController(new LocalMusicProvider(), new MusicQueueManager(musicCatalogue)));
  const [snapshot, setSnapshot] = useState<PlaybackSnapshot>(() => controller.getSnapshot());
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = controller.subscribe(setSnapshot);
    const appStateListener = AppState.addEventListener('change', (state) => {
      if (state !== 'active') controller.pause();
    });
    return () => {
      appStateListener.remove();
      unsubscribe();
      void controller.dispose().catch(() => undefined);
    };
  }, [controller]);

  return <MusicPlaybackContext.Provider value={{ controller, snapshot, error, setError }}>{children}</MusicPlaybackContext.Provider>;
}

export function useMusicPlaybackContext(): MusicPlaybackContextValue {
  const context = useContext(MusicPlaybackContext);
  if (!context) throw new Error('MusicPlaybackProvider is missing from the app root.');
  return context;
}
