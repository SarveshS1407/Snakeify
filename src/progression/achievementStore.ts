import type { GameMode } from '../game/engine';
import { achievementDefinitions, evaluateAchievements, type AchievementId, type AchievementProgress, type UnlockableCosmetic } from './achievementRules.ts';

export type AchievementDatabase = {
  getFirstAsync<T>(source: string): Promise<T | null | undefined>;
  getAllAsync<T>(source: string): Promise<T[]>;
  runAsync(source: string, ...params: string[]): Promise<unknown>;
};

type SummaryRow = { gamesPlayed: number; bestScore: number; foodCollected: number; tracksCollected: number };
const gameModes: GameMode[] = ['classic', 'pulse', 'overdrive'];
const unlockableCosmetics: Map<string, UnlockableCosmetic> = new Map(achievementDefinitions.map((achievement) => [achievement.reward.id, achievement.reward]));

function isGameMode(value: string): value is GameMode {
  return gameModes.includes(value as GameMode);
}

export async function persistQualifiedAchievements(database: AchievementDatabase): Promise<void> {
  const summary = await database.getFirstAsync<SummaryRow>(
    `SELECT COUNT(*) AS gamesPlayed,
            COALESCE(MAX(score), 0) AS bestScore,
            COALESCE(SUM(CASE WHEN food_collected = 0 AND score > 0 THEN CAST(score / 10 AS INTEGER) ELSE food_collected END), 0) AS foodCollected,
            COALESCE(SUM(tracks_collected), 0) AS tracksCollected
     FROM game_sessions`,
  );
  const modeRows = await database.getAllAsync<{ mode: string }>('SELECT DISTINCT mode FROM game_sessions');
  const progress: AchievementProgress = {
    gamesPlayed: summary?.gamesPlayed ?? 0,
    bestScore: summary?.bestScore ?? 0,
    foodCollected: summary?.foodCollected ?? 0,
    tracksCollected: summary?.tracksCollected ?? 0,
    modesPlayed: modeRows.map((row) => row.mode).filter(isGameMode),
  };
  const unlocks = evaluateAchievements(progress);
  for (const id of unlocks.achievementIds) {
    await database.runAsync('INSERT OR IGNORE INTO achievements (id) VALUES (?)', id);
  }
  for (const reward of unlocks.rewards) {
    await database.runAsync('INSERT OR IGNORE INTO unlocked_items (id, kind) VALUES (?, ?)', reward.id, reward.kind);
  }
}

export type ProgressionSnapshot = { achievementIds: AchievementId[]; unlockedItems: UnlockableCosmetic[] };

export async function readStoredUnlocks(database: AchievementDatabase): Promise<ProgressionSnapshot> {
  const achievements = await database.getAllAsync<{ id: string }>('SELECT id FROM achievements ORDER BY unlocked_at, id');
  const items = await database.getAllAsync<{ id: string; kind: string }>('SELECT id, kind FROM unlocked_items ORDER BY unlocked_at, id');
  const knownAchievements = new Set(achievementDefinitions.map((achievement) => achievement.id));
  return {
    achievementIds: achievements.flatMap((row) => knownAchievements.has(row.id as AchievementId) ? [row.id as AchievementId] : []),
    unlockedItems: items.flatMap((row) => {
      const cosmetic = unlockableCosmetics.get(row.id);
      return cosmetic?.kind === row.kind ? [cosmetic] : [];
    }),
  };
}
