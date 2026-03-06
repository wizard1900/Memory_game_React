import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/Memory_game_React/',
  build: {
    outDir: 'docs'
  }
})

