import type { CampaignDetail, ConditionT, EffectT, Option, Scenario, RivalAction, ScenarioEvent, Difficulty } from '@bb/schema';
import { MAX_MONEY_CENTS } from '@bb/schema';
import { clamp, clampIndex, largestRemainder, mulDivFloor, mulExact } from './math';
import { makeRng, shuffle, weightedPick } from './prng';
import { fingerprint } from './hash';
import {
  type CampaignCarry, type CarriedCompany,
  type Format,
  ENGINE_VERSION, EngineError,
  type CompanySnapshot, type CompanyState, type GameState, type Ledger, type SessionSetup, type TurnResult,
} from './types';

const INDEX_FIELDS = new Set(['awareness', 'loyalty', 'trust', 'innovation', 'distribution', 'risk']);
const clone = <T>(v: T): T => JSON.parse(JSON.stringify(v)) as T;

/* ------------------------------------------------------------------ setup */

const projected = new WeakMap<Scenario, Map<string, Scenario>>();
/**
 * The scenario as played in one format: the format's rounds in order and its scoring targets.
 * Idempotent and cached, so every engine entry point can call it safely.
 */
export function forFormat(scenario: Scenario, format: Format): Scenario {
  const cfg = scenario.formatConfig?.[format];
  if (!cfg) return scenario;
  let byFormat = projected.get(scenario);
  if (!byFormat) { byFormat = new Map(); projected.set(scenario, byFormat); }
  const hit = byFormat.get(format);
  if (hit) return hit;
  const out: Scenario = {
    ...scenario,
    rounds: cfg.rounds.map((id) => scenario.rounds.find((r) => r.id === id)!),
    objectives: cfg.objectives ?? scenario.objectives,
    formatConfig: undefined,
  };
  byFormat.set(format, out);
  projected.set(out, new Map([[format, out]]));
  return out;
}
/** Number of rounds a format plays. */
export function roundCount(scenario: Scenario, format: Format): number {
  return scenario.formatConfig?.[format]?.rounds.length ?? scenario.rounds.length;
}

export function createSession(baseScenario: Scenario, setup: SessionSetup, carry?: CampaignCarry): GameState {
  const scenario = forFormat(baseScenario, setup.format);
  const side = scenario.companies.find((c) => c.id === setup.side && c.playable);
  if (!side) throw new EngineError('invalid_setup', `side ${setup.side} is not a playable company`);
  if (!scenario.difficultyProfiles[setup.difficulty]) throw new EngineError('invalid_setup', 'unknown difficulty');
  if (!scenario.formats.includes(setup.format)) throw new EngineError('invalid_setup', `format ${setup.format} not offered`);
  if (typeof setup.seed !== 'string' || setup.seed.length < 1 || setup.seed.length > 64) throw new EngineError('invalid_setup', 'seed must be 1-64 chars');
  const rival = scenario.companies.find((c) => c.playable && c.id !== side.id);
  if (!rival) throw new EngineError('invalid_setup', 'no rival');
  const extras = scenario.companies.filter((c) => c.playable && c.id !== side.id && c.id !== rival.id).map((c) => c.id);
  const profile = scenario.difficultyProfiles[setup.difficulty]!;

  if (carry && !carry.companies[side.id]) throw new EngineError('invalid_setup', 'campaign carry has no state for the player company');
  const companies: CompanyState[] = scenario.companies.map((c) => {
    const carried = carry?.companies[c.id];
    if (carried) {
      const k = { id: c.id, ...carried, flags: [...carried.flags], unitsSold: 0, shareBp: null, operatingProfitCents: 0, cumulativeOperatingProfitCents: 0 } as CompanyState;
      normalizeCompany(k);
      return k;
    }
    const i = c.initial;
    const isPlayer = c.id === side.id;
    const cash = isPlayer ? mulDivFloor(i.cashCents, profile.startingCashBp, 10000) : i.cashCents;
    const fixed = isPlayer ? mulDivFloor(i.fixedCostCents, profile.sideFixedCostBp?.[c.id] ?? profile.fixedCostBp, 10000) : i.fixedCostCents;
    return {
      id: c.id, cashCents: cash, debtCents: i.debtCents, priceCents: i.priceCents, unitCostCents: i.unitCostCents,
      fixedCostCents: fixed, capacity: i.capacity, awareness: i.awareness, loyalty: i.loyalty,
      trust: i.trust, innovation: i.innovation, distribution: i.distribution, risk: i.risk, flags: [],
      unitsSold: 0, shareBp: null, operatingProfitCents: 0, cumulativeOperatingProfitCents: 0,
    };
  });

  if (carry && scenario.campaignEntry) {
    // Era changes and consequences of earlier choices, applied once before the opening position is measured.
    const tmp = { companies, market: { demandModifierBp: 10000 }, globalFlags: [...carry.globalFlags], side: side.id, rivalId: rival.id, round: 0 } as unknown as GameState;
    const ctx: Ctx = { state: tmp, round: 1, other: new Map(), borrow: new Map(), negativeScaleBp: 10000 };
    for (const a of scenario.campaignEntry.adjust) {
      const actors = a.target === 'both' ? [side.id, rival.id, ...extras] : [a.target === 'player' ? side.id : rival.id];
      for (const actor of actors) {
        if (a.companyId && a.companyId !== actor) continue;
        if (a.when && !allConditions(tmp, actor, a.when, 1)) continue;
        applyEffects(ctx, actor, a.effects);
      }
    }
  }
  const startAlloc = allocateMarket(scenario, { companies, market: { demandModifierBp: 10000 } } as unknown as GameState);
  const startSold = startAlloc.unitsByCompany.reduce((a, b) => a + b, 0);
  const startShares = startSold > 0 ? largestRemainder(10000, startAlloc.unitsByCompany) : companies.map(() => 0);
  const playerStartShareBp = startShares[companies.findIndex((c) => c.id === side.id)] ?? 0;
  // A standalone start takes the difficulty loan. A campaign start inherits whatever loan is still outstanding,
  // or, when none is, takes the stage's bridge loan for this company (Executive and Legend), due after the last round.
  const bridge = carry && !carry.loan ? profile.sideCampaignLoanCents?.[side.id] ?? 0 : 0;
  const loan = carry
    ? (carry.loan ? { principalCents: carry.loan.principalCents, dueRound: Math.min(carry.loan.roundsFromNow, scenario.rounds.length) }
      : bridge > 0 ? { principalCents: bridge, dueRound: scenario.rounds.length } : null)
    : (profile.loan ? { principalCents: profile.loan.principalCents, dueRound: profile.loan.dueRound } : null);
  const drawn = carry ? bridge : profile.loan?.principalCents ?? 0;
  if (drawn > 0) {
    const p = companies.find((c) => c.id === side.id)!;
    p.cashCents += drawn;
    p.debtCents += drawn;
  }
  return {
    engineVersion: ENGINE_VERSION,
    scenarioId: scenario.id,
    scenarioVersion: scenario.version,
    seed: setup.seed,
    side: side.id,
    rivalId: rival.id,
    ...(extras.length ? { extraRivalIds: extras } : {}),
    difficulty: setup.difficulty,
    format: setup.format,
    round: 0,
    totalRounds: scenario.rounds.length,
    playerStartCashCents: companies.find((c) => c.id === side.id)!.cashCents - (loan?.principalCents ?? 0),
    playerStartShareBp,
    loan,
    status: 'active',
    ...(carry ? { carriedFrom: carry.fromScenarioId } : {}),
    companies,
    market: { demandModifierBp: 10000 },
    globalFlags: carry ? [...carry.globalFlags] : [],
    pending: carry ? carry.pending.map((p) => ({ dueRound: Math.max(1, p.roundsFromNow), actorId: p.actorId, label: p.label, effects: p.effects })) : [],
    firedEvents: [],
    choices: [],
    lastPlayerTags: [],
    lastRivalActionId: null,
  };
}

/* -------------------------------------------------------------- helpers */

function company(state: GameState, id: string): CompanyState {
  const c = state.companies.find((x) => x.id === id);
  if (!c) throw new EngineError('invalid_state', `unknown company ${id}`);
  return c;
}
function opponentOf(state: GameState, id: string): string {
  return id === state.side ? state.rivalId : state.side;
}

export function snapshot(c: CompanyState): CompanySnapshot {
  return {
    id: c.id, cashCents: c.cashCents, debtCents: c.debtCents, priceCents: c.priceCents, unitCostCents: c.unitCostCents,
    capacity: c.capacity, awareness: c.awareness, loyalty: c.loyalty, trust: c.trust, innovation: c.innovation,
    distribution: c.distribution, risk: c.risk, shareBp: c.shareBp, unitsSold: c.unitsSold,
  };
}

interface Ctx {
  state: GameState;
  /** 1-based number of the round being resolved. */
  round: number;
  other: Map<string, number>;
  borrow: Map<string, number>;
  /** Scale for negative add values (event severity). 10000 = unchanged. */
  negativeScaleBp: number;
}

export function checkCondition(state: GameState, actorId: string, cond: ConditionT, roundNumber: number): boolean {
  const actor = company(state, actorId);
  switch (cond.kind) {
    case 'minCash': return actor.cashCents >= cond.cents;
    case 'flag': return actor.flags.includes(cond.flag) === cond.present;
    case 'rivalFlag': return company(state, opponentOf(state, actorId)).flags.includes(cond.flag) === cond.present;
    case 'globalFlag': return state.globalFlags.includes(cond.flag) === cond.present;
    case 'metricAtLeast': return (actor[cond.field] as number) >= cond.value;
    case 'metricAtMost': return (actor[cond.field] as number) <= cond.value;
    case 'roundAtLeast': return roundNumber >= cond.round;
    case 'roundAtMost': return roundNumber <= cond.round;
  }
}
const allConditions = (state: GameState, actorId: string, conds: ConditionT[], round: number) =>
  conds.every((c) => checkCondition(state, actorId, c, round));

function targetsFor(state: GameState, actorId: string, target: string): CompanyState[] {
  switch (target) {
    case 'self': return [company(state, actorId)];
    case 'rival': return [company(state, opponentOf(state, actorId))];
    case 'other': return state.companies.filter((c) => c.id !== state.side && c.id !== state.rivalId);
    case 'all_brands': return state.companies.slice();
    default: return [];
  }
}

function normalizeCompany(c: CompanyState) {
  for (const f of INDEX_FIELDS) (c as unknown as Record<string, number>)[f] = clampIndex((c as unknown as Record<string, number>)[f] as number);
  c.priceCents = clamp(c.priceCents, 1, MAX_MONEY_CENTS);
  c.unitCostCents = clamp(c.unitCostCents, 0, MAX_MONEY_CENTS);
  c.fixedCostCents = clamp(c.fixedCostCents, 0, MAX_MONEY_CENTS);
  c.capacity = clamp(c.capacity, 0, 1_000_000_000);
  c.debtCents = clamp(c.debtCents, 0, MAX_MONEY_CENTS);
  c.cashCents = clamp(c.cashCents, -MAX_MONEY_CENTS, MAX_MONEY_CENTS);
}

function applyEffects(ctx: Ctx, actorId: string, effects: EffectT[]) {
  for (const e of effects) applyEffect(ctx, actorId, e);
}

function applyEffect(ctx: Ctx, actorId: string, e: EffectT) {
  const { state } = ctx;
  switch (e.op) {
    case 'add':
    case 'multiply': {
      if (e.target === 'market') {
        if (e.field !== 'demandModifierBp') throw new EngineError('invalid_state', 'bad market field');
        const cur = state.market.demandModifierBp;
        const v = e.op === 'add' ? cur + scaleNeg(ctx, e.value) : mulDivFloor(cur, e.factorBp, 10000);
        state.market.demandModifierBp = clamp(v, 1000, 30000);
        return;
      }
      if (e.field === 'demandModifierBp') throw new EngineError('invalid_state', 'demandModifierBp requires market target');
      for (const c of targetsFor(state, actorId, e.target)) {
        const rec = c as unknown as Record<string, number>;
        const cur = rec[e.field] as number;
        const next = e.op === 'add' ? cur + scaleNeg(ctx, e.value) : mulDivFloor(cur, e.factorBp, 10000);
        if (e.field === 'cashCents') ctx.other.set(c.id, (ctx.other.get(c.id) ?? 0) + (next - cur));
        rec[e.field] = next;
        normalizeCompany(c);
      }
      return;
    }
    case 'setFlag': {
      if (e.target === 'global') {
        state.globalFlags = toggle(state.globalFlags, e.flag, e.on);
      } else {
        const c = company(state, e.target === 'self' ? actorId : opponentOf(state, actorId));
        c.flags = toggle(c.flags, e.flag, e.on);
      }
      return;
    }
    case 'schedule':
      state.pending.push({ dueRound: ctx.round + e.delay, actorId, label: e.label, effects: clone(e.effects) });
      return;
    case 'conditional': {
      const ok = allConditions(state, actorId, e.if, ctx.round);
      applyEffects(ctx, actorId, ok ? e.then : (e.else ?? []));
      return;
    }
    case 'borrow': {
      const c = company(state, actorId);
      c.debtCents += e.cents;
      c.cashCents += e.cents;
      ctx.borrow.set(c.id, (ctx.borrow.get(c.id) ?? 0) + e.cents);
      normalizeCompany(c);
      return;
    }
  }
}

function scaleNeg(ctx: Ctx, v: number) {
  return v < 0 ? mulDivFloor(v, ctx.negativeScaleBp, 10000) : v;
}
function toggle(list: string[], flag: string, on: boolean) {
  const s = new Set(list);
  if (on) s.add(flag); else s.delete(flag);
  return [...s].sort();
}

/* ------------------------------------------------------------- queries */

export function currentRound(scenario: Scenario, state: GameState) {
  return forFormat(scenario, state.format).rounds[state.round];
}

export interface OptionView {
  option: Option;
  eligible: boolean;
  affordable: boolean;
  reason: string | null;
}

/** Options for the round about to be played, in seeded display order (UI-only namespace). */
export function availableOptions(scenario: Scenario, state: GameState): OptionView[] {
  const round = currentRound(scenario, state);
  if (!round || state.status !== 'active') return [];
  const n = state.round + 1;
  const player = company(state, state.side);
  const views = round.options
    .filter((o) => (!o.sides || o.sides.includes(state.side)) && allConditions(state, state.side, o.requirements, n))
    .map((o) => {
      const affordable = player.cashCents >= o.costCents;
      return { option: o, eligible: true, affordable, reason: affordable ? null : 'Not enough cash for this move' };
    });
  return shuffle(makeRng(state.seed, 'options', n), views);
}

/* ------------------------------------------------------------- market */

/**
 * Attraction weights per spec v1 (inputs normalized 0-1):
 * 0.30 price competitiveness + 0.20 awareness + 0.20 loyalty + 0.15 distribution + 0.10 innovation + 0.05 trust, floor 0.01.
 */
export function attraction(c: CompanyState, seg: { referencePriceCents: number; priceSensitivityBp: number }, exponent = 1): number {
  const ref = seg.referencePriceCents;
  const sens = seg.priceSensitivityBp / 10000;
  const pc = clamp(0.5 + (sens * (ref - c.priceCents)) / ref, 0, 1);
  const a = 0.30 * pc + 0.20 * (c.awareness / 10000) + 0.20 * (c.loyalty / 10000)
    + 0.15 * (c.distribution / 10000) + 0.10 * (c.innovation / 10000) + 0.05 * (c.trust / 10000);
  const base = a < 0.01 ? 0.01 : a;
  let out = base;
  for (let i = 1; i < exponent; i++) out *= base; // integer power by repeated multiply (deterministic)
  return out;
}

export interface MarketAllocation {
  totalDemand: number;
  unitsByCompany: number[];
  unmet: number;
}

export function allocateMarket(scenario: Scenario, state: GameState): MarketAllocation {
  const totalDemand = mulDivFloor(scenario.market.baseDemandUnits, state.market.demandModifierBp, 10000);
  const segUnits = largestRemainder(totalDemand, scenario.segments.map((s) => s.weightBp));
  const cs = state.companies;
  const n = cs.length;
  // alloc[c][s]
  const alloc: number[][] = cs.map(() => new Array<number>(scenario.segments.length).fill(0));
  const attr: number[][] = cs.map((c) => scenario.segments.map((s) => attraction(c, s, scenario.market.attractionExponent)));
  scenario.segments.forEach((_, s) => {
    const split = largestRemainder(segUnits[s] as number, cs.map((_c, ci) => attr[ci]![s] as number));
    split.forEach((u, ci) => { alloc[ci]![s] = u; });
  });
  const total = (ci: number) => alloc[ci]!.reduce((a, b) => a + b, 0);
  let unmet = 0;
  for (let pass = 0; pass <= n; pass++) {
    const freed = new Array<number>(scenario.segments.length).fill(0);
    let anyOver = false;
    for (let ci = 0; ci < n; ci++) {
      const cap = cs[ci]!.capacity;
      if (total(ci) > cap) {
        anyOver = true;
        const kept = largestRemainder(cap, alloc[ci]!);
        kept.forEach((k, s) => { freed[s] = (freed[s] as number) + (alloc[ci]![s] as number) - k; alloc[ci]![s] = k; });
      }
    }
    if (!anyOver) break;
    const isLastPass = pass === n;
    freed.forEach((units, s) => {
      if (units <= 0) return;
      const spare = cs.map((c, ci) => Math.max(0, c.capacity - total(ci)));
      const eligibleWeights = cs.map((_c, ci) => ((spare[ci] as number) > 0 && !isLastPass ? (attr[ci]![s] as number) : 0));
      if (eligibleWeights.every((w) => w === 0)) { unmet += units; return; }
      const give = largestRemainder(units, eligibleWeights);
      give.forEach((g, ci) => { alloc[ci]![s] = (alloc[ci]![s] as number) + g; });
    });
  }
  // Final guarantee: nobody exceeds capacity.
  for (let ci = 0; ci < n; ci++) {
    const over = total(ci) - cs[ci]!.capacity;
    if (over > 0) {
      const kept = largestRemainder(cs[ci]!.capacity, alloc[ci]!);
      alloc[ci] = kept;
      unmet += over;
    }
  }
  const unitsByCompany = cs.map((_c, ci) => total(ci));
  const sold = unitsByCompany.reduce((a, b) => a + b, 0);
  unmet = totalDemand - sold; // authoritative: demand not served
  return { totalDemand, unitsByCompany, unmet };
}

/* ------------------------------------------------------------- rival */

export function rivalWeights(scenario: Scenario, state: GameState, roundNumber: number, aggressionBp: number, counterBp = 10000, passBp = 10000, actorId?: string): { action: RivalAction; weight: number }[] {
  const rivalId = actorId ?? state.rivalId;
  const rival = company(state, rivalId);
  return scenario.rivalPolicy
    .filter((a) => (!a.sides || a.sides.includes(rivalId)) && allConditions(state, rivalId, a.requirements, roundNumber) && rival.cashCents >= a.costCents)
    .map((a) => {
      let w = a.baseWeight;
      for (const m of a.modifiers) {
        const tagOk = m.whenPlayerTag ? state.lastPlayerTags.includes(m.whenPlayerTag) : true;
        const condOk = m.when ? allConditions(state, rivalId, m.when, roundNumber) : true;
        if (tagOk && condOk) w += mulDivFloor(m.addWeight, counterBp, 10000);
      }
      if (a.aggressive) w = mulDivFloor(Math.max(0, w), aggressionBp, 10000);
      if (a.id === 'hold') w = mulDivFloor(Math.max(0, w), passBp, 10000);
      return { action: a, weight: Math.max(0, w) };
    });
}

function eligibleEvents(scenario: Scenario, state: GameState, roundNumber: number): ScenarioEvent[] {
  const round = scenario.rounds[roundNumber - 1]!;
  return round.events.filter((ev) =>
    (!ev.once || !state.firedEvents.includes(ev.id)) && allConditions(state, state.side, ev.requirements, roundNumber));
}

/* ------------------------------------------------------------- resolve */

export interface ResolveOptions {
  /** Preview mode: no rival move, no market event, no risk roll. Used only for labeled estimates. */
  preview?: boolean;
}

export function applyTurn(baseScenario: Scenario, prev: GameState, optionId: string, opts: ResolveOptions = {}): { state: GameState; result: TurnResult } {
  const scenario = forFormat(baseScenario, prev.format);
  if (prev.status !== 'active') throw new EngineError('game_over', 'session is finished');
  if (prev.scenarioId !== scenario.id || prev.scenarioVersion !== scenario.version) throw new EngineError('invalid_state', 'scenario version mismatch');
  const round = scenario.rounds[prev.round];
  if (!round) throw new EngineError('game_over', 'no rounds remaining');
  const n = prev.round + 1;
  const profile = scenario.difficultyProfiles[prev.difficulty]!;

  // 1. eligibility and affordability
  if (typeof optionId !== 'string') throw new EngineError('invalid_option', 'option id required');
  const option = round.options.find((o) => o.id === optionId);
  if (!option) throw new EngineError('invalid_option', `unknown option ${optionId}`);
  if (option.sides && !option.sides.includes(prev.side)) throw new EngineError('ineligible', `option ${optionId} is not available to this side`);
  if (!allConditions(prev, prev.side, option.requirements, n)) throw new EngineError('ineligible', `option ${optionId} is not available`);
  if (company(prev, prev.side).cashCents < option.costCents) throw new EngineError('unaffordable', `option ${optionId} costs more than available cash`);

  const state = clone(prev);
  const ctx: Ctx = { state, round: n, other: new Map(), borrow: new Map(), negativeScaleBp: 10000 };
  const before = state.companies.map(snapshot);
  const cashStart = new Map(state.companies.map((c) => [c.id, c.cashCents] as const));
  const actionOpex = new Map<string, number>();
  const capex = new Map<string, number>();
  const explanations: string[] = [];
  const debit = (id: string, cents: number, kind: 'opex' | 'capex') => {
    const c = company(state, id);
    c.cashCents -= cents;
    const m = kind === 'opex' ? actionOpex : capex;
    m.set(id, (m.get(id) ?? 0) + cents);
  };

  // 2. one-time action costs
  debit(state.side, option.costCents, option.costKind);

  // 3. due effects
  const dueEffects: { actorId: string; label: string }[] = [];
  const due = state.pending.filter((p) => p.dueRound === n);
  state.pending = state.pending.filter((p) => p.dueRound !== n);
  for (const p of due) {
    applyEffects(ctx, p.actorId, p.effects);
    dueEffects.push({ actorId: p.actorId, label: p.label });
  }

  // 4. player action modifiers
  applyEffects(ctx, state.side, option.effects);

  // 5. rival action
  let rivalAction: TurnResult['rivalAction'] = null;
  let extraRivalActions: TurnResult['extraRivalActions'];
  if (!opts.preview) {
    const weighted = rivalWeights(scenario, state, n, profile.rivalAggressionBp, profile.rivalCounterBp, profile.rivalPassBp);
    const idx = weightedPick(makeRng(state.seed, 'rival', n), weighted.map((w) => w.weight));
    if (idx >= 0) {
      const a = weighted[idx]!.action;
      debit(state.rivalId, a.costCents, a.costKind);
      applyEffects(ctx, state.rivalId, a.effects);
      rivalAction = { id: a.id, label: a.label, headline: a.headline };
      state.lastRivalActionId = a.id;
    } else {
      state.lastRivalActionId = null;
    }
    // Three-way battles: every other playable company also moves, each from its own random stream.
    for (const xid of state.extraRivalIds ?? []) {
      if (company(state, xid).cashCents < 0) continue;
      const xw = rivalWeights(scenario, state, n, profile.rivalAggressionBp, profile.rivalCounterBp, profile.rivalPassBp, xid);
      const xi = weightedPick(makeRng(state.seed, `rival:${xid}`, n), xw.map((w) => w.weight));
      if (xi < 0) continue;
      const xa = xw[xi]!.action;
      debit(xid, xa.costCents, xa.costKind);
      applyEffects(ctx, xid, xa.effects);
      (extraRivalActions ??= []).push({ companyId: xid, id: xa.id, label: xa.label, headline: xa.headline });
    }
  }

  // 6. exogenous event
  let event: TurnResult['event'] = null;
  if (!opts.preview) {
    const evs = eligibleEvents(scenario, state, n);
    const weights = [round.quietWeight, ...evs.map((e) => e.weight)];
    const pick = weightedPick(makeRng(state.seed, 'event', n), weights);
    if (pick > 0) {
      const ev = evs[pick - 1]!;
      ctx.negativeScaleBp = profile.eventSeverityBp;
      applyEffects(ctx, state.side, ev.effects);
      ctx.negativeScaleBp = 10000;
      state.firedEvents.push(ev.id);
      event = { id: ev.id, headline: ev.headline, body: ev.body };
    }
  }

  // 6b. option risk
  let riskTriggered: TurnResult['riskTriggered'] = null;
  if (!opts.preview && option.risk && option.risk.chanceBp > 0) {
    const playerRisk = company(state, state.side).risk;
    const chance = clamp(option.risk.chanceBp + mulDivFloor(playerRisk - 5000, 2500, 10000), 0, 10000);
    const roll = makeRng(state.seed, 'risk', n).nextInt(10000);
    if (roll < chance) {
      ctx.negativeScaleBp = profile.eventSeverityBp;
      applyEffects(ctx, state.side, option.risk.effects);
      ctx.negativeScaleBp = 10000;
      riskTriggered = { label: option.risk.label };
    }
  }

  // 7. demand and market allocation
  const alloc = allocateMarket(scenario, state);
  const totalSold = alloc.unitsByCompany.reduce((a, b) => a + b, 0);
  const shares = totalSold > 0 ? largestRemainder(10000, alloc.unitsByCompany) : null;

  // 8. financials
  const ledgers: Ledger[] = state.companies.map((c, ci) => {
    const units = alloc.unitsByCompany[ci] as number;
    const revenue = mulExact(units, c.priceCents);
    const cogs = mulExact(units, c.unitCostCents);
    const gross = revenue - cogs;
    const interest = mulDivFloor(c.debtCents, scenario.market.interestRateBpPerRound, 10000);
    const opex = actionOpex.get(c.id) ?? 0;
    const other = ctx.other.get(c.id) ?? 0;
    const operating = gross - c.fixedCostCents - opex - interest + other;
    // Scheduled loan repayment: a financing cash flow, not an operating expense.
    const repayment = state.loan && c.id === state.side && state.loan.dueRound === n ? Math.min(c.debtCents, state.loan.principalCents) : 0;
    c.debtCents -= repayment;
    c.cashCents = c.cashCents + revenue - cogs - c.fixedCostCents - interest - repayment;
    normalizeCompany(c);
    c.unitsSold = units;
    c.shareBp = shares ? (shares[ci] as number) : null;
    c.operatingProfitCents = operating;
    c.cumulativeOperatingProfitCents += operating;
    return {
      companyId: c.id,
      cashStartCents: cashStart.get(c.id) as number,
      actionOpexCents: opex,
      capexCents: capex.get(c.id) ?? 0,
      revenueCents: revenue,
      cogsCents: cogs,
      grossProfitCents: gross,
      fixedCostCents: c.fixedCostCents,
      interestCents: interest,
      otherItemsCents: other,
      operatingProfitCents: operating,
      borrowingCents: ctx.borrow.get(c.id) ?? 0,
      debtRepaymentCents: repayment,
      cashEndCents: c.cashCents,
      unitsSold: units,
      capacity: c.capacity,
      priceCents: c.priceCents,
      unitCostCents: c.unitCostCents,
    };
  });

  // 9. persistence: awareness fades without reinforcement; loyalty drifts toward trust
  for (const c of state.companies) {
    c.awareness = clampIndex(c.awareness - mulDivFloor(c.awareness, 400, 10000));
    c.loyalty = clampIndex(c.loyalty + mulDivFloor(c.trust - c.loyalty, 800, 10000));
  }

  // 10. objective / fail checks
  state.round = n;
  state.choices.push(option.id);
  state.lastPlayerTags = option.tags.slice();
  const player = company(state, state.side);
  if (player.cashCents < 0) state.status = 'insolvent';
  else if (state.round >= state.totalRounds) state.status = 'complete';

  explanations.push(...explain(scenario, state, option, ledgers, alloc, before));

  const result: TurnResult = {
    round: n,
    roundId: round.id,
    optionId: option.id,
    optionTitle: option.title,
    rivalAction,
    ...(extraRivalActions ? { extraRivalActions } : {}),
    event,
    riskTriggered,
    dueEffects,
    before,
    after: state.companies.map(snapshot),
    ledgers,
    totalDemandUnits: alloc.totalDemand,
    totalUnitsSold: totalSold,
    unmetDemandUnits: alloc.unmet,
    explanations,
    status: state.status,
    stateHash: hashState(state),
  };
  return { state, result };
}

export function hashState(state: GameState): string {
  return fingerprint(state);
}

function explain(scenario: Scenario, state: GameState, option: Option, ledgers: Ledger[], alloc: MarketAllocation, before: CompanySnapshot[]): string[] {
  const out: string[] = [];
  const pi = state.companies.findIndex((c) => c.id === state.side);
  const L = ledgers[pi]!;
  const p = state.companies[pi]!;
  const b = before[pi]!;
  out.push(`${option.title}: ${option.tradeoff}`);
  if (L.unitsSold >= L.capacity && L.capacity > 0) out.push('You sold every unit you could make. Capacity, not demand, limited revenue this round.');
  if (alloc.unmet > 0) out.push(`${alloc.unmet.toLocaleString('en-US')} units of demand went unserved across the market because brands ran out of capacity.`);
  if (b.shareBp !== null && p.shareBp !== null) {
    const d = p.shareBp - b.shareBp;
    if (Math.abs(d) >= 50) out.push(`Your share ${d > 0 ? 'rose' : 'fell'} ${(Math.abs(d) / 100).toFixed(1)} points as customers compared price, awareness, loyalty and reach.`);
  }
  if (L.actionOpexCents > 0) out.push('One-time spending was booked as an operating expense this round, so profit dips now even if the benefit lands later.');
  if (L.capexCents > 0 && !option.tradeoff.includes('not an operating expense')) out.push('Capital spending reduced cash but is not an operating expense, so it does not reduce operating profit.');
  if (L.debtRepaymentCents > 0) out.push(`Your loan came due: ${'$'}${(L.debtRepaymentCents / 100).toLocaleString('en-US')} left your cash this round. Repaying debt is a financing cash flow, so it reduces cash but not operating profit.`);
  if (state.loan && state.loan.dueRound > state.round && state.status === 'active') out.push(`Your loan of ${'$'}${(state.loan.principalCents / 100).toLocaleString('en-US')} is due at the end of round ${state.loan.dueRound}. Keep enough cash to pay it.`);
  if (state.pending.some((x) => x.actorId === state.side)) out.push('You have effects still in motion. Watch for them in future rounds.');
  void scenario;
  return out;
}

/* ------------------------------------------------------------- replay */

export interface ReplayOutput {
  state: GameState;
  results: TurnResult[];
}

/** Rebuild a session from its setup and choices. Throws on any invalid or tampered choice. */
export function replay(scenario: Scenario, setup: SessionSetup, choices: string[], carry?: CampaignCarry): ReplayOutput {
  let state = createSession(scenario, setup, carry);
  const results: TurnResult[] = [];
  for (const id of choices) {
    const r = applyTurn(scenario, state, id);
    state = r.state;
    results.push(r.result);
  }
  return { state, results };
}

/** Labeled estimate: resolves the option assuming no rival move, no event and no risk outcome. */
export function previewOption(scenario: Scenario, state: GameState, optionId: string): { operatingProfitCents: number; shareBp: number | null; cashEndCents: number } | null {
  try {
    const { state: s } = applyTurn(scenario, state, optionId, { preview: true });
    const p = company(s, s.side);
    return { operatingProfitCents: p.operatingProfitCents, shareBp: p.shareBp, cashEndCents: p.cashCents };
  } catch {
    return null;
  }
}

export function difficultyOf(state: GameState): Difficulty {
  return state.difficulty;
}

/**
 * The business state a finished scenario hands to the next one in a campaign run.
 * Only a completed (not insolvent, not active) session can be carried.
 */
export function extractCarry(state: GameState, previous?: CampaignCarry): CampaignCarry {
  if (state.status !== 'complete') throw new EngineError('invalid_state', 'only a completed scenario can continue a campaign');
  const playable = [state.side, state.rivalId, ...(state.extraRivalIds ?? [])];
  const companies: Record<string, CarriedCompany> = {};
  for (const c of state.companies) {
    if (!playable.includes(c.id)) continue;
    companies[c.id] = {
      cashCents: c.cashCents, debtCents: c.debtCents, priceCents: c.priceCents, unitCostCents: c.unitCostCents,
      fixedCostCents: c.fixedCostCents, capacity: c.capacity, awareness: c.awareness, loyalty: c.loyalty, trust: c.trust,
      innovation: c.innovation, distribution: c.distribution, risk: c.risk, flags: [...c.flags],
    };
  }
  return {
    fromScenarioId: state.scenarioId,
    companies,
    pending: state.pending.filter((p) => p.dueRound > state.round).map((p) => ({ roundsFromNow: p.dueRound - state.round, actorId: p.actorId, label: p.label, effects: p.effects })),
    loan: state.loan && state.loan.dueRound > state.round ? { principalCents: state.loan.principalCents, roundsFromNow: state.loan.dueRound - state.round } : null,
    globalFlags: [...state.globalFlags],
    history: [...(previous?.history ?? []), { scenarioId: state.scenarioId, choices: [...state.choices] }],
  };
}

/**
 * Chooses the next scenario of a campaign run. Walks main scenarios in order, skipping ones already
 * played and ones whose prerequisites are unmet. A branch replaces its main scenario when the branch's
 * conditions pass against the carried state; a scenario whose own conditions fail is skipped.
 */
export function planNextScenario(
  detail: CampaignDetail, resolve: (slug: string) => Scenario | undefined, played: string[], carry: CampaignCarry | null, side: string,
): CampaignDetail['scenarios'][number] | null {
  const passes = (entry: CampaignDetail['scenarios'][number]) => {
    const sc = resolve(entry.slug);
    if (!sc) return false;
    if (!entry.when || !carry) return true;
    const probe = createSession(sc, { seed: 'probe', side, difficulty: 'competitor', format: 'quick' }, carry);
    return entry.when.every((c) => checkCondition(probe, side, c, 1));
  };
  const done = new Set(played);
  const satisfied = (id: string) => done.has(id) || detail.scenarios.some((b) => b.branchOf === id && done.has(b.scenarioId));
  for (const main of detail.scenarios.filter((x) => !x.branchOf).sort((a, b) => a.order - b.order)) {
    if (satisfied(main.scenarioId)) continue;
    if (!main.prerequisites.every(satisfied)) continue;
    const branch = detail.scenarios.find((b) => b.branchOf === main.scenarioId && passes(b));
    if (branch) return branch;
    if (passes(main)) return main;
    done.add(main.scenarioId);
  }
  return null;
}
