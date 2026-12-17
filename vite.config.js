import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootAssetsDir = path.resolve(__dirname, 'assets');

const MIME_TYPES = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.svg': 'image/svg+xml',
  '.pdf': 'application/pdf',
};

function serveRootAssets(middlewares) {
  middlewares.use('/assets', (req, res, next) => {
    const cleanUrl = (req.url || '/').split('?')[0];
    const relativePath = decodeURIComponent(cleanUrl).replace(/^\/+/, '');
    if (!relativePath || relativePath.includes('..')) {
      res.statusCode = 404;
      res.end('Not Found');
      return;
    }

    const filePath = path.resolve(rootAssetsDir, relativePath);
    if (!filePath.startsWith(rootAssetsDir) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
      res.statusCode = 404;
      res.end('Not Found');
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    res.setHeader('Content-Type', MIME_TYPES[ext] || 'application/octet-stream');
    if (req.method === 'HEAD') {
      res.statusCode = 200;
      res.end();
      return;
    }
    fs.createReadStream(filePath).pipe(res);
  });
}

function rootAssetsPlugin() {
  return {
    name: 'root-assets-plugin',
    configureServer(server) {
      serveRootAssets(server.middlewares);
    },
    configurePreviewServer(server) {
      serveRootAssets(server.middlewares);
    },
    closeBundle() {
      if (!fs.existsSync(rootAssetsDir)) return;
      const outAssetsDir = path.resolve(__dirname, 'dist', 'assets');
      const entries = fs.readdirSync(rootAssetsDir, { withFileTypes: true });
      for (const entry of entries) {
        if (!entry.isFile() || entry.name.toLowerCase() === 'readme.md') continue;
        fs.mkdirSync(outAssetsDir, { recursive: true });
        fs.copyFileSync(
          path.join(rootAssetsDir, entry.name),
          path.join(outAssetsDir, entry.name)
        );
      }
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), rootAssetsPlugin()],
  build: {
    outDir: 'dist',
    assetsDir: 'app',
    sourcemap: false,
  },
});
