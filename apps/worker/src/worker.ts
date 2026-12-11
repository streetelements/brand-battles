/**
 * Deployed Cloudflare Worker entry. Content comes from the public site, checked against the
 * SHA-256 manifest generated at build time (scripts/gen-worker-manifest.ts); storage is D1.
 */
import { createApp } from './app';
import { D1Store, type D1Like } from './d1store';
import manifest from './manifest.json';
import { remoteSource, type Manifest } from './scenarios';

export interface Env {
  DB: D1Like;
  /** Public site that serves /data/scenarios/<slug>.json, e.g. https://battlingbrands.com */
  CONTENT_ORIGIN: string;
  /** Comma-separated list of origins allowed to call the API. */
  ALLOWED_ORIGINS: string;
}

let cached: { key: string; app: ReturnType<typeof createApp> } | null = null;

export default {
  fetch(req: Request, env: Env, ctx: unknown) {
    const key = `${env.CONTENT_ORIGIN}|${env.ALLOWED_ORIGINS}`;
    if (!cached || cached.key !== key) {
      cached = {
        key,
        app: createApp({
          store: new D1Store(env.DB),
          scenarios: remoteSource(manifest as Manifest, env.CONTENT_ORIGIN),
          allowedOrigins: env.ALLOWED_ORIGINS.split(',').map((s) => s.trim()).filter(Boolean),
        }),
      };
    }
    return cached.app.fetch(req, env, ctx as never);
  },
};
