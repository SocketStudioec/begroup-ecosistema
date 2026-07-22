import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

export default defineConfig({
  plugins: [react()],
  base: '/demo-aplicaciones/begroup-ecosistema/',
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        'para-ti': resolve(__dirname, 'para-ti/index.html'),
        'para-empresas': resolve(__dirname, 'para-empresas/index.html'),
        'para-contadores': resolve(__dirname, 'para-contadores/index.html'),
      },
    },
  },
})
