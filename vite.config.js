import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
server: {
    host: true, // permite acceso desde la red
    port: 5173,
    allowedHosts: [
      '.ngrok-free.app', // ✅ permite cualquier subdominio de ngrok
      '.ngrok.io',       // ✅ compatible con versiones anteriores de ngrok
    ],
  },
})
