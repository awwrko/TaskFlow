import SQLite, {SQLiteDatabase} from 'react-native-sqlite-storage';
SQLite.enablePromise(true);
const DB_NAME = 'taskflow.db';
let database: SQLiteDatabase | undefined;
export async function db(): Promise<SQLiteDatabase> { database ??= await SQLite.openDatabase({name: DB_NAME, location: 'default'}); return database; }
export async function initializeDatabase(): Promise<void> {
  const connection = await db();
  await connection.executeSql('PRAGMA foreign_keys = ON');
  await connection.executeSql(`CREATE TABLE IF NOT EXISTS tasks (id TEXT PRIMARY KEY NOT NULL, user_id TEXT NOT NULL, title TEXT NOT NULL, description TEXT, completed INTEGER NOT NULL, due_date INTEGER, reminder_enabled INTEGER NOT NULL, reminder_date INTEGER, created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL, deleted INTEGER NOT NULL DEFAULT 0, sync_status TEXT NOT NULL)`);
  await connection.executeSql(`CREATE INDEX IF NOT EXISTS idx_tasks_user_updated ON tasks(user_id, updated_at DESC)`);
  await connection.executeSql(`CREATE TABLE IF NOT EXISTS sync_queue (id TEXT PRIMARY KEY NOT NULL, task_id TEXT NOT NULL, user_id TEXT NOT NULL, operation TEXT NOT NULL, payload TEXT NOT NULL, created_at INTEGER NOT NULL, attempts INTEGER NOT NULL DEFAULT 0)`);
}
