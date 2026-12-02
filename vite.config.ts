/// <reference types="vitest/config" />
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom', // a fake browser, so components can render in tests
    globals: true, // describe / it / expect without importing them
    setupFiles: './src/test/setup.ts',
  },
});
