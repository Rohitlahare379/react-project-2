import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // Allows using '@/' instead of relative paths (e.g., '../../components')
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 3000,
    open: true, // Automatically open the app in the browser on start
  },
  build: {
    outDir: 'dist',
    sourcemap: false, // Set to true if you want source maps for debugging production builds
    rollupOptions: {
      output: {
        // Optimizes the build by splitting large dependencies into separate chunks
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          ui: ['framer-motion', 'react-icons', 'swiper', 'react-toastify'],
        },
      },
    },
  },
});
