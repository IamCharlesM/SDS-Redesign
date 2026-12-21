import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vitest/config'
import vue from '@vitejs/plugin-vue2'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
    // The router imports components without a file extension.
    extensions: ['.mjs', '.js', '.json', '.vue']
  },
  build: {
    outDir: 'dist',
    assetsDir: 'static'
  },
  test: {
    environment: 'jsdom'
  }
})
