import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/** Strict CSP for production builds only (dev needs the React refresh inline preamble). */
const API = process.env.VITE_API_URL ? new URL(process.env.VITE_API_URL).origin : '';
const CSP = `default-src 'self'; img-src 'self' data: blob:; style-src 'self' 'unsafe-inline'; font-src 'self'; script-src 'self'; connect-src 'self'${API ? ` ${API}` : ''}; frame-src https://www.youtube-nocookie.com; object-src 'none'; base-uri 'self'; form-action 'self'`;
const csp = (): Plugin => ({
  name: 'bb-csp',
  apply: 'build',
  transformIndexHtml: (html) => html.replace('<meta charset="UTF-8" />', `<meta charset="UTF-8" />\n    <meta http-equiv="Content-Security-Policy" content="${CSP}" />`),
});

const preview = process.env.VITE_PREVIEW === '1';
/** Static hosts serve index.html for known files only; a copy as 404.html lets deep links load the app. */
const spaFallback = (): Plugin => {
  let outDir = 'dist';
  return {
    name: 'bb-spa-fallback',
    apply: 'build',
    configResolved(c) { outDir = path.resolve(c.root, c.build.outDir); },
    closeBundle() { fs.copyFileSync(path.join(outDir, 'index.html'), path.join(outDir, '404.html')); },
  };
};
/** Raw scenario files for the API worker, which checks each against its SHA-256 manifest before use. */
const scenarioData = (): Plugin => {
  let outDir = 'dist';
  let root = '.';
  return {
    name: 'bb-scenario-data',
    apply: 'build',
    configResolved(c) { outDir = path.resolve(c.root, c.build.outDir); root = c.root; },
    closeBundle() {
      const src = path.resolve(root, '../../content/scenarios');
      const dst = path.join(outDir, 'data/scenarios');
      fs.mkdirSync(dst, { recursive: true });
      for (const f of fs.readdirSync(src)) if (f.endsWith('.json')) fs.copyFileSync(path.join(src, f), path.join(dst, f));
    },
  };
};
const previewMeta = (): Plugin => ({
  name: 'bb-preview-meta',
  apply: 'build',
  transformIndexHtml: (html) => html.replace('</title>', '</title>\n    <meta name="claude:search" content="Battling Brands private preview: a business strategy game where you run a fictional soda brand against a rival over three rounds. Pick a side, consult advisors, choose strategies and read the profit ledger. Neon purple and magenta arena styling, like a sports or esports game." />'),
});

export default defineConfig({
  base: preview ? './' : (process.env.VITE_BASE ?? '/'),
  plugins: preview ? [react(), previewMeta()] : [react(), csp(), spaFallback(), scenarioData()],
  build: {
    target: 'es2022', sourcemap: !preview, chunkSizeWarningLimit: 1600, outDir: preview ? 'dist-preview' : 'dist',
    rollupOptions: {
      output: {
        // Full scenarios load on demand; a campaign's five scenarios share one chunk (one request per campaign).
        manualChunks(id) {
          const m = id.match(/content\/scenarios\/(bb\d{3})-s\d{2}-/);
          if (m) return `campaign-${m[1]}`;
          const f = id.match(/content\/scenarios\/([a-z0-9-]+)\.json$/);
          return f ? `scenario-${f[1]}` : undefined;
        },
      },
    },
  },
  server: { port: 5173 },
  preview: { port: 4173, strictPort: true },
});
