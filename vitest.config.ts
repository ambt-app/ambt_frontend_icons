import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'jsdom',
    globals: false,
    setupFiles: ['./test/setup.ts'],
    restoreMocks: true,
    include: ['src/**/__tests__/**/*.{test,spec}.{ts,tsx}'],
    alias: {
      '@/': new URL('./src/', import.meta.url).pathname,
    },
    coverage: {
      provider: 'v8',
      reporter: ['text-summary', 'lcov', 'json-summary'],
      include: ['src/**/*.{ts,tsx}'],
      exclude: [
        '**/*.d.ts',
        '**/__tests__/**',
        '**/*.stories.tsx',
        'src/index.ts',
        'src/**/index.ts',
        'src/**/index.tsx',
      ],
      // Только glob-пороги: верхнеуровневые thresholds Vitest применил бы ко всем
      // файлам разом, включая барели и стори.
      thresholds: {
        'src/icons/**': {
          statements: 80,
          branches: 70,
          functions: 80,
          lines: 80,
        },
      },
    },
  },
});
