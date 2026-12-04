import { openAppDatabase } from './database';
import { buildSessionInsert, type GameSessionInput } from './sessionRecord';
import { syncAchievementUnlocks } from './progression';
import { gameStatsQuery, recentGamesQuery } from './statsQueries';

export type RecentGame = { id: number; mode: string; score: number; durationMs: number; foodCollected: number; tracksCollected: number; playedAt: string };
export type GameStats = {
  bestScore: number;
  gamesPlayed: number;
  foodCollected: number;
  totalPlaytimeMs: number;
  tracksCollected: number;
  bestMode: string | null;
  recentGames: RecentGame[];
};

export const EMPTY_GAME_STATS: GameStats = {
  bestScore: 0,
  gamesPlayed: 0,
  foodCollected: 0,
  totalPlaytimeMs: 0,
  tracksCollected: 0,
  bestMode: null,
  recentGames: [],
};

export async function readGameStats(): Promise<GameStats> {
  const database = await openAppDatabase();
  const row = await database.getFirstAsync<GameStats>(gameStatsQuery);
  const recentGames = await database.getAllAsync<RecentGame>(recentGamesQuery);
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
