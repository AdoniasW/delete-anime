import { defineConfig } from 'vite'

export default defineConfig({
  css: {
    preprocessorOptions: {
      scss: {
        api: 'modern-compiler', // Use the modern Sass compiler API for better performance and to avoid deprecation warnings
      }
    }
  }
})
