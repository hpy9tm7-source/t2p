export default {
  displayName: 'backend',
  testEnvironment: 'node',
  roots: ['<rootDir>/packages/backend'],
  testMatch: ['**/__tests__/**/*.test.ts', '**/*.test.ts'],
  transform: {
    '^.+\\.tsx?$': [
      'babel-jest',
      {
        presets: [
          ['@babel/preset-env', { targets: { node: 'current' } }],
          '@babel/preset-typescript',
        ],
      },
    ],
  },
  collectCoverageFrom: [
    'packages/backend/src/**/*.{ts,tsx}',
    '!packages/backend/src/**/*.d.ts',
    '!packages/backend/src/index.ts',
  ],
  coveragePathIgnorePatterns: ['/node_modules/', '/dist/'],
  moduleNameMapper: {
    '^@backend/(.*)$': '<rootDir>/packages/backend/src/$1',
  },
  testPathIgnorePatterns: ['/node_modules/', '/dist/'],
};
