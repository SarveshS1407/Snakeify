import assert from 'node:assert/strict';
import test from 'node:test';
import { getTickDurationMs } from './difficulty.ts';

test('difficulty starts at the selected base pace', () => {
  assert.equal(getTickDurationMs('easy', 0), 230);
  assert.equal(getTickDurationMs('normal', 0), 160);
  assert.equal(getTickDurationMs('hard', 0), 105);
});

test('score milestones gradually increase the simulation speed', () => {
  assert.equal(getTickDurationMs('normal', 49), 160);
  assert.equal(getTickDurationMs('normal', 50), 152);
  assert.equal(getTickDurationMs('normal', 100), 144);
});

test('difficulty progression respects a minimum tick duration', () => {
  assert.equal(getTickDurationMs('hard', 10000), 70);
  assert.equal(getTickDurationMs('easy', Number.NaN), 230);
});
