import assert from 'node:assert/strict';
import test from 'node:test';
import { musicCatalogue } from './catalogue.ts';
import { MusicQueueManager } from './MusicQueueManager.ts';
import { PlaybackController } from './PlaybackController.ts';
import type { MusicProvider, PlaybackSnapshot } from './types.ts';

class FakeMusicProvider implements MusicProvider {
  private snapshot: PlaybackSnapshot = {
    phase: 'idle', track: null, currentTime: 0, duration: 0, volume: 0.7, error: null,
  };
  private listeners = new Set<(snapshot: PlaybackSnapshot) => void>();
  readonly calls: string[] = [];

  getSnapshot(): PlaybackSnapshot { return { ...this.snapshot }; }
  subscribe(listener: (snapshot: PlaybackSnapshot) => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }
  async load(track: (typeof musicCatalogue)[number]): Promise<void> {
    this.calls.push(`load:${track.id}`);
    this.snapshot = { ...this.snapshot, phase: 'ready', track, duration: track.durationSeconds };
  }
  play(): void { this.calls.push('play'); this.snapshot = { ...this.snapshot, phase: 'playing' }; }
  pause(): void { this.calls.push('pause'); this.snapshot = { ...this.snapshot, phase: 'paused' }; }
  resume(): void { this.calls.push('resume'); this.snapshot = { ...this.snapshot, phase: 'playing' }; }
  async stop(): Promise<void> { this.calls.push('stop'); this.snapshot = { ...this.snapshot, phase: 'ready', currentTime: 0 }; }
  async seekTo(seconds: number): Promise<void> { this.snapshot = { ...this.snapshot, currentTime: seconds }; }
  setVolume(volume: number): void { this.snapshot = { ...this.snapshot, volume }; }
  dispose(): void { this.calls.push('dispose'); }
}

test('queue handles empty input, cycles without immediate repeats, and resets on replacement', () => {
  const empty = new MusicQueueManager([]);
  assert.equal(empty.next(), null);
  const queue = new MusicQueueManager(musicCatalogue.slice(0, 4));
  const first = queue.next();
  assert.ok(first);
  const second = queue.next(first.id);
  assert.ok(second);
  assert.notEqual(second.id, first.id);
  queue.replace([musicCatalogue[5]]);
  assert.equal(queue.next()?.id, musicCatalogue[5].id);
});

test('controller serializes load before play, bounds volume, navigates, and disposes once', async () => {
  const provider = new FakeMusicProvider();
  const controller = new PlaybackController(provider, new MusicQueueManager(musicCatalogue.slice(0, 4)));
  controller.setVolume(3);
  assert.equal(provider.getSnapshot().volume, 1);
  await controller.playTrack(musicCatalogue[0]);
  assert.deepEqual(provider.calls.slice(0, 2), [`load:${musicCatalogue[0].id}`, 'play']);
  const next = await controller.next();
  assert.ok(next);
  assert.notEqual(next.id, musicCatalogue[0].id);
  controller.pause();
  controller.resume();
  await controller.stop();
  await controller.dispose();
  assert.equal(provider.calls.at(-1), 'dispose');
});

test('controller ignores stale queued selections when a newer selection arrives', async () => {
  const provider = new FakeMusicProvider();
  const controller = new PlaybackController(provider, new MusicQueueManager(musicCatalogue));
  await Promise.all([
    controller.playTrack(musicCatalogue[0]),
    controller.playTrack(musicCatalogue[1]),
  ]);
  assert.deepEqual(provider.calls, [`load:${musicCatalogue[1].id}`, 'play']);
});
