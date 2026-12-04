import type { GameState } from '../game/engine.ts';

export type MusicCollectibleEvent = {
  collectionNumber: number;
  trackId: string | null;
  score: number;
};

export function createMusicCollectibleEvent(
  previous: GameState,
  current: GameState,
  trackId: string | null,
): MusicCollectibleEvent | null {
  if (current.snake.length <= previous.snake.length) return null;
  return {
    collectionNumber: current.snake.length - 3,
    trackId,
    score: current.score,
  };
}
