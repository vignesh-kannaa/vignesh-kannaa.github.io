import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// The site is served from the root of https://vignesh-kannaa.github.io once the
// GitHub repo is renamed to "vignesh-kannaa.github.io". Until then, build with
// BASE_PATH=/portfolio/ to keep the old address working.
export default defineConfig({
  base: process.env.BASE_PATH ?? '/',
  plugins: [react()],
})
