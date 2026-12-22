import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// The .NET API runs on http://localhost:5080 (Backend/BillingApi). In production set VITE_API_URL.
export default defineConfig({
  // Served under /app on Vercel (see the root vercel.json); the marketing site owns /.
  base: '/app/',
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': { target: 'http://localhost:5080', changeOrigin: true },
    },
  },
})
