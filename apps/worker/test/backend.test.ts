import { describe, expect, it } from 'vitest';
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { getScenario, publishedScenarios } from '@bb/content';
import { applyTurn, availableOptions, cohortKey, createSession, replay, scoreSession } from '@bb/engine';
import { createApp } from '../src/app';
import { D1Store, type D1Like } from '../src/d1store';
import { localApp } from '../src/index';
import { remoteSource, sha256Hex, staticSource, type Manifest } from '../src/scenarios';
import { MemoryStore, type Store } from '../src/store';
import { ALIAS_PATTERN } from '../src/aliases';
import manifest from '../src/manifest.json';

/** node:sqlite wrapped as the D1 subset the store uses, so the real SQL runs in tests. */
function sqliteD1(): D1Like {
  const { DatabaseSync } = createRequire(import.meta.url)('node:sqlite') as typeof import('node:sqlite');
  const db = new DatabaseSync(':memory:');
  db.exec(fs.readFileSync(path.resolve(__dirname, '../../../migrations/0001_init.sql'), 'utf8'));
  return {
    prepare(sql: string) {
      const st = db.prepare(sql.replace(/\?(\d+)/g, '?'));
      const order = [...sql.matchAll(/\?(\d+)/g)].map((m) => Number(m[1]) - 1);
      return {
        bind: (...v: unknown[]) => {
          const args = order.map((i) => v[i] as never);
          return {
            first: async <T,>() => (st.get(...args) as T) ?? null,
            all: async <T,>() => ({ results: st.all(...args) as T[] }),
            run: async () => st.run(...args),
          };
        },
      };
    },
  };
}

const fizz = getScenario('fizz-frontier')!;
const daily = publishedScenarios().find((s) => s.formats.includes('daily'))!;
const NOW = new Date('2026-12-11T05:00:00Z');
const setup = { seed: 'api-1', side: 'torque', difficulty: 'competitor', format: 'quick' } as const;
const choices = ['price-cut', 'deepen-cut', 'all-in-price-war'];

function harness(store: Store, now = NOW) {
  let n = 0;
  const app = createApp({
    store, scenarios: staticSource(getScenario, daily.slug), now: () => now, allowedOrigins: ['https://battlingbrands.com'],
    random: (k) => { n++; return Uint8Array.from({ length: k }, (_, i) => (n * 31 + i * 7) % 256); },
  });
  const call = (url: string, init: RequestInit & { token?: string } = {}) => app.request(url, {
    ...init, headers: { 'content-type': 'application/json', ...(init.token ? { authorization: `Bearer ${init.token}` } : {}), ...(init.headers ?? {}) },
  });
  const join = async () => (await (await call('/api/players', { method: 'POST' })).json()) as { token: string; alias: string };
  const submit = (token: string, b: unknown) => call('/api/runs', { method: 'POST', token, body: JSON.stringify(b) });
  return { app, call, join, submit };
}

for (const [name, make] of [['memory', () => new MemoryStore()], ['sqlite (D1 SQL)', () => new D1Store(sqliteD1())]] as const) {
  describe(`ranked runs API (${name})`, () => {
    it('creates anonymous players with generated aliases and never returns the token hash', async () => {
      const h = harness(make());
      const p = await h.join();
      expect(p.token.length).toBeGreaterThan(30);
      expect(p.alias).toMatch(ALIAS_PATTERN);
      const me = await (await h.call('/api/me', { token: p.token })).json() as Record<string, unknown>;
      expect(me.alias).toBe(p.alias);
      expect(JSON.stringify(me)).not.toContain('tokenHash');
      expect((await h.call('/api/me', { token: 'nope' })).status).toBe(401);
    });

    it('scores by server replay, stores a run once, and ranks the best run per player', async () => {
      const h = harness(make());
      const a = await h.join(), b = await h.join();
      const real = scoreSession(fizz, replay(fizz, setup, choices).state).score;
      const r1 = await h.submit(a.token, { slug: 'fizz-frontier', version: fizz.version, setup, choices });
      expect(r1.status).toBe(201);
      const j1 = await r1.json() as { score: number; rank: number; players: number };
      expect(j1.score).toBe(real);
      expect(j1).toMatchObject({ rank: 1, players: 1 });
      expect((await h.submit(a.token, { slug: 'fizz-frontier', version: fizz.version, setup, choices })).status).toBe(200);
      await h.submit(b.token, { slug: 'fizz-frontier', version: fizz.version, setup: { ...setup, seed: 'other' }, choices });
      const cohort = cohortKey('fizz-frontier', fizz.version, setup);
      const r = await (await h.call(`/api/rankings?cohort=${encodeURIComponent(cohort)}`, { token: b.token })).json() as { players: number; rows: { alias: string; you: boolean }[]; you: { rank: number } };
      expect(r.players).toBe(2);
      expect(r.rows).toHaveLength(2);
      expect(r.rows.filter((x) => x.you)).toHaveLength(1);
      expect(r.you.rank).toBeGreaterThanOrEqual(1);
    });

    it('rejects forged, unfinished, unauthenticated and stale submissions', async () => {
      const h = harness(make());
      const a = await h.join();
      const ok = { slug: 'fizz-frontier', version: fizz.version, setup, choices };
      expect((await h.call('/api/runs', { method: 'POST', body: JSON.stringify(ok) })).status).toBe(401);
      expect((await h.submit(a.token, { ...ok, choices: ['price-cut', 'retail-partnership', 'harvest-cash'] })).status).toBe(400);
      expect((await h.submit(a.token, { ...ok, choices: choices.slice(0, 1) })).status).toBe(400);
      expect((await h.submit(a.token, { ...ok, version: fizz.version + 1 })).status).toBe(409);
      expect((await h.submit(a.token, { ...ok, score: 1000 })).status).toBe(400);
      expect((await h.submit(a.token, { ...ok, slug: 'nope' })).status).toBe(404);
    });

    it('daily: only today or yesterday, only the daily seed, and the first finished run is the official one', async () => {
      const store = make();
      const h = harness(store);
      const a = await h.join();
      const date = '2026-12-11';
      const side = daily.companies.find((c) => c.playable)!.id;
      const dsetup = { seed: `daily-${date}-competitor`, side, difficulty: 'competitor', format: 'daily' } as const;
      const play = (s: typeof dsetup, pick: 0 | 1) => {
        let st = createSession(daily, s); const ch: string[] = [];
        while (st.status === 'active') {
          const avail = availableOptions(daily, st).filter((v) => v.affordable);
          const id = avail[Math.min(pick, avail.length - 1)]!.option.id; ch.push(id); st = applyTurn(daily, st, id).state;
        }
        return ch;
      };
      const first = play(dsetup, 0), second = play(dsetup, 1);
      const r1 = await (await h.submit(a.token, { slug: daily.slug, version: daily.version, setup: dsetup, choices: first, dailyDate: date })).json() as { counted: boolean };
      expect(r1.counted).toBe(true);
      const r2 = await h.submit(a.token, { slug: daily.slug, version: daily.version, setup: dsetup, choices: second, dailyDate: date });
      if (JSON.stringify(first) !== JSON.stringify(second)) expect(((await r2.json()) as { counted: boolean }).counted).toBe(false);
      expect((await h.submit(a.token, { slug: daily.slug, version: daily.version, setup: { ...dsetup, seed: 'my-own-seed' }, choices: first, dailyDate: date })).status).toBe(400);
      expect((await h.submit(a.token, { slug: daily.slug, version: daily.version, setup: { ...dsetup, seed: 'daily-2026-12-01-competitor' }, choices: first, dailyDate: '2026-12-01' })).status).toBe(409);
      expect((await h.submit(a.token, { slug: daily.slug, version: daily.version, setup, choices, dailyDate: date })).status).toBe(400);
    });

    it('rate-limits runs per player per hour', async () => {
      const store = make();
      let n = 0;
      const app = createApp({ store, scenarios: staticSource(getScenario, daily.slug), now: () => NOW, runsPerHour: 2, random: (k) => { n++; return Uint8Array.from({ length: k }, (_, i) => (n * 13 + i) % 256); } });
      const tok = ((await (await app.request('/api/players', { method: 'POST' })).json()) as { token: string }).token;
      const send = (seed: string) => app.request('/api/runs', { method: 'POST', headers: { 'content-type': 'application/json', authorization: `Bearer ${tok}` }, body: JSON.stringify({ slug: 'fizz-frontier', version: fizz.version, setup: { ...setup, seed }, choices }) });
      expect((await send('a')).status).toBe(201);
      expect((await send('b')).status).toBe(201);
      expect((await send('c')).status).toBe(429);
    });

    it('rerolls aliases up to a limit, exports and deletes everything for a player', async () => {
      const h = harness(make());
      const a = await h.join();
      await h.submit(a.token, { slug: 'fizz-frontier', version: fizz.version, setup, choices });
      for (let i = 0; i < 5; i++) expect((await h.call('/api/me/alias', { method: 'POST', token: a.token })).status).toBe(200);
      expect((await h.call('/api/me/alias', { method: 'POST', token: a.token })).status).toBe(429);
      const exp = await (await h.call('/api/me/export', { token: a.token })).json() as { runs: unknown[] };
      expect(exp.runs).toHaveLength(1);
      expect(JSON.stringify(exp)).not.toMatch(/playerId|tokenHash/);
      expect((await h.call('/api/me', { method: 'DELETE', token: a.token })).status).toBe(200);
      expect((await h.call('/api/me', { token: a.token })).status).toBe(401);
      const cohort = cohortKey('fizz-frontier', fizz.version, setup);
      const r = await (await h.call(`/api/rankings?cohort=${encodeURIComponent(cohort)}`)).json() as { players: number };
      expect(r.players).toBe(0);
    });
  });
}

describe('API edges', () => {
  it('CORS allows only configured origins', async () => {
    const h = harness(new MemoryStore());
    const ok = await h.call('/api/health', { headers: { origin: 'https://battlingbrands.com' } });
    expect(ok.headers.get('access-control-allow-origin')).toBe('https://battlingbrands.com');
    const bad = await h.call('/api/health', { headers: { origin: 'https://evil.example' } });
    expect(bad.headers.get('access-control-allow-origin')).toBeNull();
  });
  it('rejects malformed cohorts', async () => {
    const h = harness(new MemoryStore());
    expect((await h.call("/api/rankings?cohort=x' OR 1=1")).status).toBe(400);
  });
  it('local app still serves the catalog', async () => {
    expect((await localApp().request('/api/scenarios')).status).toBe(200);
  });
});

describe('remote content source', () => {
  it('manifest is current for every published scenario', async () => {
    const m = manifest as Manifest;
    expect(m.dailySlug).toBe(daily.slug);
    for (const s of publishedScenarios()) {
      const file = path.resolve(__dirname, `../../../content/scenarios/${s.slug}.json`);
      expect(m.scenarios[s.slug]?.version).toBe(s.version);
      expect(m.scenarios[s.slug]?.sha256).toBe(await sha256Hex(fs.readFileSync(file)));
    }
  });
  it('loads matching files and refuses tampered ones', async () => {
    const text = fs.readFileSync(path.resolve(__dirname, '../../../content/scenarios/fizz-frontier.json'), 'utf8');
    const good = remoteSource(manifest as Manifest, 'https://battlingbrands.com', (async () => new Response(text)) as unknown as typeof fetch);
    expect((await good.get('fizz-frontier'))?.slug).toBe('fizz-frontier');
    const bad = remoteSource(manifest as Manifest, 'https://battlingbrands.com', (async () => new Response(text.replace('Torque', 'T0rque'))) as unknown as typeof fetch);
    await expect(bad.get('fizz-frontier')).rejects.toThrow('content_hash_mismatch');
    expect(await good.get('not-a-scenario')).toBeUndefined();
  });
});
