import assert from 'node:assert/strict';
import test from 'node:test';
import { CURRENT_SCHEMA_VERSION, migrateDatabase, type MigrationDatabase } from './migrations.ts';

class FakeMigrationDatabase implements MigrationDatabase {
  version = 0;
  statements: string[] = [];
  failOnColumn = false;

  async getFirstAsync<T>(): Promise<T> {
    return { user_version: this.version } as T;
  }

  async execAsync(source: string): Promise<void> {
    this.statements.push(source);
    if (this.failOnColumn && source.includes('ALTER TABLE game_sessions')) {
      throw new Error('migration failed');
    }
    const nextVersion = source.match(/PRAGMA user_version = (\d+)/)?.[1];
    if (nextVersion) this.version = Number(nextVersion);
  }
}

test('fresh databases apply every versioned migration in order', async () => {
  const database = new FakeMigrationDatabase();
  await migrateDatabase(database);
  assert.equal(database.version, CURRENT_SCHEMA_VERSION);
  assert.equal(database.statements.length, 2);
  assert.match(database.statements[0] ?? '', /CREATE TABLE IF NOT EXISTS game_sessions/);
  assert.match(database.statements[1] ?? '', /ADD COLUMN duration_ms/);
  assert.match(database.statements[1] ?? '', /ADD COLUMN tracks_collected/);
});

test('migration runner upgrades legacy databases and skips current schemas', async () => {
  const database = new FakeMigrationDatabase();
  database.version = 1;
  await migrateDatabase(database);
  assert.equal(database.version, CURRENT_SCHEMA_VERSION);
  assert.equal(database.statements.length, 1);
  await migrateDatabase(database);
  assert.equal(database.statements.length, 1);
});

test('failed migration rolls back without advancing the version and can retry', async () => {
  const database = new FakeMigrationDatabase();
  await migrateDatabase(database);
  database.version = 1;
  database.failOnColumn = true;
  await assert.rejects(migrateDatabase(database), /migration failed/);
  assert.equal(database.version, 1);
  assert.equal(database.statements.at(-1), 'ROLLBACK;');
  database.failOnColumn = false;
  await migrateDatabase(database);
  assert.equal(database.version, CURRENT_SCHEMA_VERSION);
});
