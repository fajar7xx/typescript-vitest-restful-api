import { defineConfig } from 'vitest/config';
import { resolve } from 'node:path';

export default defineConfig({
  test: {
    globals: true,
    environment: 'node',
    include: ['tests/**/*.{test,spec}.ts'],
    exclude: ['node_modules', 'dist', 'coverage'],
    setupFiles: ['./tests/setup.ts'],
    isolate: true,

    /*
     * Better for DB-backed integration tests
     */
    pool: 'forks',
    typecheck: {
      enabled: true,
      tsconfig: './tsconfig.test.json',
    },

    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html', 'lcov'],
      reportsDirectory: './coverage',
      include: ['src/**/*.ts'],
      exclude: [
        'src/**/*.d.ts',
        // bootstrap
        'src/server.ts',
        'src/app.ts',
        // optional generated files later
        'src/**/*.types.ts',
      ],
      thresholds: {
        lines: 80,
        functions: 80,
        branches: 70,
        statements: 80,
      },
    },
    reporters: ['verbose'],
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, './src'),
    },
  },
});
