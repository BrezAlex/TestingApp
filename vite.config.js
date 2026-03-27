import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  base: '/TestingApp/',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      base: '/TestingApp/',
      includeAssets: ['favicon.svg', 'icons/*.png'],
      manifest: {
        name: '1С:Профессионал — Тренажёр',
        short_name: '1С Тест',
        description: 'Подготовка к сертификации 1С:Профессионал',
        start_url: '/TestingApp/',
        scope: '/TestingApp/',
        display: 'standalone',
        orientation: 'portrait',
        background_color: '#0f0f13',
        theme_color: '#6c63ff',
        lang: 'ru',
        icons: [
          {
            src: '/TestingApp/icons/icon-192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any maskable'
          },
          {
            src: '/TestingApp/icons/icon-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable'
          }
        ]
      },
      workbox: {
        maximumFileSizeToCacheInBytes: 10 * 1024 * 1024,
        globPatterns: ['**/*.{js,css,html,ico,png,svg,json,woff,woff2}'],
      }
    })
  ]
})
