import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./packages/frontend/src/test/setup.ts'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html', 'lcov'],
      exclude: ['node_modules/', 'packages/frontend/src/test/', '**/*.d.ts', '**/*.config.*'],
      all: true,
    },
  },
  resolve: {
    alias: {
      '@frontend': path.resolve(__dirname, './packages/frontend/src'),
    },
  },
});
