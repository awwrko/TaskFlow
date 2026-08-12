module.exports = {
     testEnvironment: 'node', 
     transform: {
        '^.+\\.(js|jsx|ts|tsx)$': 'babel-jest'
     },
    moduleNameMapper: {
        '^@/(.*)$': '<rootDir>/src/$1', '^react-native$': '<rootDir>/__mocks__/react-native.ts', '^@notifee/react-native$': '<rootDir>/__mocks__/notifee.ts', '^react-native-sqlite-storage$': '<rootDir>/__mocks__/sqlite.ts'
    } 
};
