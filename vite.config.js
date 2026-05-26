import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  root: '.',
  server: {
    port: 5173,
    open: '/index.html',
    host: true
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        index: resolve(__dirname, 'index.html'),
        menu: resolve(__dirname, 'menu.html'),
        reviews: resolve(__dirname, 'reviews.html'),
        reservation: resolve(__dirname, 'reservation.html'),
        enquiry: resolve(__dirname, 'enquiry.html')
      }
    }
  }
});
