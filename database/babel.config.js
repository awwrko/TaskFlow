//module.exports = { presets: ['module:@react-native/babel-preset'] };

module.exports = {
  presets: ['module:metro-react-native-babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['./src/app'],
        alias: {
          '@': './src/app',
        },
      },
    ],
  ],
};
