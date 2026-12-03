import react from '@vitejs/plugin-react';
import { resolve } from 'path';
import { defineConfig } from 'vite';

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [react()],
  define: {
    'process.env.NODE_ENV': JSON.stringify(mode),
  },
  build: {
    outDir: resolve(import.meta.dirname, '../public'),
    emptyOutDir: true,
    copyPublicDir: false,
    lib: {
      entry: {
        flashcards: resolve(import.meta.dirname, 'src/main.tsx'),
        flashcardsStudio: resolve(import.meta.dirname, 'src/studio/main.tsx'),
      },
      formats: ['es'],
    },
  },
}));
