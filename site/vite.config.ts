/// <reference types="vitest/config" />
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // GitHub Pages では https://y0408e0301-star.github.io/y0408e0301-star/ に置く。
  // 開発サーバー（npm run dev）も同じ http://localhost:5173/y0408e0301-star/ で開く
  base: '/y0408e0301-star/',
  test: {
    include: ['src/**/*.test.{ts,tsx}'],
    environment: 'jsdom',
    setupFiles: ['src/test/setup.ts'],
  },
})
