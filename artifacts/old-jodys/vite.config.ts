import fs from 'node:fs';
import path from 'path';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, type Plugin } from 'vite';

import runtimeErrorOverlay from '@replit/vite-plugin-runtime-error-modal';

// GitHub project Pages are served under /<repo>/. Replit still sets BASE_PATH=/.
const DEFAULT_BASE_PATH = '/old-jodys-restaurant/';

function normalizeBasePath(value: string | undefined): string {
  const raw = (value ?? DEFAULT_BASE_PATH).trim() || DEFAULT_BASE_PATH;
  if (raw === '.' || raw === './') return './';
  const withLeading = raw.startsWith('/') ? raw : `/${raw}`;
  return withLeading.endsWith('/') ? withLeading : `${withLeading}/`;
}

const rawPort = process.env.PORT;
const port = rawPort ? Number(rawPort) : 4173;

if (rawPort && (Number.isNaN(port) || port <= 0)) {
  throw new Error(`Invalid PORT value: "${rawPort}"`);
}

const basePath = normalizeBasePath(process.env.BASE_PATH);

/** GitHub Pages has no SPA rewrite, so unknown paths must still load the app. */
function githubPagesFallback(): Plugin {
  return {
    name: 'github-pages-fallback',
    closeBundle() {
      const outDir = path.resolve(import.meta.dirname, 'dist/public');
      const indexHtml = path.join(outDir, 'index.html');
      if (!fs.existsSync(indexHtml)) return;
      fs.copyFileSync(indexHtml, path.join(outDir, '404.html'));
      fs.writeFileSync(path.join(outDir, '.nojekyll'), '');
    },
  };
}

export default defineConfig({
  base: basePath,
  plugins: [
    react(),
    tailwindcss(),
    runtimeErrorOverlay(),
    githubPagesFallback(),
    ...(process.env.NODE_ENV !== 'production' &&
    process.env.REPL_ID !== undefined
      ? [
          await import('@replit/vite-plugin-cartographer').then((m) =>
            m.cartographer({
              root: path.resolve(import.meta.dirname, '..'),
            }),
          ),
          await import('@replit/vite-plugin-dev-banner').then((m) =>
            m.devBanner(),
          ),
        ]
      : []),
  ],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, 'src'),
      '@assets': path.resolve(
        import.meta.dirname,
        '..',
        '..',
        'attached_assets',
      ),
    },
    dedupe: ['react', 'react-dom'],
  },
  root: path.resolve(import.meta.dirname),
  build: {
    outDir: path.resolve(import.meta.dirname, 'dist/public'),
    emptyOutDir: true,
  },
  server: {
    port,
    strictPort: true,
    host: '0.0.0.0',
    allowedHosts: true,
    fs: {
      strict: true,
    },
  },
  preview: {
    port,
    host: '0.0.0.0',
    allowedHosts: true,
  },
});
