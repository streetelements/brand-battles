import { describe, expect, it } from 'vitest';
import { CAMPAIGNS, COLLECTIONS, campaignScenarios, getCampaignDetail, getScenario, getScenarioByScenarioId } from '@bb/content';
import { applyTurn, availableOptions, createSession, extractCarry, hashState, planNextScenario, replay, type CampaignCarry, type GameState } from '@bb/engine';
import { CampaignDetail, type Scenario } from '@bb/schema';
import { randomPolicy } from './helpers';

const playThrough = (s: Scenario, setup: Parameters<typeof createSession>[1], pick: (st: GameState) => string, carry?: CampaignCarry) => {
  let st = createSession(s, setup, carry);
  while (st.status === 'active') st = applyTurn(s, st, pick(st)).state;
  return st;
};
const first = (s: Scenario) => (st: GameState) => availableOptions(s, st).find((v) => v.eligible && v.affordable)!.option.id;

describe('Registry (Milestone 2)', () => {
  it('holds all 78 campaigns in 6 collections with stable, unique IDs', () => {
    expect(CAMPAIGNS).toHaveLength(78);
    expect(COLLECTIONS).toHaveLength(6);
    expect(CAMPAIGNS.map((c) => c.id)).toEqual(Array.from({ length: 78 }, (_, i) => `BB${String(i + 1).padStart(3, '0')}`));
    for (const c of CAMPAIGNS) {
      const col = COLLECTIONS.find((x) => x.id === c.collection)!;
      expect(c.id >= col.firstId && c.id <= col.lastId).toBe(true);
      expect(c.phase).toBe(col.phase);
    }
  });
});

describe('BB001 campaign (Milestones 3 and 4)', () => {
  const detail = getCampaignDetail('BB001')!;
  const scen = campaignScenarios('BB001');
  it('has five independently playable scenarios with stable IDs, each fully sourced', () => {
    expect(scen.map((x) => x.entry.scenarioId)).toEqual(['BB001-S01', 'BB001-S02', 'BB001-S03', 'BB001-S04', 'BB001-S05']);
    for (const { scenario } of scen) {
      expect(scenario.campaignId).toBe('BB001');
      expect(scenario.fictional).toBe(false);
      for (const r of scenario.rounds) expect(scenario.history!.rounds[r.id]!.sourceIds.length).toBeGreaterThan(0);
      for (const side of ['coca-cola', 'pepsi']) {
        const st = createSession(scenario, { seed: 'x', side, difficulty: 'competitor', format: 'quick' });
        expect(availableOptions(scenario, st).filter((v) => v.eligible).length).toBeGreaterThanOrEqual(3);
      }
      expect(scenario.estimatedMinutes).toBeGreaterThanOrEqual(10);
    }
    expect(getScenarioByScenarioId('BB001-S04')!.slug).toBe('bb001-s04-new-coke-decision');
  });

  it('carries the business forward instead of resetting to history', () => {
    const s1 = getScenario('bb001-s01-pepsi-challenge')!, s2 = getScenario('bb001-s02-diet-cola-battle')!;
    const end = playThrough(s1, { seed: 'c1', side: 'pepsi', difficulty: 'competitor', format: 'quick' }, first(s1));
    const carry = extractCarry(end);
    const next = createSession(s2, { seed: 'c2', side: 'pepsi', difficulty: 'competitor', format: 'quick' }, carry);
    const was = end.companies.find((c) => c.id === 'pepsi')!, now = next.companies.find((c) => c.id === 'pepsi')!;
    expect(now.cashCents).toBe(was.cashCents);
    expect(now.debtCents).toBe(was.debtCents);
    expect(now.priceCents).toBe(was.priceCents);
    expect(now.flags).toEqual(was.flags);
    expect(next.carriedFrom).toBe(s1.id);
    const standalone = createSession(s2, { seed: 'c2', side: 'pepsi', difficulty: 'competitor', format: 'quick' });
    expect(standalone.companies.find((c) => c.id === 'pepsi')!.cashCents).not.toBe(now.cashCents);
    expect(carry.history).toEqual([{ scenarioId: s1.id, choices: end.choices }]);
  });

  it('consequences cross scenario boundaries: keeping a rejected formula costs trust abroad', () => {
    const s4 = getScenario('bb001-s04-new-coke-decision')!, s5 = getScenario('bb001-s05-global-domination')!;
    const kept = playThrough(s4, { seed: 'k', side: 'coca-cola', difficulty: 'competitor', format: 'quick' },
      (st) => (st.round === 0 ? 's04-c-replace' : st.round === 1 ? 's04-c-stay' : 's04-c-hold-r3'));
    const restored = playThrough(s4, { seed: 'k', side: 'coca-cola', difficulty: 'competitor', format: 'quick' },
      (st) => (st.round === 0 ? 's04-c-replace' : st.round === 1 ? 's04-c-restore' : 's04-c-hold-r3'));
    expect(kept.companies.find((c) => c.id === 'coca-cola')!.flags).toContain('new-formula');
    const trustIn = (end: GameState) => {
      const before = end.companies.find((c) => c.id === 'coca-cola')!.trust;
      const st = createSession(s5, { seed: 'g', side: 'coca-cola', difficulty: 'competitor', format: 'quick' }, extractCarry(end));
      return st.companies.find((c) => c.id === 'coca-cola')!.trust - before;
    };
    expect(trustIn(kept)).toBe(-1200);
    expect(trustIn(restored)).toBe(0);
  });

  it('a full five-scenario campaign replays to identical hashes', () => {
    const run = () => {
      let carry: CampaignCarry | undefined;
      const hashes: string[] = [];
      for (const { scenario } of scen) {
        const setup = { seed: `run:${scenario.scenarioId}`, side: 'coca-cola', difficulty: 'competitor' as const, format: 'quick' as const };
        const pol = randomPolicy(`p-${scenario.scenarioId}`);
        let st = createSession(scenario, setup, carry);
        const choices: string[] = [];
        while (st.status === 'active') { const id = pol(scenario, st); choices.push(id); st = applyTurn(scenario, st, id).state; }
        expect(hashState(replay(scenario, setup, choices, carry).state)).toBe(hashState(st));
        hashes.push(hashState(st));
        if (st.status !== 'complete') break;
        carry = extractCarry(st, carry);
      }
      return hashes;
    };
    expect(run()).toEqual(run());
  });

  it('Executive loan: the difficulty loan only in the first scenario, a per-company bridge loan in later ones, never on top of an unpaid loan', () => {
    const s1 = getScenario('bb001-s01-pepsi-challenge')!, s2 = getScenario('bb001-s02-diet-cola-battle')!;
    const end = playThrough(s1, { seed: 'e', side: 'coca-cola', difficulty: 'executive', format: 'quick' }, first(s1));
    expect(end.status).toBe('complete');
    const carry = extractCarry(end);
    expect(carry.loan).toBeNull();
    const bridge = s2.difficultyProfiles.executive!.sideCampaignLoanCents?.['coca-cola'];
    expect(bridge).toBeGreaterThan(0);
    const next = createSession(s2, { seed: 'e2', side: 'coca-cola', difficulty: 'executive', format: 'quick' }, carry);
    expect(next.loan).toEqual({ principalCents: bridge, dueRound: s2.rounds.length });
    expect(next.companies.find((c) => c.id === 'coca-cola')!.cashCents).toBe(carry.companies['coca-cola']!.cashCents + bridge!);
    expect(next.playerStartCashCents).toBe(carry.companies['coca-cola']!.cashCents);
    // Competitor never takes one; neither does a standalone start of the same scenario.
    const comp = createSession(s2, { seed: 'e2', side: 'coca-cola', difficulty: 'competitor', format: 'quick' }, carry);
    expect(comp.loan).toBeNull();
    expect(createSession(s2, { seed: 'e2', side: 'coca-cola', difficulty: 'executive', format: 'quick' }).loan?.principalCents).toBe(s2.difficultyProfiles.executive!.loan?.principalCents);
    // An unpaid loan carries over with its remaining term, and no bridge loan is added on top.
    const owed: CampaignCarry = { ...carry, loan: { principalCents: 5000000, roundsFromNow: 2 }, pending: [{ roundsFromNow: 1, actorId: 'coca-cola', label: 'test', effects: [] }] };
    const st = createSession(s2, { seed: 'e3', side: 'coca-cola', difficulty: 'executive', format: 'quick' }, owed);
    expect(st.loan).toEqual({ principalCents: 5000000, dueRound: 2 });
    expect(st.companies.find((c) => c.id === 'coca-cola')!.cashCents).toBe(carry.companies['coca-cola']!.cashCents);
    expect(st.pending).toEqual([{ dueRound: 1, actorId: 'coca-cola', label: 'test', effects: [] }]);
  });

  it('bridge loans only appear on Executive and Legend, never in a first stage, and the record matches the files', async () => {
    const { readFileSync } = await import('node:fs');
    const rec = JSON.parse(readFileSync('content/generators/balance/campaign-loans.json', 'utf8')) as Record<string, Record<string, number>>;
    for (const id of CAMPAIGNS.filter((c) => c.status !== 'planned').map((c) => c.id)) for (const { entry, scenario } of campaignScenarios(id)) {
      for (const d of ['explorer', 'competitor'] as const) expect(scenario.difficultyProfiles[d]?.sideCampaignLoanCents).toBeUndefined();
      const exec = scenario.difficultyProfiles.executive!.sideCampaignLoanCents ?? {};
      expect(exec).toEqual(entry.order === 1 ? {} : rec[id] ?? {});
      expect(scenario.difficultyProfiles.legend!.sideCampaignLoanCents ?? {}).toEqual(exec);
    }
  });

  it('an insolvent company cannot continue a campaign', () => {
    const s1 = getScenario('bb001-s01-pepsi-challenge')!;
    const st = createSession(s1, { seed: 'x', side: 'pepsi', difficulty: 'competitor', format: 'quick' });
    expect(() => extractCarry(st)).toThrow();
  });

  it('plans scenarios in order, then stops', () => {
    const resolve = (slug: string) => getScenario(slug);
    expect(planNextScenario(detail, resolve, [], null, 'pepsi')!.scenarioId).toBe('BB001-S01');
    expect(planNextScenario(detail, resolve, ['BB001-S01', 'BB001-S02'], null, 'pepsi')!.scenarioId).toBe('BB001-S03');
    expect(planNextScenario(detail, resolve, scen.map((x) => x.entry.scenarioId), null, 'pepsi')).toBeNull();
  });
});

describe('Branching and conditional scenarios (Milestone 5)', () => {
  const base = getCampaignDetail('BB001')!;
  const resolve = (slug: string) => getScenario(slug);
  const s4 = getScenario('bb001-s04-new-coke-decision')!;
  const kept = extractCarry(playThrough(s4, { seed: 'k', side: 'coca-cola', difficulty: 'competitor', format: 'quick' },
    (st) => (st.round === 0 ? 's04-c-replace' : st.round === 1 ? 's04-c-stay' : 's04-c-hold-r3')));
  const restored = extractCarry(playThrough(s4, { seed: 'k', side: 'coca-cola', difficulty: 'competitor', format: 'quick' },
    (st) => (st.round === 0 ? 's04-c-replace' : st.round === 1 ? 's04-c-restore' : 's04-c-hold-r3')));
  const played = ['BB001-S01', 'BB001-S02', 'BB001-S03', 'BB001-S04'];
  // A test-only branch: an alternative S05 that only exists if the new formula was kept.
  const branched = CampaignDetail.parse({ ...base, scenarios: [...base.scenarios,
    { scenarioId: 'BB001-S06', slug: 'bb001-s05-global-domination', order: 5, title: 'Alt', prerequisites: ['BB001-S04'], branchOf: 'BB001-S05',
      when: [{ kind: 'flag', flag: 'new-formula', present: true }, { kind: 'flag', flag: 'formula-restored', present: false }] }] });
  it('takes the branch only when its conditions pass against the carried state', () => {
    expect(planNextScenario(branched, resolve, played, kept, 'coca-cola')!.scenarioId).toBe('BB001-S06');
    expect(planNextScenario(branched, resolve, played, restored, 'coca-cola')!.scenarioId).toBe('BB001-S05');
  });
  it('skips a conditional scenario whose conditions fail, and a branch satisfies later prerequisites', () => {
    const cond = CampaignDetail.parse({ ...base, scenarios: base.scenarios.map((x) => x.scenarioId === 'BB001-S05' ? { ...x, when: [{ kind: 'flag', flag: 'never-set', present: true }] } : x) });
    expect(planNextScenario(cond, resolve, played, kept, 'coca-cola')).toBeNull();
    expect(planNextScenario(branched, resolve, [...played, 'BB001-S06'], kept, 'coca-cola')).toBeNull();
  });
  it('rejects broken campaign graphs', () => {
    expect(() => CampaignDetail.parse({ ...base, scenarios: [...base.scenarios, { ...base.scenarios[0]!, scenarioId: 'BB002-S01' }] })).toThrow();
    expect(() => CampaignDetail.parse({ ...base, scenarios: [{ ...base.scenarios[1]!, prerequisites: ['BB001-S99'] }] })).toThrow();
  });
});

describe('Milestone 6: BB002 and BB003 as five-scenario campaigns', () => {
  const sets = [
    { id: 'BB002', sides: ['nike', 'adidas'], quick: 'nike-vs-adidas' },
    { id: 'BB003', sides: ['netflix', 'blockbuster'], quick: 'bb003-s01-subscription-bet' },
  ] as const;
  for (const c of sets) {
    it(`${c.id} has five sourced, independently playable scenarios with stable IDs`, () => {
      const scen = campaignScenarios(c.id);
      expect(scen.map((x) => x.entry.scenarioId)).toEqual([1, 2, 3, 4, 5].map((n) => `${c.id}-S0${n}`));
      expect(getCampaignDetail(c.id)!.quickBattleSlug).toBe(c.quick);
      for (const { scenario } of scen) {
        expect(scenario.campaignId).toBe(c.id);
        expect(scenario.fictional).toBe(false);
        const ids = new Set(scenario.sources.map((s) => s.id));
        for (const r of scenario.rounds) {
          const h = scenario.history!.rounds[r.id]!;
          expect(h.sourceIds.length).toBeGreaterThan(0);
          for (const sid of h.sourceIds) expect(ids.has(sid)).toBe(true);
        }
        for (const side of c.sides) {
          const st = createSession(scenario, { seed: 'x', side, difficulty: 'competitor', format: 'quick' });
          expect(availableOptions(scenario, st).filter((v) => v.eligible).length).toBeGreaterThanOrEqual(3);
        }
      }
    });

    it(`${c.id} plays as a full campaign for both companies, carrying state and replaying identically`, () => {
      for (const side of c.sides) {
        const run = () => {
          let carry: CampaignCarry | undefined; const played: string[] = []; const hashes: string[] = [];
          const detail = getCampaignDetail(c.id)!;
          for (;;) {
            const next = planNextScenario(detail, getScenario, played, carry ?? null, side);
            if (!next) break;
            const s = getScenario(next.slug)!;
            const st = playThrough(s, { seed: `m6-${next.scenarioId}`, side, difficulty: 'competitor', format: 'quick' }, (st) => randomPolicy('m6')(s, st), carry);
            expect(st.status).toBe('complete');
            if (carry) expect(st.carriedFrom).toBeDefined();
            hashes.push(hashState(st)); played.push(next.scenarioId); carry = extractCarry(st, carry);
          }
          return hashes;
        };
        const a = run();
        expect(a).toHaveLength(5);
        expect(run()).toEqual(a);
      }
    });
  }

  it('BB002: a signature line carries into the aerobics years as loyalty', () => {
    const s1 = getScenario('bb002-s01-the-rookie')!, s2 = getScenario('bb002-s02-aerobics-and-air')!;
    const loyaltyIn = (firstPick: string) => {
      const end = playThrough(s1, { seed: 'sig', side: 'adidas', difficulty: 'competitor', format: 'quick' },
        (st) => (st.round === 0 ? firstPick : st.round === 1 ? 'b2s1-a-hold-2' : 'b2s1-a-hold-3'));
      const before = end.companies.find((x) => x.id === 'adidas')!.loyalty;
      const st = createSession(s2, { seed: 'sig2', side: 'adidas', difficulty: 'competitor', format: 'quick' }, extractCarry(end));
      return st.companies.find((x) => x.id === 'adidas')!.loyalty - before;
    };
    expect(loyaltyIn('b2s1-a-signature')).toBe(400);
    expect(loyaltyIn('b2s1-a-standard')).toBe(0);
  });

  it('BB003: cutting Total Access costs Blockbuster loyalty in the streaming era; keeping it pays', () => {
    const s4 = getScenario('bb003-s04-total-access')!, s5 = getScenario('bb003-s05-streams-and-kiosks')!;
    const loyaltyIn = (last: string) => {
      const end = playThrough(s4, { seed: 'ta', side: 'blockbuster', difficulty: 'competitor', format: 'quick' },
        (st) => (st.round === 0 ? 'b3s4-b-total' : st.round === 1 ? 'b3s4-b-hold-2' : last));
      const before = end.companies.find((x) => x.id === 'blockbuster')!.loyalty;
      const st = createSession(s5, { seed: 'ta2', side: 'blockbuster', difficulty: 'competitor', format: 'quick' }, extractCarry(end));
      return st.companies.find((x) => x.id === 'blockbuster')!.loyalty - before;
    };
    expect(loyaltyIn('b3s4-b-keep-ta')).toBe(400);
    expect(loyaltyIn('b3s4-b-cut-ta')).toBe(-300);
  });

  it('BB003: historical events stay fixed while outcomes stay dynamic', () => {
    const s5 = getScenario('bb003-s05-streams-and-kiosks')!;
    const kiosk = s5.rounds.find((r) => r.id === 'b3s5-kiosks')!;
    expect(kiosk.quietWeight).toBe(0);
    expect(kiosk.events.every((e) => !e.headline.includes('(simulated event)'))).toBe(true);
    const outcomes = new Set<string>();
    for (let i = 0; i < 20; i++) outcomes.add(playThrough(s5, { seed: `dyn-${i}`, side: 'blockbuster', difficulty: 'competitor', format: 'quick' }, (st) => randomPolicy(`d${i}`)(s5, st)).status);
    expect(outcomes.has('complete')).toBe(true);
  });
});

describe('Every playable campaign is five sourced scenarios and a working full campaign', () => {
  const ids = CAMPAIGNS.filter((c) => c.status !== 'planned').map((c) => c.id);
  it('all ten Phase 1 campaigns are playable and every playable campaign has details', () => {
    expect(CAMPAIGNS.filter((c) => c.phase === 1 && c.status !== 'planned')).toHaveLength(10);
    expect(CAMPAIGNS.filter((c) => c.phase === 2 && c.status !== 'planned').map((c) => c.id)).toEqual(Array.from({ length: 15 }, (_, i) => `BB0${11 + i}`));
    expect(CAMPAIGNS.filter((c) => c.phase === 3 && c.status !== 'planned').map((c) => c.id)).toEqual(Array.from({ length: 15 }, (_, i) => `BB0${26 + i}`));
    for (const id of ['BB036', 'BB037']) expect(getCampaignDetail(id)!.companies).toHaveLength(3);
    expect(CAMPAIGNS.filter((c) => c.phase === 4 && c.status !== 'planned').map((c) => c.id)).toEqual(Array.from({ length: 15 }, (_, i) => `BB0${41 + i}`));
    expect(CAMPAIGNS.filter((c) => c.phase === 5 && c.status !== 'planned').map((c) => c.id)).toEqual(Array.from({ length: 15 }, (_, i) => `BB0${56 + i}`));
    expect(CAMPAIGNS.filter((c) => c.phase === 6 && c.status !== 'planned').map((c) => c.id)).toEqual(Array.from({ length: 8 }, (_, i) => `BB0${71 + i}`));
    for (const id of ['BB066', 'BB074']) expect(getCampaignDetail(id)!.companies).toHaveLength(3);
    expect(CAMPAIGNS.filter((c) => c.status === 'planned')).toHaveLength(0);
    for (const id of ids) expect(getCampaignDetail(id)).toBeDefined();
  });
  it('campaign entry rules never take cash, so no stage can open with zero affordable moves', () => {
    for (const id of ids) for (const { scenario } of campaignScenarios(id)) {
      for (const a of scenario.campaignEntry?.adjust ?? []) for (const e of a.effects) {
        expect(JSON.stringify(e).includes('"cashCents"') && 'value' in e && (e as { value: number }).value < 0).toBe(false);
      }
    }
  });
  for (const id of ids) {
    it(`${id}: five scenarios, records cite their own sources, 3+ options per side, full campaign replays for both companies`, () => {
      const detail = getCampaignDetail(id)!;
      const scen = campaignScenarios(id);
      expect(scen.map((x) => x.entry.scenarioId)).toEqual([1, 2, 3, 4, 5].map((n) => `${id}-S0${n}`));
      for (const { scenario } of scen) {
        const ids2 = new Set(scenario.sources.map((s) => s.id));
        for (const r of scenario.rounds) for (const sid of scenario.history!.rounds[r.id]!.sourceIds) expect(ids2.has(sid)).toBe(true);
        for (const c of detail.companies) {
          const st = createSession(scenario, { seed: 'p1', side: c.id, difficulty: 'competitor', format: 'quick' });
          expect(availableOptions(scenario, st).filter((v) => v.eligible).length).toBeGreaterThanOrEqual(3);
        }
      }
      for (const c of detail.companies) {
        const run = () => {
          let carry: CampaignCarry | undefined; const played: string[] = []; const hashes: string[] = [];
          for (;;) {
            const next = planNextScenario(detail, getScenario, played, carry ?? null, c.id);
            if (!next) break;
            const s = getScenario(next.slug)!;
            const st = playThrough(s, { seed: `p1-${next.scenarioId}`, side: c.id, difficulty: 'competitor', format: 'quick' }, (x) => randomPolicy('p1')(s, x), carry);
            expect(st.status).toBe('complete');
            hashes.push(hashState(st)); played.push(next.scenarioId); carry = extractCarry(st, carry);
          }
          return hashes;
        };
        const a = run();
        expect(a).toHaveLength(5);
        expect(run()).toEqual(a);
      }
    });
  }
});

describe('Three-way battles: every playable company acts each round', () => {
  const s = getScenario('bb020-s05-price-war')!;
  it('two-company scenarios carry no extra rivals', () => {
    const st = createSession(getScenario('bb011-s01-thirty-minutes')!, { seed: 'x', side: 'pizza-hut', difficulty: 'competitor', format: 'quick' });
    expect(st.extraRivalIds).toBeUndefined();
  });
  for (const side of ['kelloggs', 'general-mills', 'post']) {
    it(`${side}: the other two companies both act, ledgers reconcile, replay is deterministic`, () => {
      const setup = { seed: `tri-${side}`, side, difficulty: 'competitor' as const, format: 'quick' as const };
      let st = createSession(s, setup);
      const others = ['kelloggs', 'general-mills', 'post'].filter((x) => x !== side);
      expect([st.rivalId, ...(st.extraRivalIds ?? [])].sort()).toEqual(others.sort());
      const choices: string[] = [];
      while (st.status === 'active') {
        const id = randomPolicy(`tri-${side}`)(s, st); choices.push(id);
        const { state, result } = applyTurn(s, st, id);
        for (const L of result.ledgers) expect(L.cashEndCents).toBe(L.cashStartCents - L.actionOpexCents - L.capexCents + L.otherItemsCents + L.borrowingCents
          + L.revenueCents - L.cogsCents - L.fixedCostCents - L.interestCents - L.debtRepaymentCents);
        expect(result.extraRivalActions?.map((a) => a.companyId)).toEqual(st.extraRivalIds);
        st = state;
      }
      const again = replay(s, setup, choices);
      expect(hashState(again.state)).toBe(hashState(st));
    });
  }
  it('a full three-way campaign carries all three companies', () => {
    const detail = getCampaignDetail('BB020')!;
    expect(detail.companies.map((c) => c.id)).toEqual(['kelloggs', 'general-mills', 'post']);
    let carry: CampaignCarry | undefined; const played: string[] = [];
    for (;;) {
      const next = planNextScenario(detail, getScenario, played, carry ?? null, 'post');
      if (!next) break;
      const sc = getScenario(next.slug)!;
      const st = playThrough(sc, { seed: `tri-${next.scenarioId}`, side: 'post', difficulty: 'competitor', format: 'quick' }, (x) => randomPolicy('tri')(sc, x), carry);
      expect(st.status).toBe('complete');
      played.push(next.scenarioId); carry = extractCarry(st, carry);
      expect(Object.keys(carry.companies).sort()).toEqual(['general-mills', 'kelloggs', 'post']);
    }
    expect(played).toHaveLength(5);
  });
});
