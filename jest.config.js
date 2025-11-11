export default {
  projects: ['<rootDir>/jest.config.backend.js'],
  collectCoverageFrom: [
    'packages/**/*.{ts,tsx}',
    '!packages/**/*.d.ts',
    '!packages/**/node_modules/**',
  ],
};
