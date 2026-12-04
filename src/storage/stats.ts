import { openAppDatabase } from './database';

export type GameStats = { bestScore: number; gamesPlayed: number };

export async function readGameStats(): Promise<GameStats> {
  const database = await openAppDatabase();
  const row = await database.getFirstAsync<GameStats>(
    `SELECT COALESCE(MAX(score), 0) AS bestScore, COUNT(*) AS gamesPlayed
     FROM game_sessions WHERE mode = ?`,
    'classic',
  );
  return row ?? { bestScore: 0, gamesPlayed: 0 };
}

export async function saveGameResult(score: number): Promise<void> {
  const database = await openAppDatabase();
  await database.runAsync('INSERT INTO game_sessions (mode, score) VALUES (?, ?)', 'classic', score);
}
