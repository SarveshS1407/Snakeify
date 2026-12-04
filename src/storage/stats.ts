import { openAppDatabase } from './database';
import { buildSessionInsert, type GameSessionInput } from './sessionRecord';
import { syncAchievementUnlocks } from './progression';

export type RecentGame = { id: number; mode: string; score: number; durationMs: number; foodCollected: number; tracksCollected: number; playedAt: string };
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
            COALESCE(SUM(CASE WHEN food_collected = 0 AND score > 0 THEN CAST(score / 10 AS INTEGER) ELSE food_collected END), 0) AS foodCollected,
            CASE WHEN COUNT(*) > 0 THEN 'Classic' ELSE NULL END AS bestMode
     FROM game_sessions WHERE mode = ?`,
    'classic',
  );
  const recentGames = await database.getAllAsync<RecentGame>(
    `SELECT id, mode, score, duration_ms AS durationMs,
            food_collected AS foodCollected, tracks_collected AS tracksCollected,
            played_at AS playedAt
     FROM game_sessions ORDER BY played_at DESC, id DESC LIMIT 5`,
  );
  return { ...(row ?? EMPTY_GAME_STATS), recentGames };
}

export async function saveGameResult(session: GameSessionInput): Promise<void> {
  const database = await openAppDatabase();
  const insert = buildSessionInsert(session);
  await database.runAsync(insert.sql, ...insert.params);
  try {
    await syncAchievementUnlocks(database);
  } catch (error) {
    console.warn('Could not update achievement unlocks.', error);
  }
}
