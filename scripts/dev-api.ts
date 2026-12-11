/** Local API for development and e2e: the worker app with bundled content and in-memory storage. */
import http from 'node:http';
import { localApp } from '../apps/worker/src/index';

const app = localApp({ allowedOrigins: ['http://localhost:5173', 'http://localhost:4173'] });
const port = Number(process.env.PORT ?? 8788);
http.createServer(async (req, res) => {
  const chunks: Buffer[] = [];
  for await (const c of req) chunks.push(c as Buffer);
  const r = await app.request(req.url ?? '/', {
    method: req.method, headers: Object.fromEntries(Object.entries(req.headers).filter(([, v]) => typeof v === 'string')) as Record<string, string>,
    body: chunks.length ? Buffer.concat(chunks) : undefined,
  });
  res.writeHead(r.status, Object.fromEntries(r.headers));
  res.end(Buffer.from(await r.arrayBuffer()));
}).listen(port, () => console.log(`API on http://localhost:${port}`));
