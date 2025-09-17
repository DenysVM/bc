import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react(),],
  // IMPORTANT: Adjust this to your repo name if different
  base: '/bc/',
})
