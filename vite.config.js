import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { aiApiPlugin } from './vite-plugin-ai-api.js';

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  Object.assign(process.env, env);

  return {
    plugins: [react(), aiApiPlugin()],
  };
});
