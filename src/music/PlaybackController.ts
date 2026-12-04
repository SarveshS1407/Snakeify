import type { TrackMetadata } from './catalogue.ts';
import type { MusicProvider } from './types.ts';
import { MusicQueueManager } from './MusicQueueManager.ts';

export class PlaybackController {
  private generation = 0;
  private pending: Promise<void> = Promise.resolve();
  private volume = 0.7;
  private readonly provider: MusicProvider;
  private readonly queue: MusicQueueManager;

  constructor(provider: MusicProvider, queue: MusicQueueManager) {
    this.provider = provider;
    this.queue = queue;
  }

  getSnapshot() {
    return this.provider.getSnapshot();
  }

  subscribe(listener: Parameters<MusicProvider['subscribe']>[0]): () => void {
    return this.provider.subscribe(listener);
  }

  async playTrack(track: TrackMetadata): Promise<void> {
    const generation = ++this.generation;
    this.queue.remember(track);
    this.pending = this.pending.catch(() => undefined).then(async () => {
      if (generation !== this.generation) return;
      await this.provider.load(track);
      if (generation !== this.generation) return;
      this.provider.setVolume(this.volume);
      this.provider.play();
    });
    return this.pending;
  }

  async next(): Promise<TrackMetadata | null> {
    const current = this.provider.getSnapshot().track;
    const track = this.queue.next(current?.id);
    if (!track) return null;
    await this.playTrack(track);
    return track;
  }

  async previous(): Promise<TrackMetadata | null> {
    const current = this.provider.getSnapshot().track;
    const track = this.queue.previous(current?.id);
    if (!track) return null;
    await this.playTrack(track);
    return track;
  }

  pause(): void {
    ++this.generation;
    this.provider.pause();
  }

  resume(): void {
    this.provider.resume();
  }

  seekTo(seconds: number): Promise<void> {
    return this.provider.seekTo(seconds);
  }

  async stop(): Promise<void> {
    ++this.generation;
    this.pending = this.pending.catch(() => undefined).then(() => this.provider.stop());
    return this.pending;
  }

  setVolume(volume: number): void {
    this.volume = Math.min(1, Math.max(0, Number.isFinite(volume) ? volume : 0));
    this.provider.setVolume(this.volume);
  }

  async dispose(): Promise<void> {
    ++this.generation;
    this.pending = this.pending.catch(() => undefined).then(() => this.provider.stop());
    try {
      await this.pending;
    } finally {
      this.provider.dispose();
    }
  }
}
