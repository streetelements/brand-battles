/**
 * Battling Brands API (Cloudflare Workers compatible, not deployed).
 * Milestone A1 scope: read-only scenario catalog and authoritative replay verification.
 * The server never trusts client totals: it rebuilds the game from setup + choices.
 * Persistence (D1), auth, rankings and duels are not implemented yet.
 */
import { Hono } from 'hono';
import { z } from 'zod';
import { publishedScenarios, getScenario } from '@bb/content';
import { EngineError, ENGINE_VERSION, replay, scoreSession, hashState } from '@bb/engine';

export const app = new Hono();

const MAX_BODY = 8 * 1024;

app.use('*', async (c, next) => {
  await next();
  c.header('X-Content-Type-Options', 'nosniff');
  c.header('Cache-Control', c.req.path.startsWith('/api/scenarios') ? 'public, max-age=300' : 'no-store');
});

app.get('/api/health', (c) => c.json({ ok: true, engineVersion: ENGINE_VERSION }));

app.get('/api/scenarios', (c) =>
  c.json({
    scenarios: publishedScenarios().map((s) => ({
      id: s.id, slug: s.slug, version: s.version, title: s.title, subtitle: s.subtitle, mode: s.mode,
      fictional: s.fictional, industry: s.industry, estimatedMinutes: s.estimatedMinutes, formats: s.formats,
    })),
  }));

app.get('/api/scenarios/:id/version/:v', (c) => {
  const s = getScenario(c.req.param('id'));
  if (!s || String(s.version) !== c.req.param('v')) return c.json({ error: 'not_found' }, 404);
  return c.json(s);
});

const VerifyBody = z.object({
  scenarioId: z.string().max(64),
  version: z.number().int().min(1),
  setup: z.object({
    seed: z.string().min(1).max(64),
    side: z.string().max(64),
    difficulty: z.enum(['explorer', 'competitor', 'executive', 'legend']),
    format: z.enum(['quick', 'campaign', 'daily']),
  }),
  choices: z.array(z.string().max(64)).max(12),
  /** Optional client claim; used only to report a mismatch, never trusted. */
  claimedStateHash: z.string().max(64).optional(),
  claimedScore: z.number().int().optional(),
}).strict();

app.post('/api/verify', async (c) => {
  const len = Number(c.req.header('content-length') ?? '0');
  if (len > MAX_BODY) return c.json({ error: 'payload_too_large' }, 413);
  let raw: unknown;
  try { raw = await c.req.json(); } catch { return c.json({ error: 'invalid_json' }, 400); }
  const parsed = VerifyBody.safeParse(raw);
  if (!parsed.success) return c.json({ error: 'invalid_request', issues: parsed.error.issues.map((i) => i.message) }, 400);
  const body = parsed.data;
  const s = getScenario(body.scenarioId);
  if (!s) return c.json({ error: 'unknown_scenario' }, 404);
  if (s.version !== body.version) return c.json({ error: 'version_mismatch', current: s.version }, 409);
  try {
    const { state } = replay(s, body.setup, body.choices);
    const score = scoreSession(s, state);
    const stateHash = hashState(state);
    return c.json({
      verified: true,
      complete: state.status !== 'active',
      status: state.status,
      stateHash,
      score: score.score,
      components: score.components,
      hashMatches: body.claimedStateHash ? body.claimedStateHash === stateHash : null,
      scoreMatches: body.claimedScore !== undefined ? body.claimedScore === score.score : null,
    });
  } catch (e) {
    if (e instanceof EngineError) return c.json({ verified: false, error: e.code, message: e.message }, 400);
    return c.json({ error: 'internal' }, 500);
  }
});

app.notFound((c) => c.json({ error: 'not_found' }, 404));

export default app;
