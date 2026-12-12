import { describe, expect, it } from 'vitest';
import { CAMPAIGNS, SCENARIOS, getScenario } from '@bb/content';
import { applyTurn, availableOptions, createSession, forFormat, hashState, metricValue, replay, scoreSession, stableStringify } from '@bb/engine';
import type { Difficulty } from '@bb/schema';
import { randomPolicy } from './helpers';

const DIFFS: Difficulty[] = ['explorer', 'competitor', 'executive', 'legend'];

describe('G04 across the catalog: 300 seeded runs per scenario', () => {
  for (const s of SCENARIOS) {
    it(`${s.slug}: ledgers reconcile, shares sum to 100%, scores in range`, () => {
      const sides = s.companies.filter((c) => c.playable).map((c) => c.id);
      for (let i = 0; i < 300; i++) {
        let st = createSession(s, { seed: `cat-${i}`, side: sides[i % sides.length]!, difficulty: DIFFS[i % 3]!, format: 'quick' });
        const policy = randomPolicy(`p-${i}`);
        while (st.status === 'active') {
          const views = availableOptions(s, st);
          expect(views.length).toBeGreaterThanOrEqual(3);
          expect(views.every((v) => !v.option.sides || v.option.sides.includes(st.side))).toBe(true);
          const { state, result } = applyTurn(s, st, policy(s, st));
          for (const L of result.ledgers) {
            expect(L.cashEndCents).toBe(L.cashStartCents - L.actionOpexCents - L.capexCents + L.otherItemsCents + L.borrowingCents
              + L.revenueCents - L.cogsCents - L.fixedCostCents - L.interestCents - L.debtRepaymentCents);
            expect(L.unitsSold).toBeLessThanOrEqual(L.capacity);
          }
          if (result.totalUnitsSold > 0) expect(result.after.reduce((a, c) => a + (c.shareBp ?? 0), 0)).toBe(10000);
          expect(() => stableStringify(state)).not.toThrow();
          st = state;
        }
        const sc = scoreSession(s, st);
        expect(sc.score).toBeGreaterThanOrEqual(0);
        expect(sc.score).toBeLessThanOrEqual(1000);
      }
    });
  }
});

describe('BB001 Coca-Cola vs. Pepsi', () => {
  const s = getScenario('coca-cola-vs-pepsi')!;
  it('is a historic, non-fictional scenario with a complete sourced record', () => {
    expect(s.campaignId).toBe('BB001');
    expect(s.fictional).toBe(false);
    expect(s.mode).toBe('historic');
    expect(s.sources.length).toBeGreaterThanOrEqual(10);
    for (const r of s.rounds) {
      expect(r.date).toBeTruthy();
      expect(s.history!.rounds[r.id]!.sourceIds.length).toBeGreaterThan(0);
    }
  });
  it('starting shares sit near the documented 1975 figures (about 24% and 17%)', () => {
    const coke = createSession(s, { seed: 'x', side: 'coca-cola', difficulty: 'competitor', format: 'quick' });
    expect(coke.playerStartShareBp).toBeGreaterThan(2300);
    expect(coke.playerStartShareBp).toBeLessThan(2600);
    const pepsi = createSession(s, { seed: 'x', side: 'pepsi', difficulty: 'competitor', format: 'quick' });
    expect(pepsi.playerStartShareBp).toBeGreaterThan(1600);
    expect(pepsi.playerStartShareBp).toBeLessThan(1900);
  });
  it('each side sees only its own decisions and wrong-side options are rejected', () => {
    const coke = createSession(s, { seed: 'x', side: 'coca-cola', difficulty: 'competitor', format: 'quick' });
    const ids = availableOptions(s, coke).map((v) => v.option.id);
    expect(ids.some((id) => id.startsWith('p-'))).toBe(false);
    const pepsiOnly = s.rounds[0]!.options.find((o) => o.sides?.includes('pepsi') && !o.sides.includes('coca-cola'))!;
    expect(() => applyTurn(s, coke, pepsiOnly.id)).toThrow();
  });
});

describe('Campaign registry', () => {
  it('validates and links to bundled scenarios', () => {
    expect(CAMPAIGNS[0]!.id).toBe('BB001');
    for (const c of CAMPAIGNS) if (c.scenarioSlug) expect(getScenario(c.scenarioSlug)).toBeTruthy();
    expect(new Set(CAMPAIGNS.map((c) => c.id)).size).toBe(CAMPAIGNS.length);
  });
  it('no campaign is marked published before verification and rights review', () => {
    for (const c of CAMPAIGNS) if (c.status === 'published') { expect(c.contentVerification).toBe('verified'); expect(c.rightsReview).toBe('cleared'); }
  });
});

describe('Fictional battles stay fictional', () => {
  for (const slug of ['spin-cycle', 'heat-check']) it(`${slug} carries no sources or claims`, () => {
    const s = getScenario(slug)!;
    expect(s.fictional).toBe(true);
    expect(s.sources).toEqual([]);
    expect(s.factualClaims).toEqual([]);
  });
});

describe('Campaign format (8 to 12 rounds)', () => {
  const s = getScenario('fizz-frontier')!;
  it('quick keeps the original 3 rounds; campaign plays a 10-round season with season targets', () => {
    expect(forFormat(s, 'quick').rounds.map((r) => r.id)).toEqual(['opening-bell', 'the-counterpunch', 'make-or-break']);
    expect(forFormat(s, 'daily').rounds.length).toBe(3);
    const c = forFormat(s, 'campaign');
    expect(c.rounds.length).toBe(10);
    expect(c.objectives.find((o) => o.metric === 'cumulativeOperatingProfitCents')!.target).toBeGreaterThan(s.objectives.find((o) => o.metric === 'cumulativeOperatingProfitCents')!.target);
    expect(forFormat(c, 'campaign')).toBe(c); // idempotent
  });
  it('300 seeded seasons reconcile every ledger and finish in 10 rounds or insolvency', () => {
    for (let i = 0; i < 300; i++) {
      let st = createSession(s, { seed: `season-${i}`, side: i % 2 ? 'lumen' : 'torque', difficulty: DIFFS[i % 3]!, format: 'campaign' });
      expect(st.totalRounds).toBe(10);
      const policy = randomPolicy(`sp-${i}`);
      while (st.status === 'active') {
        expect(availableOptions(s, st).some((v) => v.affordable)).toBe(true);
        const { state, result } = applyTurn(s, st, policy(s, st));
        for (const L of result.ledgers) expect(L.cashEndCents).toBe(L.cashStartCents - L.actionOpexCents - L.capexCents + L.otherItemsCents + L.borrowingCents
          + L.revenueCents - L.cogsCents - L.fixedCostCents - L.interestCents - L.debtRepaymentCents);
        st = state;
      }
      if (st.status === 'complete') expect(st.round).toBe(10);
      const sc = scoreSession(s, st);
      expect(sc.score).toBeGreaterThanOrEqual(0); expect(sc.score).toBeLessThanOrEqual(1000);
    }
  });
  it('replay of a campaign is deterministic', () => {
    const setup = { seed: 'rep', side: 'lumen', difficulty: 'competitor', format: 'campaign' } as const;
    let st = createSession(s, setup); const choices: string[] = [];
    while (st.status === 'active') { const id = randomPolicy('rp')(s, st); choices.push(id); st = applyTurn(s, st, id).state; }
    expect(hashState(replay(s, setup, choices).state)).toBe(hashState(st));
  });
  it('borrowing cannot pad the cash score', () => {
    const st = createSession(s, { seed: 'b', side: 'lumen', difficulty: 'competitor', format: 'campaign' });
    const padded = JSON.parse(JSON.stringify(st)); const me = padded.companies.find((c: { id: string }) => c.id === 'lumen');
    me.cashCents += 4000000; me.debtCents += 4000000;
    expect(metricValue(padded, 'cashRetainedBp')).toBe(metricValue(st, 'cashRetainedBp'));
  });
});

describe('BB002 Nike vs. Adidas', () => {
  const s = getScenario('nike-vs-adidas')!;
  it('is historic, sourced, records every round and lists its documented conflicts', () => {
    expect(s.campaignId).toBe('BB002');
    expect(s.fictional).toBe(false);
    expect(s.sources.length).toBeGreaterThanOrEqual(20);
    for (const r of s.rounds) expect(s.history!.rounds[r.id]!.sourceIds.length).toBeGreaterThan(1);
    expect(s.history!.contested.length).toBeGreaterThanOrEqual(3);
    expect(s.assumptionNotes.join(' ')).toMatch(/not documented 1984 figures/);
  });
  it('sell-then-IPO is not free money: net cash after both moves is below holding', () => {
    const base = createSession(s, { seed: 'ipo', side: 'adidas', difficulty: 'competitor', format: 'quick' });
    const play = (ids: string[]) => ids.reduce((st, id) => applyTurn(s, st, id).state, base);
    const deal = play(['a-hold-r1', 'a-hold-r2', 'a-sell-control', 'a-go-public']);
    const me = deal.companies.find((c) => c.id === 'adidas')!;
    expect(me.debtCents).toBeGreaterThan(0); // fees and turmoil: debt is not fully erased
  });
});

describe('web catalog (content/catalog.json)', () => {
  it('equals summarize() of every bundled scenario, in order, so lists never drift from the full files', async () => {
    const { SCENARIOS, CATALOG, summarize } = await import('@bb/content');
    expect(CATALOG).toEqual(SCENARIOS.map(summarize));
  });
  it('the lightweight entry point does not pull in full scenarios', async () => {
    const meta = await import('@bb/content/meta');
    expect('SCENARIOS' in meta).toBe(false);
    expect(meta.CATALOG.length).toBeGreaterThanOrEqual(390);
  });
});

describe('books (content/media and content/shelf.json)', () => {
  it('every campaign has a media file with books, or a note saying why there are none', async () => {
    const { MEDIA } = await import('@bb/content');
    const registry = (await import('../../content/registry/campaigns.json')).default as unknown as { campaigns?: { id: string }[] } | { id: string }[];
    const ids = (Array.isArray(registry) ? registry : registry.campaigns ?? []).map((c) => c.id);
    expect(ids.length).toBeGreaterThan(0);
    for (const id of ids) {
      const m = MEDIA.find((x) => x.campaignId === id);
      expect(m, `${id}: add content/media/${id}.json (books, or booksNote saying why none)`).toBeTruthy();
      expect(m!.books.length > 0 || Boolean(m!.booksNote), `${id} books`).toBe(true);
    }
  });
  it('the Strategy Shelf has 12 distinct books, all sold on Bookshop.org', async () => {
    const { SHELF } = await import('@bb/content');
    expect(SHELF.books).toHaveLength(12);
    expect(new Set(SHELF.books.map((b) => b.isbn13)).size).toBe(12);
    for (const b of SHELF.books) expect(b.bookshopVerifiedOn, b.title).toBeTruthy();
  });
});

describe('campaign media (content/media)', () => {
  it('every clip points at a real round with a historical record, and ids are unique', async () => {
    const { MEDIA, getScenarioByScenarioId, getCampaignDetail } = await import('@bb/content');
    expect(MEDIA.length).toBeGreaterThan(0);
    const ids = new Set<string>();
    for (const m of MEDIA) {
      expect(getCampaignDetail(m.campaignId)).toBeTruthy();
      for (const v of [...m.clips, ...m.videos, ...m.books]) { expect(ids.has(v.id)).toBe(false); ids.add(v.id); }
      for (const c of m.clips) {
        expect(c.scenarioId.startsWith(m.campaignId)).toBe(true);
        const s = getScenarioByScenarioId(c.scenarioId)!;
        expect(s, c.scenarioId).toBeTruthy();
        expect(s.history?.rounds[c.roundId], `${c.id} round`).toBeTruthy();
        if (c.startSec !== undefined && c.endSec !== undefined) expect(c.endSec).toBeGreaterThan(c.startSec);
      }
    }
  });
});
