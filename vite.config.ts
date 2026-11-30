import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// GitHub Pages serves the site from /smartlock/; local dev stays at /.
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/smartlock/' : '/',
  plugins: [react(), tailwindcss()],
  server: { port: 5190, strictPort: true },
}))
