import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { aiApiPlugin } from './vite-plugin-ai-api.js';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), aiApiPlugin()],
});
