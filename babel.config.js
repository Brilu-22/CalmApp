// babel.config.js
module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      // NativeWind plugin has been removed.
      // Reanimated MUST be the last plugin.
      'react-native-reanimated/plugin',
    ],
  };
};