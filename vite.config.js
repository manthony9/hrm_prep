import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' makes the built site work from any folder or sub-path
// (GitHub Pages, Netlify, Vercel, a school server, or opening dist/ locally via a static server).
export default defineConfig({
  plugins: [react()],
  base: './',
});
