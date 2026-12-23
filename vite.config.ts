import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';

const DEFAULT_APP_ORIGIN = 'https://ais-pre-vt6a3ksorzddu722ml4yb6-657765088126.asia-east1.run.app';

export default defineConfig(() => {
  const appOrigin = (
    process.env.URL ||
    process.env.DEPLOY_PRIME_URL ||
    process.env.APP_URL ||
    DEFAULT_APP_ORIGIN
  ).replace(/\/+$/, '');

  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'inject-app-origin',
        transformIndexHtml(html) {
          return html.replace(/%APP_ORIGIN%/g, appOrigin);
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
