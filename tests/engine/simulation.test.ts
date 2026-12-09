import { describe, expect, it } from 'vitest';
import { applyTurn, createSession, availableOptions, hashState, replay, scoreSession, stableStringify, type GameState, type TurnResult } from '@bb/engine';
import type { Difficulty } from '@bb/schema';
import { fizz, randomPolicy } from './helpers';

const DIFFS: Difficulty[] = ['explorer', 'competitor', 'executive', 'legend'];

function checkInvariants(r: TurnResult, prevState: GameState, next: GameState) {
  // Ledger reconciliation for every company
  for (const L of r.ledgers) {
    const expected = L.cashStartCents - L.actionOpexCents - L.capexCents + L.otherItemsCents + L.borrowingCents
      + L.revenueCents - L.cogsCents - L.fixedCostCents - L.interestCents - L.debtRepaymentCents;
    expect(L.cashEndCents).toBe(expected);
    expect(L.grossProfitCents).toBe(L.revenueCents - L.cogsCents);
    expect(L.operatingProfitCents).toBe(L.grossProfitCents - L.fixedCostCents - L.actionOpexCents - L.interestCents + L.otherItemsCents);
    expect(L.revenueCents).toBe(L.unitsSold * L.priceCents);
    expect(L.unitsSold).toBeGreaterThanOrEqual(0);
    expect(L.unitsSold).toBeLessThanOrEqual(L.capacity);
    expect(Number.isSafeInteger(L.cashEndCents)).toBe(true);
  }
  // Market conservation
  expect(r.totalUnitsSold + r.unmetDemandUnits).toBe(r.totalDemandUnits);
  const shares = r.after.map((a) => a.shareBp);
  if (r.totalUnitsSold > 0) expect(shares.reduce((a, b) => (a ?? 0) + (b ?? 0), 0)).toBe(10000);
  else expect(shares.every((s) => s === null)).toBe(true);
  // Index ranges
  for (const c of next.companies) for (const f of ['awareness', 'loyalty', 'trust', 'innovation', 'distribution', 'risk'] as const) {
    expect(c[f]).toBeGreaterThanOrEqual(0); expect(c[f]).toBeLessThanOrEqual(10000);
  }
  expect(() => stableStringify(next)).not.toThrow(); // throws on NaN/Infinity
  expect(next.round).toBe(prevState.round + 1);
}

describe('G04: 1,000 seeded simulations', () => {
  it('ledgers reconcile, shares total 100%, no NaN or impossible units', () => {
    const s = fizz();
    let runs = 0, turns = 0;
    for (let i = 0; i < 1000; i++) {
      const diff = DIFFS[i % 3]!;
      const side = i % 2 ? 'lumen' : 'torque';
      let st = createSession(s, { seed: `prop-${i}`, side, difficulty: diff, format: 'quick' });
      const policy = randomPolicy(`policy-${i}`);
      while (st.status === 'active') {
        const id = policy(s, st);
        const { state, result } = applyTurn(s, st, id);
        checkInvariants(result, st, state);
        st = state; turns++;
      }
      expect(['complete', 'insolvent']).toContain(st.status);
      const sc = scoreSession(s, st);
      expect(sc.score).toBeGreaterThanOrEqual(0);
      expect(sc.score).toBeLessThanOrEqual(1000);
      runs++;
    }
    expect(runs).toBe(1000);
    expect(turns).toBe(3000);
  });
});

describe('G03 groundwork: determinism', () => {
  it('same scenario/version/seed/choices produce identical state hashes', () => {
    const s = fizz();
    const setup = { seed: 'det-1', side: 'lumen', difficulty: 'competitor' as const, format: 'quick' as const };
    const a = replay(s, setup, ['marketing-blitz', 'sustain-campaign', 'rewards-program']);
    const b = replay(s, setup, ['marketing-blitz', 'sustain-campaign', 'rewards-program']);
    expect(hashState(a.state)).toBe(hashState(b.state));
    expect(a.results.map((r) => r.stateHash)).toEqual(b.results.map((r) => r.stateHash));
  });
  it('input state is never mutated', () => {
    const s = fizz();
    const st = createSession(s, { seed: 'mut', side: 'torque', difficulty: 'explorer', format: 'quick' });
    const before = stableStringify(st);
    applyTurn(s, st, 'price-cut');
    expect(stableStringify(st)).toBe(before);
  });
  it('golden snapshot of a fixed playthrough', () => {
    const s = fizz();
    const out = replay(s, { seed: 'golden-001', side: 'lumen', difficulty: 'competitor', format: 'quick' }, ['distribution-push', 'retail-partnership', 'rewards-program']);
    expect(out.results.map((r) => ({
      round: r.round, rival: r.rivalAction?.id ?? null, event: r.event?.id ?? null, risk: r.riskTriggered?.label ?? null,
      due: r.dueEffects.map((d) => d.label), hash: r.stateHash,
      ledgers: r.ledgers.map((l) => [l.companyId, l.unitsSold, l.revenueCents, l.operatingProfitCents, l.cashEndCents]),
      shares: r.after.map((a) => a.shareBp),
    }))).toMatchSnapshot();
    expect(scoreSession(s, out.state)).toMatchSnapshot();
  });
});

describe('available options', () => {
  it('every reachable state offers 3 to 5 affordable options', () => {
    const s = fizz();
    for (const diff of DIFFS) for (const side of ['lumen', 'torque']) {
      const visit = (st: GameState) => {
        if (st.status !== 'active') return;
        const opts = availableOptions(s, st);
        const affordable = opts.filter((o) => o.affordable);
        expect(opts.length).toBeGreaterThanOrEqual(3);
        expect(opts.length).toBeLessThanOrEqual(5);
        expect(affordable.length).toBeGreaterThanOrEqual(3);
        for (const o of affordable) visit(applyTurn(s, st, o.option.id).state);
      };
      for (let i = 0; i < 5; i++) visit(createSession(s, { seed: `reach-${i}`, side, difficulty: diff, format: 'quick' }));
    }
  });
});
