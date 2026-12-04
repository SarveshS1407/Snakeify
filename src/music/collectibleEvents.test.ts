import assert from 'node:assert/strict';
import test from 'node:test';
import { createGame, step } from '../game/engine.ts';
import { createMusicCollectibleEvent } from './collectibleEvents.ts';

test('food collection creates a soundtrack event with count, track, and score', () => {
  const initial = { ...createGame(() => 0), food: { x: 9, y: 9 } };
  const collected = step(initial, 'right');
  assert.deepEqual(createMusicCollectibleEvent(initial, collected, 'demo-04'), {
    collectionNumber: 1,
    trackId: 'demo-04',
    score: 10,
  });
});

test('movement and collision without food do not create a collectible event', () => {
  const initial = createGame(() => 0);
  const moved = step(initial, 'right');
  const collided = step(initial, 'left');
  assert.equal(createMusicCollectibleEvent(initial, moved, null), null);
  assert.equal(createMusicCollectibleEvent(initial, collided, null), null);
});
