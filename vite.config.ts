import { defineConfig } from 'vite';

export default defineConfig({
  // Path relatif supaya hasil build bisa ditaruh di subfolder hosting mana pun.
  base: './',
  build: {
    target: 'es2022',
    sourcemap: false,
  },
});
