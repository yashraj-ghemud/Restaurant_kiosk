import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  base: './',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['vite.svg', 'images/*'],
      manifest: {
        name: 'Restaurant Kiosk',
        short_name: 'Kiosk',
        start_url: './',
        display: 'standalone',
        background_color: '#ffffff',
        icons: [
          { src: 'images/pwa-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'images/pwa-512.png', sizes: '512x512', type: 'image/png' }
        ]
      },
      workbox: {
        runtimeCaching: [
          {
            urlPattern: /^http:\/\/localhost:3001\/menu/,
            handler: 'StaleWhileRevalidate',
            options: { cacheName: 'api-menu' }
          }
        ]
      }
    })
  ]
});
