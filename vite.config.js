import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/lakshmi-enterprises/',
  plugins: [react()],
  build: {
    outDir: 'docs',
  },
})