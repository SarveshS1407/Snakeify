import assert from 'node:assert/strict';
import test from 'node:test';
import { buildSessionInsert } from './sessionRecord.ts';

test('game session insert persists mode, score, duration, food, and track counts', () => {
  const insert = buildSessionInsert({ mode: 'pulse', score: 90, durationMs: 18250, foodCollected: 7, tracksCollected: 4 });
  assert.match(insert.sql, /mode, score, duration_ms, food_collected, tracks_collected/);
  assert.deepEqual(insert.params, ['pulse', 90, 18250, 7, 4]);
});

test('invalid session counters and scores are rejected before writing', () => {
  for (const field of ['score', 'durationMs', 'foodCollected', 'tracksCollected'] as const) {
    assert.throws(() => buildSessionInsert({
      mode: 'classic',
      score: 10,
      durationMs: 1000,
      foodCollected: 1,
      tracksCollected: 0,
      [field]: -1,
    }), RangeError);
  }
  assert.throws(() => buildSessionInsert({ mode: 'classic', score: 1.5, durationMs: 1000, foodCollected: 1, tracksCollected: 0 }), RangeError);
});
