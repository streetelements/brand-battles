import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/** Strict CSP for production builds only (dev needs the React refresh inline preamble). */
const CSP = "default-src 'self'; img-src 'self' data: blob:; style-src 'self' 'unsafe-inline'; font-src 'self'; script-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'";
const csp = (): Plugin => ({
  name: 'bb-csp',
  apply: 'build',
  transformIndexHtml: (html) => html.replace('<meta charset="UTF-8" />', `<meta charset="UTF-8" />\n    <meta http-equiv="Content-Security-Policy" content="${CSP}" />`),
});

const preview = process.env.VITE_PREVIEW === '1';
const previewMeta = (): Plugin => ({
  name: 'bb-preview-meta',
  apply: 'build',
  transformIndexHtml: (html) => html.replace('</title>', '</title>\n    <meta name="claude:search" content="Brand Battles private preview: a business strategy game where you run a fictional soda brand against a rival over three rounds. Pick a side, consult advisors, choose strategies and read the profit ledger. Neon purple and magenta arena styling, like a sports or esports game." />'),
});

export default defineConfig({
  base: preview ? './' : '/',
  plugins: preview ? [react(), previewMeta()] : [react(), csp()],
  build: { target: 'es2022', sourcemap: !preview, chunkSizeWarningLimit: 300, outDir: preview ? 'dist-preview' : 'dist' },
  server: { port: 5173 },
  preview: { port: 4173, strictPort: true },
});
