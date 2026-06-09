import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      '@agent-jojo/shared': fileURLToPath(new URL('../shared/src', import.meta.url))
    }
  },
  server: {
    port: 5174,
    host: '0.0.0.0',
    proxy: {
      // FastAPI 后端,目前 chat/stream 在 /api/v1/chat/stream
      '/api': {
        target: 'http://localhost:8000',
        changeOrigin: true
      }
    }
  }
})
