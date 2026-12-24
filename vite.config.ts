import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base relativa: el build funciona en la raíz de un dominio o en una subcarpeta
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
