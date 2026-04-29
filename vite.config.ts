import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(dirname, './src'),
      '@components': path.resolve(dirname, './src/components'),
      '@pages': path.resolve(dirname, './src/pages'),
      '@hooks': path.resolve(dirname, './src/hooks'),
      '@utils': path.resolve(dirname, './src/utils'),
      '@constants': path.resolve(dirname, './src/constants'),
      '@assets': path.resolve(dirname, './src/assets'),
      '@styles': path.resolve(dirname, './src/styles'),
    },
  },
  server: {
    port: 3000,
    open: true,
  },
});
