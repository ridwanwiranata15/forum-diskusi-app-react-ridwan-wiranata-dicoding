
module.exports = {
  testEnvironment: 'jsdom',

  transform: {
    '^.+\\.[jt]sx?$': 'babel-jest',
  },

  testMatch: [
    '**/__tests__/**/*.test.js',
    '**/__tests__/**/*.test.jsx',
    '**/_tests_/**/*.test.js',
    '**/_tests_/**/*.test.jsx',
  ],

  setupFiles: ['./jest.setup.js'],

  setupFilesAfterEnv: ['@testing-library/jest-dom'],

  clearMocks: true,
};
