import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' makes the build work from any folder on free hosts (e.g. InfinityFree)
export default defineConfig({
  plugins: [react()],
  base: './',
})
