import { openAppDatabase } from './database';

export type RecentGame = { id: number; mode: string; score: number; playedAt: string };
export type GameStats = {
  bestScore: number;
  gamesPlayed: number;
  foodCollected: number;
  bestMode: string | null;
  recentGames: RecentGame[];
};

export const EMPTY_GAME_STATS: GameStats = {
  bestScore: 0,
  gamesPlayed: 0,
  foodCollected: 0,
  bestMode: null,
  recentGames: [],
};

export async function readGameStats(): Promise<GameStats> {
  const database = await openAppDatabase();
  const row = await database.getFirstAsync<GameStats>(
    `SELECT COALESCE(MAX(score), 0) AS bestScore,
            COUNT(*) AS gamesPlayed,
            COALESCE(SUM(score / 10), 0) AS foodCollected,
            CASE WHEN COUNT(*) > 0 THEN 'Classic' ELSE NULL END AS bestMode
     FROM game_sessions WHERE mode = ?`,
    'classic',
  );
  const recentGames = await database.getAllAsync<RecentGame>(
    `SELECT id, mode, score, played_at AS playedAt
     FROM game_sessions ORDER BY played_at DESC, id DESC LIMIT 5`,
  );
  return { ...(row ?? EMPTY_GAME_STATS), recentGames };
}

export async function saveGameResult(score: number): Promise<void> {
  const database = await openAppDatabase();
  await database.runAsync('INSERT INTO game_sessions (mode, score) VALUES (?, ?)', 'classic', score);
}
