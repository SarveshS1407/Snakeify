export type MigrationDatabase = {
  getFirstAsync<T>(source: string): Promise<T | null | undefined>;
  execAsync(source: string): Promise<void>;
};

type Migration = { version: number; sql: string };

const migrations: Migration[] = [
  {
    version: 1,
    sql: `
      CREATE TABLE IF NOT EXISTS game_sessions (
        id INTEGER PRIMARY KEY NOT NULL,
        mode TEXT NOT NULL,
        score INTEGER NOT NULL CHECK (score >= 0),
        played_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
      );
      CREATE INDEX IF NOT EXISTS game_sessions_mode_score_idx
        ON game_sessions(mode, score DESC);
      CREATE TABLE IF NOT EXISTS app_preferences (
        key TEXT PRIMARY KEY NOT NULL,
        value TEXT NOT NULL,
        updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
      );
    `,
  },
  {
    version: 2,
    sql: `
      ALTER TABLE game_sessions ADD COLUMN duration_ms INTEGER NOT NULL DEFAULT 0 CHECK (duration_ms >= 0);
      ALTER TABLE game_sessions ADD COLUMN food_collected INTEGER NOT NULL DEFAULT 0 CHECK (food_collected >= 0);
      ALTER TABLE game_sessions ADD COLUMN tracks_collected INTEGER NOT NULL DEFAULT 0 CHECK (tracks_collected >= 0);
      CREATE INDEX IF NOT EXISTS game_sessions_mode_played_idx
        ON game_sessions(mode, played_at DESC, id DESC);
    `,
  },
  {
    version: 3,
    sql: `
      CREATE TABLE IF NOT EXISTS achievements (
        id TEXT PRIMARY KEY NOT NULL,
        unlocked_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
      );
      CREATE TABLE IF NOT EXISTS unlocked_items (
        id TEXT PRIMARY KEY NOT NULL,
        kind TEXT NOT NULL CHECK (kind IN ('skin', 'theme')),
        unlocked_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
      );
    `,
  },
];

export const CURRENT_SCHEMA_VERSION = migrations.at(-1)?.version ?? 0;

export async function migrateDatabase(database: MigrationDatabase): Promise<void> {
  const row = await database.getFirstAsync<{ user_version: number }>('PRAGMA user_version');
  let version = row?.user_version ?? 0;

  for (const migration of migrations) {
    if (migration.version <= version) continue;
    try {
      await database.execAsync(`BEGIN IMMEDIATE;\n${migration.sql}\nPRAGMA user_version = ${migration.version};\nCOMMIT;`);
      version = migration.version;
    } catch (error) {
      await database.execAsync('ROLLBACK;').catch(() => undefined);
      throw error;
    }
  }
}
