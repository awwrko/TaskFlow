import SQLite from 'react-native-sqlite-storage';

type ResultSet = {rows: {length: number; item: (index: number) => unknown}};
type CallbackDatabase = {
  executeSql: (sql: string, params: unknown[], success: (result: ResultSet) => void, error: (error: Error) => boolean) => void;
  sqlBatch: (statements: Array<[string, unknown[]]>, success: () => void, error: (error: Error) => void) => void;
};

// The package's Promise mode uses an async transaction callback internally. Disable it and
// adapt its stable callback API ourselves to prevent "transaction already finalized" errors.
SQLite.enablePromise(false);
const DB_NAME = 'taskflow.db';
let database: CallbackDatabase | undefined;

export async function db(): Promise<CallbackDatabase> {
  if (database) return database;
  database = await new Promise<CallbackDatabase>((resolve, reject) => {
    SQLite.openDatabase({name: DB_NAME, location: 'default'}, database => resolve(database as CallbackDatabase), reject);
  });
  return database;
}

export async function query(sql: string, params: unknown[] = []): Promise<ResultSet> {
  const connection = await db();
  return new Promise((resolve, reject) => {
    connection.executeSql(sql, params, resolve, error => {
      reject(error);
      return false;
    });
  });
}

export async function batch(statements: Array<[string, unknown[]]>): Promise<void> {
  const connection = await db();
  return new Promise((resolve, reject) => connection.sqlBatch(statements, resolve, reject));
}

export async function initializeDatabase(): Promise<void> {
  await batch([
    ['PRAGMA foreign_keys = ON', []],
    [`CREATE TABLE IF NOT EXISTS tasks (id TEXT PRIMARY KEY NOT NULL, user_id TEXT NOT NULL, title TEXT NOT NULL, description TEXT, completed INTEGER NOT NULL, due_date INTEGER, reminder_enabled INTEGER NOT NULL, reminder_date INTEGER, created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL, deleted INTEGER NOT NULL DEFAULT 0, sync_status TEXT NOT NULL)`, []],
    ['CREATE INDEX IF NOT EXISTS idx_tasks_user_updated ON tasks(user_id, updated_at DESC)', []],
    [`CREATE TABLE IF NOT EXISTS sync_queue (id TEXT PRIMARY KEY NOT NULL, task_id TEXT NOT NULL, user_id TEXT NOT NULL, operation TEXT NOT NULL, payload TEXT NOT NULL, created_at INTEGER NOT NULL, attempts INTEGER NOT NULL DEFAULT 0)`, []],
  ]);
}
