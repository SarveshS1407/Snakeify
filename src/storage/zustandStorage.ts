import type { StateStorage } from 'zustand/middleware';
import { openAppDatabase } from './database';

export const sqliteStateStorage: StateStorage = {
  getItem: async (name) => {
    const database = await openAppDatabase();
    const row = await database.getFirstAsync<{ value: string }>(
      'SELECT value FROM app_preferences WHERE key = ?',
      name,
    );
    return row?.value ?? null;
  },
  setItem: async (name, value) => {
    const database = await openAppDatabase();
    await database.runAsync(
      `INSERT INTO app_preferences (key, value, updated_at) VALUES (?, ?, CURRENT_TIMESTAMP)
       ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = CURRENT_TIMESTAMP`,
      name,
      value,
    );
  },
  removeItem: async (name) => {
    const database = await openAppDatabase();
    await database.runAsync('DELETE FROM app_preferences WHERE key = ?', name);
  },
};
