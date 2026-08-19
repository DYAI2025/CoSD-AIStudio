import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      rollupOptions: {
        input: {
          main: path.resolve(__dirname, 'index.html'),
          f001: path.resolve(__dirname, 'f-001.html'),
          f002: path.resolve(__dirname, 'f-002.html'),
          f003: path.resolve(__dirname, 'f-003.html'),
          methode: path.resolve(__dirname, 'methode.html'),
          einreichen: path.resolve(__dirname, 'einreichen.html'),
          impressum: path.resolve(__dirname, 'impressum.html'),
          vorlage: path.resolve(__dirname, 'vorlage-eintrag.html'),
        },
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
