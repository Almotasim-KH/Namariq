// It's the configuration file for Vite — the build tool that powers modern React projects

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/Namariq/',
  server: { port: 5173 },
});
