import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Versi build untuk nama cache service worker
  define: { __BUILD_ID__: JSON.stringify(Date.now().toString(36)) },
});
