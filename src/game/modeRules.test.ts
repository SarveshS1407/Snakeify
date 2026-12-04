import assert from 'node:assert/strict';
import test from 'node:test';
import { getModeTickDurationMs } from './modeRules.ts';

test('Overdrive starts faster than Classic and keeps a strict floor', () => {
  assert.equal(getModeTickDurationMs('classic', 'normal', 0, null), 160);
  assert.equal(getModeTickDurationMs('overdrive', 'normal', 0, null), 125);
  assert.equal(getModeTickDurationMs('overdrive', 'hard', 10000, null), 55);
});

test('Pulse speed events affect Pulse runs without changing Classic timing', () => {
  const surge = { tick: 1, combo: 0, comboExpiresAt: 0 };
  const chill = { tick: 121, combo: 0, comboExpiresAt: 0 };
  assert.equal(getModeTickDurationMs('pulse', 'normal', 0, surge), 120);
  assert.equal(getModeTickDurationMs('pulse', 'normal', 0, chill), 200);
  assert.equal(getModeTickDurationMs('classic', 'normal', 0, surge), 160);
});
