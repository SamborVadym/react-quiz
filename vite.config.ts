import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig(({ command }) => ({
  // Production build is served from https://samborvadym.github.io/react-quiz/
  base: command === 'build' ? '/react-quiz/' : '/',
  plugins: [react(), tailwindcss()],
}));
