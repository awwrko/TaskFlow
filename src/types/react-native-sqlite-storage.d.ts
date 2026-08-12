declare module 'react-native-sqlite-storage' {
  const SQLite: {enablePromise: (enabled: boolean) => void; openDatabase: (config: {name: string; location: string}, success: (database: unknown) => void, error: (error: Error) => void) => void};
  export default SQLite;
}
