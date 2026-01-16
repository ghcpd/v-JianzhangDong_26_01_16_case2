import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Vite Configuration
 * - React plugin for Fast Refresh and JSX support
 * - Development server on port 3000 with auto-open browser
 */
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3001,
    open: true, // Automatically opens browser on dev server start
  },
});
