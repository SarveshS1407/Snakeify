import assert from 'node:assert/strict';
import test from 'node:test';
import { createGame, step } from './engine.ts';
import { advancePulseState, createPulseState, getPulseEvent, getPulseScoreMultiplier, getPulseSpeedMultiplier } from './pulse.ts';

test('Pulse events follow deterministic windows and cycle through four event types', () => {
  assert.equal(getPulseEvent(0), null);
  assert.deepEqual(getPulseEvent(1), { kind: 'surge', ticksRemaining: 12 });
  assert.deepEqual(getPulseEvent(12), { kind: 'surge', ticksRemaining: 1 });
  assert.equal(getPulseEvent(13), null);
  assert.equal(getPulseEvent(41)?.kind, 'double-score');
  assert.equal(getPulseEvent(81)?.kind, 'golden-food');
  assert.equal(getPulseEvent(121)?.kind, 'chill');
});

test('Pulse speed modifiers are bounded to their active event windows', () => {
  assert.equal(getPulseSpeedMultiplier({ tick: 1, combo: 0, comboExpiresAt: 0 }), 0.75);
  assert.equal(getPulseSpeedMultiplier({ tick: 13, combo: 0, comboExpiresAt: 0 }), 1);
  assert.equal(getPulseSpeedMultiplier({ tick: 121, combo: 0, comboExpiresAt: 0 }), 1.25);
  assert.equal(getPulseSpeedMultiplier(null), 1);
});

test('Pulse combos build inside the collection window and expire after inactivity', () => {
  const first = advancePulseState(createPulseState(), true);
  const second = advancePulseState(first, true);
  assert.equal(first.combo, 1);
  assert.equal(second.combo, 2);
  assert.equal(getPulseScoreMultiplier(second), 1.5);
  let expired = second;
  for (let index = 0; index < 13; index += 1) expired = advancePulseState(expired, false);
  assert.equal(expired.combo, 0);
});

test('Pulse double-score and golden-food collectibles affect engine scoring', () => {
  const pulseGame = createGame(() => 0, { mode: 'pulse' });
  assert.ok(pulseGame.pulse);

  const doubleScoreRun = {
    ...pulseGame,
    food: { x: 9, y: 9 },
    pulse: { tick: 40, combo: 0, comboExpiresAt: 0 },
  };
  assert.equal(step(doubleScoreRun, 'right', () => 0.99).score, 20);

  const goldenRun = {
    ...pulseGame,
    food: { x: 9, y: 9 },
    foodType: 'golden' as const,
    pulse: { tick: 81, combo: 0, comboExpiresAt: 0 },
  };
  assert.equal(step(goldenRun, 'right', () => 0.99).score, 30);
});

test('collecting food during a Pulse run increases and applies the combo score', () => {
  const initial = { ...createGame(() => 0, { mode: 'pulse' }), food: { x: 9, y: 9 } };
  const first = step(initial, 'right', () => 0.99);
  assert.equal(first.score, 10);
  assert.equal(first.pulse?.combo, 1);
  const second = step({ ...first, food: { x: 10, y: 9 } }, 'right', () => 0.99);
  assert.equal(second.score, 25);
  assert.equal(second.pulse?.combo, 2);
});
