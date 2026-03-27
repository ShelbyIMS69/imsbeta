import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Use the repository name for GitHub Pages, but root '/' for Netlify/others
  base: process.env.GITHUB_ACTIONS || process.env.GH_PAGES ? '/imsbeta/' : '/',
})
