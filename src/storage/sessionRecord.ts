import type { GameMode } from '../game/engine';

export type GameSessionInput = {
  mode: GameMode;
  score: number;
  durationMs: number;
  foodCollected: number;
  tracksCollected: number;
};

export type SessionInsert = {
  sql: string;
  params: readonly [GameMode, number, number, number, number];
};

export function buildSessionInsert(session: GameSessionInput): SessionInsert {
  const values = [session.score, session.durationMs, session.foodCollected, session.tracksCollected];
  if (values.some((value) => !Number.isSafeInteger(value) || value < 0)) {
    throw new RangeError('Game session values must be non-negative safe integers.');
  }
  return {
    sql: 'INSERT INTO game_sessions (mode, score, duration_ms, food_collected, tracks_collected) VALUES (?, ?, ?, ?, ?)',
    params: [session.mode, session.score, session.durationMs, session.foodCollected, session.tracksCollected],
  };
}
