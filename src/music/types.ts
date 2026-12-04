import type { AudioSource } from 'expo-audio';
import type { TrackMetadata } from './catalogue.ts';

export type PlaybackPhase = 'idle' | 'loading' | 'ready' | 'playing' | 'paused' | 'error';

export type PlaybackSnapshot = {
  phase: PlaybackPhase;
  track: TrackMetadata | null;
  currentTime: number;
  duration: number;
  volume: number;
  error: string | null;
};

export type LocalTrackSource = AudioSource;

export interface MusicProvider {
  getSnapshot(): PlaybackSnapshot;
  subscribe(listener: (snapshot: PlaybackSnapshot) => void): () => void;
  load(track: TrackMetadata): Promise<void>;
  play(): void;
  pause(): void;
  resume(): void;
  stop(): Promise<void>;
  seekTo(seconds: number): Promise<void>;
  setVolume(volume: number): void;
  dispose(): void;
}
