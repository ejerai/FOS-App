import { resolve } from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({
  // Relative paths so the build can be placed in any hosting subfolder.
  base: './',
  build: {
    target: 'es2022',
    sourcemap: false,
    rollupOptions: {
      // Three pages: home, privacy policy, and terms of service.
      input: {
        main: resolve(__dirname, 'index.html'),
        privacy: resolve(__dirname, 'privacy.html'),
        terms: resolve(__dirname, 'terms.html'),
      },
    },
  },
});
