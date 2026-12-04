import assert from 'node:assert/strict';
import test from 'node:test';
import { persistQualifiedAchievements, readStoredUnlocks, type AchievementDatabase } from './achievementStore.ts';

class FakeAchievementDatabase implements AchievementDatabase {
  achievements = new Set<string>();
  items = new Map<string, string>();

  async getFirstAsync<T>(): Promise<T> {
    return { gamesPlayed: 12, bestScore: 350, foodCollected: 120, tracksCollected: 30 } as T;
  }

  async getAllAsync<T>(source: string): Promise<T[]> {
    if (source.includes('DISTINCT mode')) return [{ mode: 'classic' }, { mode: 'pulse' }, { mode: 'overdrive' }] as T[];
    if (source.includes('FROM achievements')) return Array.from(this.achievements).sort().map((id) => ({ id })) as T[];
    return Array.from(this.items).sort(([first], [second]) => first.localeCompare(second)).map(([id, kind]) => ({ id, kind })) as T[];
  }

  async runAsync(source: string, ...params: string[]): Promise<void> {
    if (source.includes('INTO achievements')) this.achievements.add(params[0] ?? '');
    else this.items.set(params[0] ?? '', params[1] ?? '');
  }
}

test('qualified achievements and cosmetic rewards persist idempotently', async () => {
  const database = new FakeAchievementDatabase();
  await persistQualifiedAchievements(database);
  assert.equal(database.achievements.size, 5);
  assert.equal(database.items.size, 5);
  await persistQualifiedAchievements(database);
  assert.equal(database.achievements.size, 5);
  assert.equal(database.items.size, 5);
  const snapshot = await readStoredUnlocks(database);
  assert.deepEqual(snapshot.achievementIds, ['first-run', 'food-century', 'high-score', 'mode-tour', 'soundtrack-collector']);
  assert.deepEqual(snapshot.unlockedItems.map((item) => item.id), ['aurora', 'aurora-skin', 'coral-skin', 'prism-skin', 'starlight']);
});

test('stored unlock reader ignores records unknown to this app version', async () => {
  const database = new FakeAchievementDatabase();
  database.achievements.add('future-achievement');
  database.items.set('future-cosmetic', 'skin');
  assert.deepEqual(await readStoredUnlocks(database), { achievementIds: [], unlockedItems: [] });
});
