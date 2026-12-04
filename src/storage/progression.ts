import type { SQLiteDatabase } from 'expo-sqlite';
import { openAppDatabase } from './database';
import { persistQualifiedAchievements, readStoredUnlocks, type AchievementDatabase, type ProgressionSnapshot } from '../progression/achievementStore';

export type { ProgressionSnapshot } from '../progression/achievementStore';

type ProgressionDatabase = Pick<SQLiteDatabase, 'getFirstAsync' | 'getAllAsync' | 'runAsync'>;

export async function syncAchievementUnlocks(database?: ProgressionDatabase): Promise<void> {
  const connection = database ?? await openAppDatabase();
  await persistQualifiedAchievements(connection as AchievementDatabase);
}

export async function readProgressionSnapshot(database?: ProgressionDatabase): Promise<ProgressionSnapshot> {
  const connection = database ?? await openAppDatabase();
  return readStoredUnlocks(connection as AchievementDatabase);
}
