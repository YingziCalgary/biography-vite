import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
     proxy: {
      "/biography-vite": {
        target: "http://localhost",
        changeOrigin: true
      }
    },
    open: true, // auto open browser
  },
  css: {
    modules: {
      localsConvention: 'camelCase'
    }
  }
})
