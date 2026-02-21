import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      // Proxy apenas para desenvolvimento local
      '/auth': {
        target: 'http://localhost:3001',
        changeOrigin: true,
      },
      '/users': {
        target: 'http://localhost:3001',
        changeOrigin: true,
      },
      '/tasks': {
        target: 'http://localhost:3001',
        changeOrigin: true,
      },
      '/xp': {
        target: 'http://localhost:3001',
        changeOrigin: true,
      },
      '/rankings': {
        target: 'http://localhost:3001',
        changeOrigin: true,
      },
      '/stats': {
        target: 'http://localhost:3001',
        changeOrigin: true,
      },
      '/seasons': {
        target: 'http://localhost:3001',
        changeOrigin: true,
      },
      '/missions': {
        target: 'http://localhost:3001',
        changeOrigin: true,
      },
      '/ai': {
        target: 'http://localhost:3001',
        changeOrigin: true,
      },
    },
  },
});
