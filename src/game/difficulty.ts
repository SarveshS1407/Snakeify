import type { Difficulty } from '../stores/gameStore';

const startingTickDuration: Record<Difficulty, number> = { easy: 230, normal: 160, hard: 105 };
const scoreStep = 50;
const speedStepMs = 8;
const minimumTickDuration = 70;

export function getTickDurationMs(difficulty: Difficulty, score: number): number {
  const safeScore = Number.isFinite(score) ? Math.max(0, score) : 0;
  const progressionSteps = Math.floor(safeScore / scoreStep);
  return Math.max(minimumTickDuration, startingTickDuration[difficulty] - (progressionSteps * speedStepMs));
}
