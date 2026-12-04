import type { Difficulty, GameMode } from './engine';
import { getTickDurationMs } from './difficulty.ts';
import { getPulseSpeedMultiplier, type PulseState } from './pulse.ts';

export const OVERDRIVE_SPEED_MULTIPLIER = 0.78;
export const MIN_MODE_TICK_DURATION_MS = 55;

export function getModeTickDurationMs(mode: GameMode, difficulty: Difficulty, score: number, pulse: PulseState | null): number {
  const baseDuration = getTickDurationMs(difficulty, score);
  const eventMultiplier = mode === 'pulse' ? getPulseSpeedMultiplier(pulse) : 1;
  const modeMultiplier = mode === 'overdrive' ? OVERDRIVE_SPEED_MULTIPLIER : 1;
  return Math.max(MIN_MODE_TICK_DURATION_MS, Math.round(baseDuration * modeMultiplier * eventMultiplier));
}
