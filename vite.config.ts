import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, loadEnv, Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

/**
 * Keeps `index.dev.html` as the clean Vite source entry so root `index.html`
 * can hold the compiled GitHub Pages bundle without breaking `vite dev`.
 */
function devHtmlEntryPlugin(): Plugin {
  return {
    name: 'tc-dev-html-entry',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const url = req.url?.split('?')[0] || '/';
        // Serve index.dev.html for root and SPA page routes (not files with extensions or Vite internals)
        const isAssetOrInternal =
          url.startsWith('/@') ||
          url.startsWith('/src/') ||
          url.startsWith('/node_modules/') ||
          url.includes('.');

        if (!isAssetOrInternal) {
          try {
            const rawHtml = fs.readFileSync(path.resolve('index.dev.html'), 'utf8');
            const transformed = await server.transformIndexHtml(url, rawHtml);
            res.statusCode = 200;
            res.setHeader('Content-Type', 'text/html');
            res.end(transformed);
            return;
          } catch (err) {
            next(err);
            return;
          }
        }
        next();
      });
    },
    closeBundle() {
      const devOut = path.resolve('dist', 'index.dev.html');
      const prodOut = path.resolve('dist', 'index.html');
      if (fs.existsSync(devOut)) {
        fs.renameSync(devOut, prodOut);
      }
    },
  };
}

export default defineConfig(({ mode, isSsrBuild }) => {
  const env = loadEnv(mode, '.', 'VITE_');
  return {
    base: env.VITE_BASE_PATH || '/',
    plugins: [devHtmlEntryPlugin(), react(), tailwindcss()],
    build: isSsrBuild
      ? {
          outDir: 'dist-ssr',
          sourcemap: false,
        }
      : {
          outDir: 'dist',
          sourcemap: false,
          rollupOptions: {
            input: 'index.dev.html',
            output: {
              manualChunks: {
                vendor: ['react', 'react-dom', 'react-router-dom'],
                icons: ['lucide-react'],
              },
            },
          },
        },
  };
});
