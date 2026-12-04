import * as SQLite from 'expo-sqlite';

export type GameStats = { bestScore: number; gamesPlayed: number };

let databasePromise: Promise<SQLite.SQLiteDatabase> | undefined;

async function getDatabase(): Promise<SQLite.SQLiteDatabase> {
  if (!databasePromise) {
    databasePromise = SQLite.openDatabaseAsync('snakeify.db').then(async (database) => {
      await database.execAsync(`
        CREATE TABLE IF NOT EXISTS game_sessions (
          id INTEGER PRIMARY KEY NOT NULL,
          mode TEXT NOT NULL,
          score INTEGER NOT NULL CHECK (score >= 0),
          played_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
        );
        CREATE INDEX IF NOT EXISTS game_sessions_mode_score_idx
          ON game_sessions(mode, score DESC);
      `);
      return database;
    });
  }
  return databasePromise;
}

export async function readGameStats(): Promise<GameStats> {
  const database = await getDatabase();
  const row = await database.getFirstAsync<GameStats>(
    `SELECT COALESCE(MAX(score), 0) AS bestScore, COUNT(*) AS gamesPlayed
     FROM game_sessions WHERE mode = ?`,
    'classic',
  );
  return row ?? { bestScore: 0, gamesPlayed: 0 };
}

export async function saveGameResult(score: number): Promise<void> {
  const database = await getDatabase();
  await database.runAsync('INSERT INTO game_sessions (mode, score) VALUES (?, ?)', 'classic', score);
}
