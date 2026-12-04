import assert from 'node:assert/strict';
import test from 'node:test';
import { CURRENT_SCHEMA_VERSION, migrateDatabase, type MigrationDatabase } from './migrations.ts';

class FakeMigrationDatabase implements MigrationDatabase {
  version = 0;
  statements: string[] = [];
  failOnAchievementTable = false;

  async getFirstAsync<T>(): Promise<T> {
    return { user_version: this.version } as T;
  }

  async execAsync(source: string): Promise<void> {
    this.statements.push(source);
    if (this.failOnAchievementTable && source.includes('CREATE TABLE IF NOT EXISTS achievements')) {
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
  assert.equal(database.statements.length, 3);
  assert.match(database.statements[0] ?? '', /CREATE TABLE IF NOT EXISTS game_sessions/);
  assert.match(database.statements[1] ?? '', /ADD COLUMN duration_ms/);
  assert.match(database.statements[1] ?? '', /ADD COLUMN tracks_collected/);
  assert.match(database.statements[2] ?? '', /CREATE TABLE IF NOT EXISTS achievements/);
  assert.match(database.statements[2] ?? '', /CREATE TABLE IF NOT EXISTS unlocked_items/);
});

test('migration runner upgrades legacy databases and skips current schemas', async () => {
  const database = new FakeMigrationDatabase();
  database.version = 1;
  await migrateDatabase(database);
  assert.equal(database.version, CURRENT_SCHEMA_VERSION);
  assert.equal(database.statements.length, 2);
  await migrateDatabase(database);
  assert.equal(database.statements.length, 2);
});

test('failed migration rolls back without advancing the version and can retry', async () => {
  const database = new FakeMigrationDatabase();
  await migrateDatabase(database);
  database.version = 2;
  database.failOnAchievementTable = true;
  await assert.rejects(migrateDatabase(database), /migration failed/);
  assert.equal(database.version, 2);
  assert.equal(database.statements.at(-1), 'ROLLBACK;');
  database.failOnAchievementTable = false;
  await migrateDatabase(database);
  assert.equal(database.version, CURRENT_SCHEMA_VERSION);
});
