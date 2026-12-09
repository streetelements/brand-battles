import { describe, expect, it } from 'vitest';
import { app } from '../src/index';
import { getScenario } from '@bb/content';
import { replay, scoreSession, hashState } from '@bb/engine';

const post = (body: unknown) => app.request('/api/verify', { method: 'POST', body: JSON.stringify(body), headers: { 'content-type': 'application/json' } });
const setup = { seed: 'api-1', side: 'torque', difficulty: 'competitor', format: 'quick' } as const;
const choices = ['price-cut', 'deepen-cut', 'all-in-price-war'];

describe('worker API', () => {
  it('lists published scenarios', async () => {
    const r = await app.request('/api/scenarios');
    expect(r.status).toBe(200);
    const j = await r.json() as { scenarios: { slug: string }[] };
    expect(j.scenarios.map((s) => s.slug)).toEqual(expect.arrayContaining(['fizz-frontier', 'coca-cola-vs-pepsi', 'nike-vs-adidas', 'spin-cycle', 'heat-check', 'bb001-s01-pepsi-challenge', 'bb001-s05-global-domination']));
  });
  it('G03/G12: server replay matches local engine and flags forged scores', async () => {
    const s = getScenario('fizz-frontier')!;
    const local = replay(s, setup, choices);
    const real = scoreSession(s, local.state).score;
    const ok = await (await post({ scenarioId: 'fizz-frontier', version: 3, setup, choices, claimedStateHash: hashState(local.state), claimedScore: real })).json() as any;
    expect(ok.verified).toBe(true);
    expect(ok.stateHash).toBe(hashState(local.state));
    expect(ok.hashMatches).toBe(true);
    expect(ok.score).toBe(real);
    const forged = await (await post({ scenarioId: 'fizz-frontier', version: 3, setup, choices, claimedScore: 999 })).json() as any;
    expect(forged.scoreMatches).toBe(false);
    expect(forged.score).toBe(real);
  });
  it('G12: tampered choices are rejected', async () => {
    const r = await post({ scenarioId: 'fizz-frontier', version: 3, setup, choices: ['price-cut', 'retail-partnership', 'harvest-cash'] });
    expect(r.status).toBe(400);
    expect(((await r.json()) as any).error).toBe('ineligible');
  });
  it('rejects malformed, extra-field and stale-version requests', async () => {
    expect((await post({ scenarioId: 'fizz-frontier' })).status).toBe(400);
    expect((await post({ scenarioId: 'fizz-frontier', version: 3, setup, choices, role: 'admin' })).status).toBe(400);
    expect((await post({ scenarioId: 'fizz-frontier', version: 2, setup, choices })).status).toBe(409);
    const bad = await app.request('/api/verify', { method: 'POST', body: '{not json', headers: { 'content-type': 'application/json' } });
    expect(bad.status).toBe(400);
  });
});
