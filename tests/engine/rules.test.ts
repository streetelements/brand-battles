import { getScenario } from '@bb/content';
import { describe, expect, it } from 'vitest';
import { applyTurn, availableOptions, createSession, EngineError, replay, rivalWeights, scoreSession, type GameState } from '@bb/engine';
import { safeParseScenario, type Scenario, type Difficulty } from '@bb/schema';
import { advisorPolicy, firstShownPolicy, fizz, randomPolicy, rolloutPolicy } from './helpers';

const clone = <T>(v: T): T => JSON.parse(JSON.stringify(v));

describe('G06: delayed effects and rival response change later rounds', () => {
  it('distribution push lands next round and unlocks the retailer deal', () => {
    const s = fizz();
    const st0 = createSession(s, { seed: 'g06', side: 'lumen', difficulty: 'competitor', format: 'quick' });
    const { state: st1, result: r1 } = applyTurn(s, st0, 'distribution-push');
    expect(r1.after.find((c) => c.id === 'lumen')!.capacity).toBe(65000); // nothing yet
    expect(st1.pending.length).toBe(1);
    expect(availableOptions(s, st1).map((o) => o.option.id)).toContain('retail-partnership');
    const alt = applyTurn(s, st0, 'conserve').state;
    expect(availableOptions(s, alt).map((o) => o.option.id)).not.toContain('retail-partnership');
    const { result: r2 } = applyTurn(s, st1, 'sustain-campaign');
    expect(r2.dueEffects.map((d) => d.label)).toContain('New coolers and co-packer line come online');
    expect(r2.ledgers.find((l) => l.companyId === 'lumen')!.capacity).toBe(80000);
  });
  it('a price cut makes the rival far more likely to match', () => {
    const s = fizz();
    const st0 = createSession(s, { seed: 'g06b', side: 'torque', difficulty: 'competitor', format: 'quick' });
    const afterCut = { ...clone(st0), lastPlayerTags: ['price'] };
    const w = (st: GameState) => {
      const ws = rivalWeights(s, st, 1, 10000);
      const total = ws.reduce((a, b) => a + b.weight, 0);
      return ws.find((x) => x.action.id === 'match-price')!.weight / total;
    };
    expect(w(afterCut)).toBeGreaterThan(w(st0) * 5);
  });
  it('a price cut unlocks price follow-ups, and a quality issue unlocks the recall', () => {
    const s = fizz();
    const st0 = createSession(s, { seed: 'g06c', side: 'lumen', difficulty: 'competitor', format: 'quick' });
    const st1 = applyTurn(s, st0, 'price-cut').state;
    const ids = availableOptions(s, st1).map((o) => o.option.id);
    expect(ids).toContain('restore-price');
    expect(ids).toContain('deepen-cut');
    const forced = { ...clone(st1), globalFlags: ['quality-issue'], round: 2, choices: ['price-cut', 'lean-suppliers'] };
    const r3 = availableOptions(s, forced).map((o) => o.option.id);
    expect(r3).toContain('voluntary-recall');
    expect(r3).not.toContain('premium-edition');
  });
});

describe('input validation', () => {
  const s = fizz();
  const st = createSession(s, { seed: 'val', side: 'lumen', difficulty: 'competitor', format: 'quick' });
  const code = (f: () => unknown) => { try { f(); } catch (e) { return (e as EngineError).code; } return 'none'; };
  it('rejects unknown, ineligible and unaffordable options and finished games', () => {
    expect(code(() => applyTurn(s, st, 'not-an-option'))).toBe('invalid_option');
    expect(code(() => applyTurn(s, st, 'restore-price'))).toBe('invalid_option'); // belongs to round 2
    const st1 = applyTurn(s, st, 'conserve').state;
    expect(code(() => applyTurn(s, st1, 'retail-partnership'))).toBe('ineligible');
    const broke = clone(st); broke.companies.find((c) => c.id === 'lumen')!.cashCents = 100;
    expect(code(() => applyTurn(s, broke, 'marketing-blitz'))).toBe('unaffordable');
    const done = replay(s, { seed: 'val', side: 'lumen', difficulty: 'competitor', format: 'quick' }, ['conserve', 'sustain-campaign', 'rewards-program']).state;
    expect(code(() => applyTurn(s, done, 'conserve'))).toBe('game_over');
    expect(code(() => createSession(s, { seed: 'x', side: 'others', difficulty: 'competitor', format: 'quick' }))).toBe('invalid_setup');
    const noCampaign = getScenario('spin-cycle')!;
    expect(code(() => createSession(noCampaign, { seed: 'x', side: 'suds-city', difficulty: 'competitor', format: 'campaign' }))).toBe('invalid_setup');
  });
  it('rejects a tampered choice list on replay', () => {
    expect(() => replay(s, { seed: 'v', side: 'lumen', difficulty: 'competitor', format: 'quick' }, ['conserve', 'retail-partnership', 'rewards-program'])).toThrow(EngineError);
  });
});

describe('G15 groundwork: schema rejects malformed content', () => {
  const base = () => clone(fizz()) as unknown as Record<string, any>;
  it('accepts the published fixture', () => { expect(safeParseScenario(fizz()).success).toBe(true); });
  it('rejects arbitrary code, unknown fields and out-of-range effects', () => {
    const bad1 = base(); bad1.rounds[0].options[0].effects.push({ op: 'eval', code: 'process.exit()' });
    const bad2 = base(); bad2.rounds[0].options[0].effects.push({ op: 'add', target: 'self', field: '__proto__', value: 1 });
    const bad3 = base(); bad3.rounds[0].options[0].effects.push({ op: 'multiply', target: 'self', field: 'priceCents', factorBp: 999999 });
    const bad4 = base(); bad4.objectives[0].weight = 99;
    const bad5 = base(); bad5.fictional = false; // non-fictional needs sourced claims
    const bad6 = base(); bad6.rounds[0].options[0].costCents = 12.5; // money must be integer cents
    for (const b of [bad1, bad2, bad3, bad4, bad5, bad6]) expect(safeParseScenario(b).success).toBe(false);
  });
});

describe('insolvency is handled, not a dead end', () => {
  it('ends the session as insolvent and caps the score', () => {
    const s = clone(fizz()) as Scenario;
    s.companies[0]!.initial.cashCents = 1_000_000; // $10k cash
    s.companies[0]!.initial.fixedCostCents = 8_000_000; // $80k overhead exceeds gross profit
    const st = createSession(s, { seed: 'broke', side: 'lumen', difficulty: 'competitor', format: 'quick' });
    const { state } = applyTurn(s, st, 'conserve');
    expect(state.status).toBe('insolvent');
    expect(scoreSession(s, state).score).toBeLessThanOrEqual(250);
    expect(availableOptions(s, state)).toEqual([]);
  });
});

describe('G05: option order does not reward blind play', () => {
  it('first-shown policy does not systematically beat an informed policy', () => {
    const s = fizz();
    const report: Record<string, { first: number; advisor: number; random: number; informed: number }> = {};
    for (const diff of ['explorer', 'competitor', 'executive'] as Difficulty[]) for (const side of ['lumen', 'torque']) {
      const avg = (policy: (sc: Scenario, st: GameState) => string, tag: string) => {
        let t = 0;
        for (let i = 0; i < 120; i++) {
          let st = createSession(s, { seed: `g05-${i}`, side, difficulty: diff, format: 'quick' });
          const pol = tag === 'random' ? randomPolicy(`r-${i}`) : policy;
          while (st.status === 'active') st = applyTurn(s, st, pol(s, st)).state;
          t += scoreSession(s, st).score;
        }
        return Math.round(t / 120);
      };
      const first = avg(firstShownPolicy, 'first');
      const informed = avg(rolloutPolicy, 'informed');
      const advisor = avg(advisorPolicy, 'advisor');
      const random = avg(firstShownPolicy, 'random');
      report[`${diff}/${side}`] = { first, advisor, random, informed };
      expect(Math.abs(first - random)).toBeLessThan(40); // display order behaves like chance
      expect(informed).toBeGreaterThan(first + 25); // thinking ahead beats tapping the first card
    }
    console.log('G05 calibration (mean score, 120 seeds each):', JSON.stringify(report));
  });
});

describe('Executive difficulty: leveraged start creates real liquidity pressure', () => {
  const run = (policy: (s: Scenario, st: GameState) => string, seeds: number, side = 'lumen') => {
    const s = fizz();
    let insolvent = 0;
    for (let i = 0; i < seeds; i++) {
      let st = createSession(s, { seed: `exec-${i}`, side, difficulty: 'executive', format: 'quick' });
      while (st.status === 'active') st = applyTurn(s, st, policy(s, st)).state;
      if (st.status === 'insolvent') insolvent++;
    }
    return insolvent / seeds;
  };
  it('starts with the loan in cash and debt, scores cash against own money only', () => {
    const s = fizz();
    const st = createSession(s, { seed: 'loan', side: 'torque', difficulty: 'executive', format: 'quick' });
    const p = st.companies.find((c) => c.id === 'torque')!;
    expect(st.loan).toEqual({ principalCents: 5_000_000, dueRound: 3 });
    expect(p.debtCents).toBe(5_000_000);
    expect(p.cashCents).toBe(9_000_000 + 5_000_000);
    expect(st.playerStartCashCents).toBe(9_000_000);
    expect(p.fixedCostCents).toBe(3_000_000);
    const rival = st.companies.find((c) => c.id === 'lumen')!;
    expect(rival.debtCents).toBe(0);
    expect(rival.fixedCostCents).toBe(2_500_000);
  });
  it('repays the principal in round 3 as a financing flow, not operating profit', () => {
    const s = fizz();
    const out = replay(s, { seed: 'loan-r3', side: 'lumen', difficulty: 'executive', format: 'quick' }, ['conserve', 'sustain-campaign', 'rewards-program']);
    const r3 = out.results[2]!.ledgers.find((l) => l.companyId === 'lumen')!;
    expect(r3.debtRepaymentCents).toBe(5_000_000);
    expect(r3.operatingProfitCents).toBe(r3.grossProfitCents - r3.fixedCostCents - r3.actionOpexCents - r3.interestCents + r3.otherItemsCents);
    expect(out.state.companies.find((c) => c.id === 'lumen')!.debtCents).toBe(0);
    expect(out.state.status).toBe('complete');
  });
  it('reckless spending goes broke; careful play survives', () => {
    const spender = (s: Scenario, st: GameState) => availableOptions(s, st).filter((v) => v.affordable)
      .sort((a, b) => b.option.costCents - a.option.costCents || a.option.id.localeCompare(b.option.id))[0]!.option.id;
    const careful = (s: Scenario, st: GameState) => {
      const ids = availableOptions(s, st).filter((v) => v.affordable).map((v) => v.option.id);
      return ['conserve', 'lean-suppliers', 'restore-price', 'harvest-cash', 'rewards-program', 'voluntary-recall'].find((x) => ids.includes(x)) ?? ids.sort()[0]!;
    };
    expect(run(spender, 60)).toBeGreaterThan(0.9);
    expect(run(careful, 60)).toBeLessThan(0.05);
    expect(run(careful, 60, 'torque')).toBeLessThan(0.05);
  });
  it('explorer and competitor have no loan', () => {
    const s = fizz();
    for (const d of ['explorer', 'competitor'] as const) expect(createSession(s, { seed: 'x', side: 'lumen', difficulty: d, format: 'quick' }).loan).toBeNull();
  });
});

describe('Legend, the fourth difficulty', () => {
  it('exists for every scenario, starts like Executive, and the rival never holds course', async () => {
    const { SCENARIOS } = await import('@bb/content');
    for (const s of SCENARIOS) {
      const ex = s.difficultyProfiles.executive!, lg = s.difficultyProfiles.legend!;
      expect(lg.label).toBe('Legend');
      expect(lg.startingCashBp).toBe(ex.startingCashBp);
      expect(lg.fixedCostBp).toBe(ex.fixedCostBp);
      expect(lg.loan).toEqual(ex.loan);
      expect(lg.rivalPassBp).toBe(0);
      expect(lg.rivalAggressionBp).toBeGreaterThanOrEqual(ex.rivalAggressionBp);
      const side = s.companies.find((c) => c.playable)!.id;
      let st = createSession(s, { seed: 'legend', side, difficulty: 'legend', format: 'quick' });
      while (st.status === 'active') {
        const r = applyTurn(s, st, availableOptions(s, st).find((v) => v.affordable)!.option.id);
        if (r.rivalAction) expect(r.rivalAction.id).not.toBe('hold');
        st = r.state;
      }
    }
  });
});

describe('Per-company Executive overhead', () => {
  it('sideFixedCostBp overrides fixedCostBp only for the named company', () => {
    const base = getScenario('fizz-frontier')!;
    const ex = base.difficultyProfiles.executive!;
    const s: Scenario = { ...base, difficultyProfiles: { ...base.difficultyProfiles, executive: { ...ex, sideFixedCostBp: { lumen: 20000 } } } };
    const init = (id: string) => base.companies.find((c) => c.id === id)!.initial.fixedCostCents;
    const lumen = createSession(s, { seed: 'o', side: 'lumen', difficulty: 'executive', format: 'quick' });
    const torque = createSession(s, { seed: 'o', side: 'torque', difficulty: 'executive', format: 'quick' });
    expect(lumen.companies.find((c) => c.id === 'lumen')!.fixedCostCents).toBe(Math.floor(init('lumen') * 2));
    expect(torque.companies.find((c) => c.id === 'torque')!.fixedCostCents).toBe(Math.floor((init('torque') * ex.fixedCostBp) / 10000));
  });
});
