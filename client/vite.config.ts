import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base: process.env.VERCEL ? '/' : './',
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:5123',
        changeOrigin: true,
        secure: false,
      },
      '/health': {
        target: 'http://localhost:5123',
        changeOrigin: true,
        secure: false,
      }
    }
  }
})
