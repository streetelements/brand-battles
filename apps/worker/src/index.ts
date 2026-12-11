/**
 * Local and test entry: bundled content and in-memory storage.
 * The deployed entry is worker.ts (hash-checked remote content, D1 storage).
 */
import { getScenario, publishedScenarios } from '@bb/content';
import { createApp } from './app';
import { staticSource } from './scenarios';
import { MemoryStore } from './store';

export function localApp(opts: Partial<Parameters<typeof createApp>[0]> = {}) {
  const daily = publishedScenarios().find((s) => s.formats.includes('daily'));
  const app = createApp({ store: new MemoryStore(), scenarios: staticSource(getScenario, daily?.slug ?? null), allowedOrigins: ['http://localhost:5173', 'http://localhost:4173'], ...opts });
  app.get('/api/scenarios', (c) => {
    c.header('Cache-Control', 'public, max-age=300');
    return c.json({
      scenarios: publishedScenarios().map((s) => ({
        id: s.id, slug: s.slug, version: s.version, title: s.title, subtitle: s.subtitle, mode: s.mode,
        fictional: s.fictional, industry: s.industry, estimatedMinutes: s.estimatedMinutes, formats: s.formats,
      })),
    });
  });
  app.get('/api/scenarios/:id/version/:v', (c) => {
    const s = getScenario(c.req.param('id'));
    if (!s || String(s.version) !== c.req.param('v')) return c.json({ error: 'not_found' }, 404);
    return c.json(s);
  });
  return app;
}

export const app = localApp();
export default app;
