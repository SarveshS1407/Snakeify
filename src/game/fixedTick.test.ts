import assert from 'node:assert/strict';
import test from 'node:test';
import { advanceFixedTicks, MAX_CATCH_UP_TICKS } from './fixedTick.ts';

test('fixed tick scheduler accumulates frame time until a complete tick is available', () => {
  assert.deepEqual(advanceFixedTicks(90, 0, 160), { tickCount: 0, remainderMs: 90 });
  assert.deepEqual(advanceFixedTicks(70, 90, 160), { tickCount: 1, remainderMs: 0 });
});

test('fixed tick scheduler emits multiple deterministic steps for a delayed frame', () => {
  assert.deepEqual(advanceFixedTicks(500, 20, 160), { tickCount: 3, remainderMs: 40 });
});

test('fixed tick scheduler caps catch-up and drops excessive backlog', () => {
  assert.deepEqual(advanceFixedTicks(2000, 0, 100), { tickCount: MAX_CATCH_UP_TICKS, remainderMs: 0 });
});

test('fixed tick scheduler ignores invalid elapsed values and rejects invalid configuration', () => {
  assert.deepEqual(advanceFixedTicks(Number.NaN, -5, 160), { tickCount: 0, remainderMs: 0 });
  assert.throws(() => advanceFixedTicks(1, 0, 0), RangeError);
  assert.throws(() => advanceFixedTicks(1, 0, 160, 0), RangeError);
});
