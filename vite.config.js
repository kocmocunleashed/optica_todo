import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
export default defineConfig({
    plugins: [
        react(),
        VitePWA({
            registerType: 'autoUpdate',
            includeAssets: ['favicon.svg'],
            manifest: {
                name: 'inkwell',
                short_name: 'inkwell',
                description: 'a hand-drawn offline todo journal',
                theme_color: '#000000',
                background_color: '#000000',
                display: 'standalone',
                orientation: 'portrait',
                icons: [
                    { src: '/pwa-192x192.svg', sizes: '192x192', type: 'image/svg+xml' },
                    { src: '/pwa-512x512.svg', sizes: '512x512', type: 'image/svg+xml' }
                ]
            },
            workbox: {
                globPatterns: ['**/*.{js,css,html,svg,woff2}']
            }
        })
    ]
});
