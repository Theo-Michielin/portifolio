import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  // Caminhos relativos: o site funciona na raiz de um domínio
  // e também em uma subpasta, como no GitHub Pages.
  base: './',
})
