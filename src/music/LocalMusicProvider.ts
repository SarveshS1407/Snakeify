import { createAudioPlayer, setAudioModeAsync, type AudioPlayer, type AudioStatus } from 'expo-audio';
import type { TrackMetadata } from './catalogue.ts';
import type { MusicProvider, PlaybackSnapshot } from './types.ts';
import { getAudioAsset } from './assets.ts';

const initialSnapshot: PlaybackSnapshot = {
  phase: 'idle',
  track: null,
  currentTime: 0,
  duration: 0,
  volume: 0.7,
  error: null,
};

export class MissingTrackAssetError extends Error {
  constructor(trackId: string) {
    super(`No local audio asset is available for track ${trackId}.`);
    this.name = 'MissingTrackAssetError';
  }
}

export class LocalMusicProvider implements MusicProvider {
  private player: AudioPlayer | null = null;
  private playerSubscription: { remove: () => void } | null = null;
  private snapshot: PlaybackSnapshot = { ...initialSnapshot };
  private listeners = new Set<(snapshot: PlaybackSnapshot) => void>();

  getSnapshot(): PlaybackSnapshot {
    return { ...this.snapshot };
  }

  subscribe(listener: (snapshot: PlaybackSnapshot) => void): () => void {
    this.listeners.add(listener);
    listener(this.getSnapshot());
    return () => this.listeners.delete(listener);
  }

  async load(track: TrackMetadata): Promise<void> {
    const source = getAudioAsset(track.audioAsset);
    if (!source) {
      const error = new MissingTrackAssetError(track.id);
      this.publish({ ...this.snapshot, phase: 'error', track, error: error.message });
      throw error;
    }
    try {
      await setAudioModeAsync({ playsInSilentMode: true, shouldPlayInBackground: false });
      if (!this.player) {
        this.player = createAudioPlayer(source, { updateInterval: 250 });
        this.player.loop = true;
        this.player.volume = this.snapshot.volume;
        this.playerSubscription = this.player.addListener('playbackStatusUpdate', (status) => this.onStatus(status));
      } else {
        this.player.pause();
        this.player.replace(source);
      }
      this.publish({ phase: 'loading', track, currentTime: 0, duration: track.durationSeconds, volume: this.snapshot.volume, error: null });
    } catch (cause) {
      const message = cause instanceof Error ? cause.message : 'The local audio track could not be loaded.';
      this.publish({ ...this.snapshot, phase: 'error', track, error: message });
      throw cause;
    }
  }

  play(): void {
    if (!this.player || !this.snapshot.track) return;
    this.player.play();
    this.publish({ ...this.snapshot, phase: 'playing', error: null });
  }

  pause(): void {
    if (!this.player || !this.snapshot.track) return;
    this.player.pause();
    this.publish({ ...this.snapshot, phase: 'paused' });
  }

  resume(): void {
    this.play();
  }

  async stop(): Promise<void> {
    if (!this.player) return;
    this.player.pause();
    await this.player.seekTo(0);
    this.publish({ ...this.snapshot, phase: this.snapshot.track ? 'ready' : 'idle', currentTime: 0 });
  }

  async seekTo(seconds: number): Promise<void> {
    if (!this.player || !Number.isFinite(seconds)) return;
    await this.player.seekTo(Math.max(0, Math.min(this.snapshot.duration, seconds)));
  }

  setVolume(volume: number): void {
    const boundedVolume = Math.min(1, Math.max(0, Number.isFinite(volume) ? volume : 0));
    if (this.player) this.player.volume = boundedVolume;
    this.publish({ ...this.snapshot, volume: boundedVolume });
  }

  dispose(): void {
    this.playerSubscription?.remove();
    this.playerSubscription = null;
    this.player?.remove();
    this.player = null;
    this.publish({ ...initialSnapshot });
  }

  private onStatus(status: AudioStatus): void {
    this.publish({
      ...this.snapshot,
      phase: status.isLoaded ? (status.playing ? 'playing' : this.snapshot.phase === 'loading' ? 'ready' : 'paused') : 'loading',
      currentTime: status.currentTime,
      duration: status.duration || this.snapshot.duration,
    });
  }

  private publish(snapshot: PlaybackSnapshot): void {
    this.snapshot = snapshot;
    const copy = this.getSnapshot();
    this.listeners.forEach((listener) => listener(copy));
  }
}
