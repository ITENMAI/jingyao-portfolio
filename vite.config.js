import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' 让打包产物用相对路径，直接丢到任意静态托管目录都能跑
export default defineConfig({
  base: './',
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 5173,
  },
  build: {
    assetsInlineLimit: 0,
  },
})
