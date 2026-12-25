
module.exports = {
  testEnvironment: 'jsdom',

  transform: {
    '^.+\\.[jt]sx?$': 'babel-jest',
  },

  testMatch: [
    '**/__tests__/**/*.test.js',
    '**/__tests__/**/*.test.jsx',
  ],

  setupFilesAfterEnv: ['@testing-library/jest-dom'],

  clearMocks: true,

  transformIgnorePatterns: [
    '/node_modules/(?!(redux|@reduxjs|@testing-library)/)',
  ],
};
