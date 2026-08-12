declare module 'react-native-sqlite-storage' {
  export type ResultSet = {rows: {length: number; item: (index: number) => unknown}};
  export type Transaction = {executeSql: (sql: string, params?: unknown[]) => Promise<[ResultSet]>};
  export type SQLiteDatabase = {executeSql: (sql: string, params?: unknown[]) => Promise<[ResultSet]>; transaction: (callback: (transaction: Transaction) => Promise<void>) => Promise<void>};
  const SQLite: {enablePromise: (enabled: boolean) => void; openDatabase: (config: {name: string; location: string}) => Promise<SQLiteDatabase>};
  export default SQLite;
}
