/**
 * Battling Brands API. The server never trusts a client score: it rebuilds every run from
 * setup + choices with the same deterministic engine the browser uses.
 *
 * Players are anonymous: POST /api/players returns a random token (kept in the player's browser)
 * and a generated alias. Only a SHA-256 hash of the token is stored. No emails, passwords or names.
 */
import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { z } from 'zod';
import { EngineError, ENGINE_VERSION, cohortKey, hashState, replay, scoreSession } from '@bb/engine';
import { makeAlias } from './aliases';
import { sha256Hex, type ScenarioSource } from './scenarios';
import { type Player, type Store } from './store';

export interface AppDeps {
  store: Store;
  scenarios: ScenarioSource;
  now?: () => Date;
  random?: (n: number) => Uint8Array;
  allowedOrigins?: string[];
  /** Max verified runs per player per hour. */
  runsPerHour?: number;
}

const MAX_BODY = 8 * 1024;
const MAX_REROLLS = 5;
const Difficulty = z.enum(['explorer', 'competitor', 'executive', 'legend']);
const Setup = z.object({
  seed: z.string().min(1).max(64),
  side: z.string().min(1).max(64),
  difficulty: Difficulty,
  format: z.enum(['quick', 'campaign', 'daily']),
}).strict();
const VerifyBody = z.object({
  scenarioId: z.string().max(64), version: z.number().int().min(1), setup: Setup,
  choices: z.array(z.string().max(64)).max(12), claimedStateHash: z.string().max(64).optional(), claimedScore: z.number().int().optional(),
}).strict();
const RunBody = z.object({
  slug: z.string().min(1).max(80), version: z.number().int().min(1), setup: Setup,
  choices: z.array(z.string().max(64)).min(1).max(12), dailyDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
}).strict();

const b64url = (b: Uint8Array) => btoa(String.fromCharCode(...b)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const day = (d: Date) => d.toISOString().slice(0, 10);

export function createApp(deps: AppDeps) {
  const now = deps.now ?? (() => new Date());
  const random = deps.random ?? ((n: number) => crypto.getRandomValues(new Uint8Array(n)));
  const runsPerHour = deps.runsPerHour ?? 60;
  const app = new Hono<{ Variables: { player: Player | null } }>();

  app.use('/api/*', cors({
    origin: (o) => (deps.allowedOrigins ?? []).includes(o) ? o : null,
    allowMethods: ['GET', 'POST', 'DELETE', 'OPTIONS'],
    allowHeaders: ['content-type', 'authorization'],
    maxAge: 86400,
  }));
  app.use('*', async (c, next) => {
    await next();
    c.header('X-Content-Type-Options', 'nosniff');
    if (!c.res.headers.get('Cache-Control')) c.header('Cache-Control', 'no-store');
  });
  app.use('/api/*', async (c, next) => {
    const auth = c.req.header('authorization');
    const token = auth?.startsWith('Bearer ') ? auth.slice(7).trim() : '';
    c.set('player', token && token.length <= 64 ? await deps.store.playerByTokenHash(await sha256Hex(token)) : null);
    await next();
  });

  async function body<T>(c: { req: { header(n: string): string | undefined; json(): Promise<unknown> } }, schema: z.ZodType<T>): Promise<{ ok: true; data: T } | { ok: false; error: string; status: 400 | 413 }> {
    if (Number(c.req.header('content-length') ?? '0') > MAX_BODY) return { ok: false, error: 'payload_too_large', status: 413 };
    let raw: unknown;
    try { raw = await c.req.json(); } catch { return { ok: false, error: 'invalid_json', status: 400 }; }
    const p = schema.safeParse(raw);
    return p.success ? { ok: true, data: p.data } : { ok: false, error: 'invalid_request', status: 400 };
  }

  app.get('/api/health', (c) => c.json({ ok: true, engineVersion: ENGINE_VERSION }));

  /* ------------------------------------------------------------ players */

  app.post('/api/players', async (c) => {
    const token = b64url(random(32));
    const p: Player = { id: b64url(random(12)), alias: makeAlias(random(3)), tokenHash: await sha256Hex(token), rerolls: 0, createdAt: now().toISOString() };
    await deps.store.createPlayer(p);
    return c.json({ token, alias: p.alias, rerollsLeft: MAX_REROLLS }, 201);
  });

  app.get('/api/me', async (c) => {
    const p = c.get('player');
    if (!p) return c.json({ error: 'unauthenticated' }, 401);
    return c.json({ alias: p.alias, rerollsLeft: Math.max(0, MAX_REROLLS - p.rerolls), createdAt: p.createdAt });
  });

  app.post('/api/me/alias', async (c) => {
    const p = c.get('player');
    if (!p) return c.json({ error: 'unauthenticated' }, 401);
    if (p.rerolls >= MAX_REROLLS) return c.json({ error: 'no_rerolls_left' }, 429);
    const alias = makeAlias(random(3));
    await deps.store.updateAlias(p.id, alias, p.rerolls + 1);
    return c.json({ alias, rerollsLeft: MAX_REROLLS - p.rerolls - 1 });
  });

  app.get('/api/me/export', async (c) => {
    const p = c.get('player');
    if (!p) return c.json({ error: 'unauthenticated' }, 401);
    const runs = await deps.store.runsForPlayer(p.id);
    return c.json({ alias: p.alias, createdAt: p.createdAt, runs: runs.map(({ playerId: _x, id: _y, ...r }) => r) });
  });

  app.delete('/api/me', async (c) => {
    const p = c.get('player');
    if (!p) return c.json({ error: 'unauthenticated' }, 401);
    await deps.store.deletePlayer(p.id);
    return c.json({ deleted: true });
  });

  /* ------------------------------------------------------------ verify (stateless) */

  app.post('/api/verify', async (c) => {
    const b = await body(c, VerifyBody);
    if (!b.ok) return c.json({ error: b.error }, b.status);
    const s = await deps.scenarios.get(b.data.scenarioId);
    if (!s) return c.json({ error: 'unknown_scenario' }, 404);
    if (s.version !== b.data.version) return c.json({ error: 'version_mismatch', current: s.version }, 409);
    try {
      const { state } = replay(s, b.data.setup, b.data.choices);
      const score = scoreSession(s, state);
      const stateHash = hashState(state);
      return c.json({
        verified: true, complete: state.status !== 'active', status: state.status, stateHash, score: score.score, components: score.components,
        hashMatches: b.data.claimedStateHash ? b.data.claimedStateHash === stateHash : null,
        scoreMatches: b.data.claimedScore !== undefined ? b.data.claimedScore === score.score : null,
      });
    } catch (e) {
      if (e instanceof EngineError) return c.json({ verified: false, error: e.code, message: e.message }, 400);
      throw e;
    }
  });

  /* ------------------------------------------------------------ ranked runs */

  app.post('/api/runs', async (c) => {
    const p = c.get('player');
    if (!p) return c.json({ error: 'unauthenticated' }, 401);
    const b = await body(c, RunBody);
    if (!b.ok) return c.json({ error: b.error }, b.status);
    const { slug, version, setup, choices, dailyDate } = b.data;
    const t = now();

    const isDaily = setup.format === 'daily';
    if (isDaily !== !!dailyDate) return c.json({ error: 'invalid_request' }, 400);
    if (isDaily) {
      const today = day(t), yesterday = day(new Date(t.getTime() - 86_400_000));
      if (dailyDate !== today && dailyDate !== yesterday) return c.json({ error: 'daily_closed' }, 409);
      if (slug !== deps.scenarios.dailySlug() || setup.seed !== `daily-${dailyDate}-${setup.difficulty}`) return c.json({ error: 'not_the_daily' }, 400);
    }

    const s = await deps.scenarios.get(slug);
    if (!s) return c.json({ error: 'unknown_scenario' }, 404);
    if (s.version !== version) return c.json({ error: 'version_mismatch', current: s.version }, 409);
    if (!s.formats.includes(setup.format)) return c.json({ error: 'format_not_offered' }, 400);

    const runKey = await sha256Hex(JSON.stringify([slug, version, setup, choices]));
    const cohort = cohortKey(slug, version, setup, dailyDate);
    const existing = await deps.store.runByKey(p.id, runKey);
    if (!existing) {
      if ((await deps.store.countRunsSince(p.id, new Date(t.getTime() - 3_600_000).toISOString())) >= runsPerHour) return c.json({ error: 'rate_limited' }, 429);
      let state;
      try { state = replay(s, setup, choices).state; } catch (e) {
        if (e instanceof EngineError) return c.json({ error: e.code, message: e.message }, 400);
        throw e;
      }
      if (state.status === 'active') return c.json({ error: 'run_not_finished' }, 400);
      await deps.store.insertRun({
        id: b64url(random(12)), playerId: p.id, cohort, slug, version, side: setup.side, difficulty: setup.difficulty, format: setup.format,
        dailyDate: dailyDate ?? null, seed: setup.seed, choices: JSON.stringify(choices), runKey, stateHash: hashState(state),
        score: scoreSession(s, state).score, status: state.status, createdAt: t.toISOString(),
      });
    }
    const run = existing ?? (await deps.store.runByKey(p.id, runKey))!;
    const entry = (await deps.store.playerEntry(p.id, cohort, isDaily))!;
    const pos = await deps.store.position(cohort, isDaily, entry.score, entry.createdAt);
    return c.json({
      cohort, score: run.score, status: run.status,
      counted: entry.id === run.id,
      /** Daily: only the first finished run counts. Others: your best run counts. */
      entryScore: entry.score, rank: pos.above + 1, players: pos.total, alias: p.alias,
    }, existing ? 200 : 201);
  });

  app.get('/api/rankings', async (c) => {
    const cohort = c.req.query('cohort') ?? '';
    if (!/^[a-z0-9-]+@\d+\|[a-z0-9-]+\|(explorer|competitor|executive|legend)\|(quick|campaign|daily)(\|\d{4}-\d{2}-\d{2})?$/.test(cohort)) return c.json({ error: 'invalid_cohort' }, 400);
    const daily = cohort.includes('|daily|');
    const limit = Math.min(100, Math.max(1, Number(c.req.query('limit') ?? 25) || 25));
    const rows = await deps.store.rankings(cohort, daily, limit);
    const me = c.get('player');
    let you: { rank: number; score: number } | null = null;
    if (me) {
      const e = await deps.store.playerEntry(me.id, cohort, daily);
      if (e) you = { rank: (await deps.store.position(cohort, daily, e.score, e.createdAt)).above + 1, score: e.score };
    }
    const total = rows.length ? (await deps.store.position(cohort, daily, -1, '')).total : 0;
    c.header('Cache-Control', me ? 'no-store' : 'public, max-age=30');
    return c.json({ cohort, players: total, rows: rows.map((r, i) => ({ rank: i + 1, alias: r.alias, score: r.score, you: !!me && r.playerId === me.id })), you });
  });

  app.notFound((c) => c.json({ error: 'not_found' }, 404));
  app.onError((_e, c) => c.json({ error: 'internal' }, 500));
  return app;
}
