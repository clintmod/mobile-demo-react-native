module.exports = {
  root: true,
  extends: '@react-native',
  // React Native copies its libraries' source into ios/build.
  ignorePatterns: ['/android/', '/ios/', '/coverage/', '/vendor/'],
  overrides: [{ files: ['jest.setup.js'], env: { jest: true } }],
};
