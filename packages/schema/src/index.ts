/**
 * Battling Brands scenario schema.
 * Content is data only. Effects are an allowlisted, typed, bounded vocabulary.
 * No user-supplied code, formulas or expressions are ever executed.
 */
import { z } from 'zod';

export const SCHEMA_VERSION = '1.0.0';

/** Money is integer cents. Bounded well inside Number.MAX_SAFE_INTEGER so products stay exact. */
export const MAX_MONEY_CENTS = 1_000_000_000_000; // $10B
export const Cents = z.number().int().min(-MAX_MONEY_CENTS).max(MAX_MONEY_CENTS);
export const NonNegCents = z.number().int().min(0).max(MAX_MONEY_CENTS);
/** Indices are integers 0..10000 (10000 = 100%). */
export const Index = z.number().int().min(0).max(10000);
export const Bp = z.number().int().min(0).max(10000);
export const Units = z.number().int().min(0).max(1_000_000_000);
const Id = z.string().regex(/^[a-z0-9][a-z0-9_-]{0,63}$/, 'ids are lowercase slugs');

/** Fields an effect may touch on a company. */
export const COMPANY_FIELDS = [
  'cashCents', 'debtCents', 'priceCents', 'unitCostCents', 'fixedCostCents', 'capacity',
  'awareness', 'loyalty', 'trust', 'innovation', 'distribution', 'risk',
] as const;
export const CompanyField = z.enum(COMPANY_FIELDS);
export type CompanyField = z.infer<typeof CompanyField>;

/** Fields an effect may touch on the market. */
export const MARKET_FIELDS = ['demandModifierBp'] as const;
export const MarketField = z.enum(MARKET_FIELDS);

/** Who an effect applies to, relative to the actor. */
export const Target = z.enum(['self', 'rival', 'other', 'all_brands', 'market']);
export type Target = z.infer<typeof Target>;

export const Condition: z.ZodType<ConditionT> = z.lazy(() =>
  z.discriminatedUnion('kind', [
    z.object({ kind: z.literal('minCash'), cents: NonNegCents }),
    z.object({ kind: z.literal('flag'), flag: Id, present: z.boolean() }),
    z.object({ kind: z.literal('rivalFlag'), flag: Id, present: z.boolean() }),
    z.object({ kind: z.literal('globalFlag'), flag: Id, present: z.boolean() }),
    z.object({ kind: z.literal('metricAtLeast'), field: CompanyField, value: z.number().int() }),
    z.object({ kind: z.literal('metricAtMost'), field: CompanyField, value: z.number().int() }),
    z.object({ kind: z.literal('roundAtLeast'), round: z.number().int().min(1).max(50) }),
    z.object({ kind: z.literal('roundAtMost'), round: z.number().int().min(1).max(50) }),
  ]),
);
export type ConditionT =
  | { kind: 'minCash'; cents: number }
  | { kind: 'flag'; flag: string; present: boolean }
  | { kind: 'rivalFlag'; flag: string; present: boolean }
  | { kind: 'globalFlag'; flag: string; present: boolean }
  | { kind: 'metricAtLeast'; field: CompanyField; value: number }
  | { kind: 'metricAtMost'; field: CompanyField; value: number }
  | { kind: 'roundAtLeast'; round: number }
  | { kind: 'roundAtMost'; round: number };

export type EffectT =
  | { op: 'add'; target: Target; field: string; value: number }
  | { op: 'multiply'; target: Target; field: string; factorBp: number }
  | { op: 'setFlag'; target: 'self' | 'rival' | 'global'; flag: string; on: boolean }
  | { op: 'schedule'; delay: number; label: string; effects: EffectT[] }
  | { op: 'conditional'; if: ConditionT[]; then: EffectT[]; else?: EffectT[] }
  | { op: 'borrow'; cents: number };

const ADD_LIMIT = 1_000_000_000; // per-effect bound
export const Effect: z.ZodType<EffectT> = z.lazy(() =>
  z.discriminatedUnion('op', [
    z.object({
      op: z.literal('add'), target: Target,
      field: z.union([CompanyField, MarketField]),
      value: z.number().int().min(-ADD_LIMIT).max(ADD_LIMIT),
    }),
    z.object({
      op: z.literal('multiply'), target: Target,
      field: z.union([CompanyField, MarketField]),
      factorBp: z.number().int().min(0).max(30000),
    }),
    z.object({ op: z.literal('setFlag'), target: z.enum(['self', 'rival', 'global']), flag: Id, on: z.boolean() }),
    z.object({
      op: z.literal('schedule'), delay: z.number().int().min(1).max(12),
      label: z.string().min(1).max(160), effects: z.array(Effect).min(1).max(12),
    }),
    z.object({
      op: z.literal('conditional'), if: z.array(Condition).min(1).max(6),
      then: z.array(Effect).max(12), else: z.array(Effect).max(12).optional(),
    }),
    z.object({ op: z.literal('borrow'), cents: NonNegCents }),
  ]),
);

export const Risk = z.object({
  chanceBp: Bp,
  label: z.string().max(200),
  effects: z.array(Effect).max(12),
});

export const AdvisorRole = z.enum(['cfo', 'cmo', 'coo', 'legal', 'innovation']);
export type AdvisorRole = z.infer<typeof AdvisorRole>;

export const Option = z.object({
  id: Id,
  title: z.string().min(1).max(80),
  text: z.string().min(1).max(400),
  tags: z.array(Id).max(8),
  costCents: NonNegCents,
  costKind: z.enum(['opex', 'capex']),
  effects: z.array(Effect).max(16),
  requirements: z.array(Condition).max(6).default([]),
  risk: Risk.optional(),
  tradeoff: z.string().max(300),
  advisorNotes: z.record(AdvisorRole, z.string().max(300)).default({}),
  /** Limit to these playable companies (historic campaigns are asymmetric). Omit = either side. */
  sides: z.array(Id).max(6).optional(),
  /** Spec section 6: implementation time and reversibility shown to the player. */
  timeToImpact: z.enum(['immediate', 'next_round', 'two_rounds']).optional(),
  reversible: z.boolean().optional(),
});
export type Option = z.infer<typeof Option>;

export const ScenarioEvent = z.object({
  id: Id,
  headline: z.string().min(1).max(140),
  body: z.string().max(500),
  weight: z.number().int().min(0).max(10000),
  requirements: z.array(Condition).max(6).default([]),
  /** Effects resolve with the player as "self". */
  effects: z.array(Effect).max(12),
  once: z.boolean().default(true),
});

export const Round = z.object({
  id: Id,
  title: z.string().max(80),
  brief: z.string().max(800),
  /** Optional per-side briefing (historic campaigns). Falls back to brief. */
  sideBriefs: z.record(z.string(), z.string().max(800)).optional(),
  /** Historic campaigns: the in-world date of this decision point, e.g. "1975". */
  date: z.string().max(40).optional(),
  options: z.array(Option).min(3).max(16),
  events: z.array(ScenarioEvent).max(12).default([]),
  /** Weight of "no event this round" in the event draw. */
  quietWeight: z.number().int().min(0).max(10000).default(0),
});

export const RivalAction = z.object({
  id: Id,
  label: z.string().max(80),
  headline: z.string().max(140),
  tags: z.array(Id).max(8),
  costCents: NonNegCents,
  costKind: z.enum(['opex', 'capex']),
  effects: z.array(Effect).max(12),
  requirements: z.array(Condition).max(6).default([]),
  baseWeight: z.number().int().min(0).max(10000),
  /** Limit to these companies when they are the rival. Omit = any rival. */
  sides: z.array(Id).max(6).optional(),
  /** Weight adjustments. `whenPlayerTag` reacts to the player's last move; aggression scales with difficulty. */
  modifiers: z.array(z.object({
    whenPlayerTag: Id.optional(),
    when: z.array(Condition).max(4).optional(),
    addWeight: z.number().int().min(-10000).max(10000),
  })).max(8).default([]),
  aggressive: z.boolean().default(false),
});

export const Company = z.object({
  id: Id,
  name: z.string().min(1).max(60),
  tagline: z.string().max(120),
  playable: z.boolean(),
  color: z.string().regex(/^#[0-9a-fA-F]{6}$/),
  /** Real companies only. Logo file path under apps/web/public/logos, shown only once supplied. */
  logo: z.object({ file: z.string().max(120).optional(), rights: z.enum(['not_reviewed', 'pending', 'cleared']) }).optional(),
  initial: z.object({
    cashCents: Cents, debtCents: NonNegCents, priceCents: NonNegCents, unitCostCents: NonNegCents,
    fixedCostCents: NonNegCents, capacity: Units,
    awareness: Index, loyalty: Index, trust: Index, innovation: Index, distribution: Index, risk: Index,
  }),
});

export const Segment = z.object({
  id: Id,
  name: z.string().max(40),
  weightBp: Bp,
  referencePriceCents: z.number().int().min(1).max(MAX_MONEY_CENTS),
  /** How strongly price differences move attraction, in bp (10000 = 1.0). */
  priceSensitivityBp: z.number().int().min(0).max(40000),
});

export const ObjectiveMetric = z.enum([
  'cumulativeOperatingProfitCents', 'finalShareBp', 'finalCashCents', 'cashRetainedBp', 'shareGainBp', 'finalTrust', 'finalInnovation', 'finalAwareness',
]);
export const Objective = z.object({
  metric: ObjectiveMetric,
  label: z.string().max(80),
  baseline: z.number().int(),
  target: z.number().int(),
  direction: z.enum(['higher', 'lower']),
  weight: z.number().int().min(0).max(100),
});

export const Difficulty = z.enum(['explorer', 'competitor', 'executive', 'legend']);
export type Difficulty = z.infer<typeof Difficulty>;

export const DifficultyProfile = z.object({
  label: z.string(),
  description: z.string(),
  startingCashBp: z.number().int().min(1000).max(30000),
  /** Scales the player's overhead (fixed cost per round). 10000 = unchanged. */
  fixedCostBp: z.number().int().min(5000).max(20000).default(10000),
  /** Optional per-company override of fixedCostBp, so one difficulty can fit a large leader and a small challenger. */
  sideFixedCostBp: z.record(z.string(), z.number().int().min(5000).max(25000)).optional(),
  /**
   * Full campaigns only, stages after the first: a bridge loan for the player, added to cash and debt at the
   * start of the stage and repaid in full at the end of its last round, keyed by company. Only when no earlier
   * loan is still outstanding. Keeps Executive pressure on after the leveraged first stage without taking cash.
   */
  sideCampaignLoanCents: z.record(z.string(), NonNegCents).optional(),
  /** Optional starting loan for the player: cash and debt rise at start, full principal is repaid at the end of dueRound. */
  loan: z.object({ principalCents: NonNegCents, dueRound: z.number().int().min(1).max(12) }).optional(),
  rivalAggressionBp: z.number().int().min(0).max(30000),
  /** Scales how strongly the rival reacts to the player's last move (modifier weights). 10000 = unchanged. */
  rivalCounterBp: z.number().int().min(0).max(50000).default(10000),
  /** Scales the weight of the rival's "holds course" action. 0 = the rival never passes. */
  rivalPassBp: z.number().int().min(0).max(10000).default(10000),
  eventSeverityBp: z.number().int().min(0).max(30000),
  estimates: z.enum(['numeric', 'directional', 'hidden']),
  definitions: z.boolean(),
});

export const Source = z.object({
  id: Id, url: z.string().url(), title: z.string(), publisher: z.string(),
  publishedDate: z.string().optional(), eventDate: z.string().optional(), accessDate: z.string(),
  locator: z.string().optional(), excerpt: z.string().max(400).optional(),
  confidence: z.enum(['high', 'medium', 'low']),
});

export const Scenario = z.object({
  schemaVersion: z.literal(SCHEMA_VERSION),
  id: Id,
  slug: Id,
  version: z.number().int().min(1),
  status: z.enum(['draft', 'review', 'approved', 'published', 'retired']),
  mode: z.enum(['historic', 'personal', 'imagined']),
  fictional: z.boolean(),
  title: z.string().max(80),
  subtitle: z.string().max(160),
  industry: z.string().max(40),
  era: z.string().max(60),
  jurisdiction: z.string().max(60),
  currency: z.literal('USD'),
  estimatedMinutes: z.number().int().min(1).max(120),
  formats: z.array(z.enum(['quick', 'campaign', 'daily'])).min(1),
  companies: z.array(Company).min(2).max(6),
  segments: z.array(Segment).min(1).max(6),
  market: z.object({
    baseDemandUnits: Units,
    interestRateBpPerRound: z.number().int().min(0).max(5000),
    /** Competitive sensitivity: attraction is raised to this integer power before normalizing (1 = linear). */
    attractionExponent: z.number().int().min(1).max(3).default(1),
  }),
  objectives: z.array(Objective).min(1).max(6),
  rounds: z.array(Round).min(1).max(12),
  /** Stable scenario ID within its campaign, e.g. BB001-S01. Never changes when display order changes. */
  scenarioId: z.string().regex(/^BB\d{3}-S\d{2}$/).optional(),
  /** Strategic skills practised, for the scenario library filters. */
  skills: z.array(z.string().max(40)).max(8).optional(),
  /**
   * Rules applied when this scenario starts from a carried-forward campaign state instead of its own
   * starting conditions. Era changes (inflation, a new market) and consequences of earlier choices.
   */
  campaignEntry: z.object({
    notes: z.string().max(400),
    adjust: z.array(z.object({
      note: z.string().max(200),
      target: z.enum(['player', 'rival', 'both']),
      /** Restrict the rule to one company, whichever side the player chose. */
      companyId: Id.optional(),
      when: z.array(Condition).max(6).optional(),
      effects: z.array(Effect).min(1).max(8),
    })).max(10),
  }).optional(),
  /** Commercial sponsor of this scenario, if any. Never shown during an active decision. */
  sponsor: z.object({ name: z.string().max(60), url: z.string().url().optional() }).optional(),
  /**
   * Optional per-format cut of the rounds (by id, in play order) and scoring targets.
   * A format without an entry plays every round with the base objectives.
   * Campaign format must play 8 to 12 rounds.
   */
  formatConfig: z.record(z.enum(['quick', 'campaign', 'daily']), z.object({
    rounds: z.array(Id).min(1).max(12),
    objectives: z.array(Objective).min(1).max(6).optional(),
    label: z.string().max(40).optional(),
  })).optional(),
  rivalPolicy: z.array(RivalAction).min(1).max(16),
  difficultyProfiles: z.record(Difficulty, DifficultyProfile),
  sources: z.array(Source).default([]),
  factualClaims: z.array(z.object({ text: z.string(), sourceIds: z.array(Id).min(1), asOf: z.string() })).default([]),
  assumptionNotes: z.array(z.string()).default([]),
  /** Historic campaigns: the documented record, shown only after the player decides (no hindsight). */
  history: z.object({
    periodStart: z.string(), periodEnd: z.string(),
    summary: z.string().max(1200),
    rounds: z.record(z.string(), z.object({ date: z.string(), actual: z.string().max(800), sourceIds: z.array(Id).min(1) })),
    timeline: z.array(z.object({ date: z.string(), event: z.string().max(300), sourceIds: z.array(Id).min(1) })).max(40),
    outcome: z.object({ text: z.string().max(1200), sourceIds: z.array(Id).min(1) }),
    contested: z.array(z.string().max(400)).default([]),
    discussion: z.array(z.string().max(300)).default([]),
  }).optional(),
  campaignId: z.string().regex(/^BB\d{3}$/).optional(),
  /** Presentation-only briefing copy. Never affects simulation results. */
  briefing: z.object({
    situation: z.string().max(600),
    challenges: z.array(z.string().max(160)).max(6),
    opportunities: z.array(z.string().max(160)).max(6),
    companyNotes: z.record(z.string(), z.array(z.string().max(120)).max(4)),
  }).optional(),
  lessonMetadata: z.object({ objectives: z.array(z.string()), vocabulary: z.record(z.string(), z.string()) }).optional(),
  authorId: z.string(),
  visibility: z.enum(['public', 'private', 'class']),
}).superRefine((s, ctx) => {
  const roundIds = new Set(s.rounds.map((r) => r.id));
  for (const [k, p] of Object.entries(s.difficultyProfiles)) {
    if (p?.loan && p.loan.dueRound > s.rounds.length) ctx.addIssue({ code: 'custom', message: `${k} loan is due after the last round` });
  }
  for (const f of s.formats) {
    const cfg = s.formatConfig?.[f];
    const n = cfg ? cfg.rounds.length : s.rounds.length;
    if (f === 'campaign' && (n < 8 || n > 12)) ctx.addIssue({ code: 'custom', message: `campaign format must play 8 to 12 rounds (got ${n})` });
    if (cfg) {
      for (const id of cfg.rounds) if (!roundIds.has(id)) ctx.addIssue({ code: 'custom', message: `formatConfig.${f} references unknown round ${id}` });
      if (new Set(cfg.rounds).size !== cfg.rounds.length) ctx.addIssue({ code: 'custom', message: `formatConfig.${f} repeats a round` });
      if (cfg.objectives && cfg.objectives.reduce((a, o) => a + o.weight, 0) !== 100) ctx.addIssue({ code: 'custom', message: `formatConfig.${f} objective weights must total 100` });
    }
  }
  const total = s.objectives.reduce((a, o) => a + o.weight, 0);
  if (total !== 100) ctx.addIssue({ code: 'custom', message: `objective weights must total 100 (got ${total})` });
  const segTotal = s.segments.reduce((a, g) => a + g.weightBp, 0);
  if (segTotal !== 10000) ctx.addIssue({ code: 'custom', message: `segment weights must total 10000 bp (got ${segTotal})` });
  if (s.companies.filter((c) => c.playable).length < 2) ctx.addIssue({ code: 'custom', message: 'need two playable companies' });
  if (!s.fictional && s.factualClaims.length === 0) ctx.addIssue({ code: 'custom', message: 'non-fictional scenarios require sourced factual claims' });
  const sourceIds = new Set(s.sources.map((x) => x.id));
  for (const c of s.factualClaims) for (const id of c.sourceIds) if (!sourceIds.has(id)) ctx.addIssue({ code: 'custom', message: `claim references unknown source ${id}` });
  if (s.history) {
    const refs = [...Object.values(s.history.rounds).flatMap((r) => r.sourceIds), ...s.history.timeline.flatMap((t) => t.sourceIds), ...s.history.outcome.sourceIds];
    for (const id of refs) if (!sourceIds.has(id)) ctx.addIssue({ code: 'custom', message: `history references unknown source ${id}` });
    for (const r of s.rounds) if (!s.history.rounds[r.id]) ctx.addIssue({ code: 'custom', message: `history missing actual record for round ${r.id}` });
  }
  if (s.mode === 'historic' && !s.history) ctx.addIssue({ code: 'custom', message: 'historic scenarios require a history record' });
  const playableIds = new Set(s.companies.filter((c) => c.playable).map((c) => c.id));
  for (const r of s.rounds) for (const pid of playableIds) {
    const n = r.options.filter((o) => !o.sides || o.sides.includes(pid)).length;
    if (n < 3) ctx.addIssue({ code: 'custom', message: `round ${r.id} offers ${pid} only ${n} options` });
  }
  const ids = new Set<string>();
  for (const r of s.rounds) for (const o of r.options) {
    const key = `${r.id}:${o.id}`;
    if (ids.has(key)) ctx.addIssue({ code: 'custom', message: `duplicate option ${key}` });
    ids.add(key);
  }
  for (const d of ['explorer', 'competitor', 'executive'] as const) {
    const prof = s.difficultyProfiles[d];
    if (!prof) ctx.addIssue({ code: 'custom', message: `missing difficulty profile ${d}` });
    else if (prof.loan && prof.loan.dueRound > s.rounds.length) ctx.addIssue({ code: 'custom', message: `${d} loan is due after the last round` });
  }
});
export type Scenario = z.infer<typeof Scenario>;
export type Company = z.infer<typeof Company>;
export type Round = z.infer<typeof Round>;
export type RivalAction = z.infer<typeof RivalAction>;
export type ScenarioEvent = z.infer<typeof ScenarioEvent>;
export type Objective = z.infer<typeof Objective>;
export type DifficultyProfile = z.infer<typeof DifficultyProfile>;
export type Segment = z.infer<typeof Segment>;

/** Master campaign registry record (BB001-BB078). Content status is tracked separately from playability. */
export const Collection = z.object({
  id: z.string(), phase: z.number().int().min(1).max(6), title: z.string(), subtitle: z.string(),
  firstId: z.string().regex(/^BB\d{3}$/), lastId: z.string().regex(/^BB\d{3}$/),
});
export type Collection = z.infer<typeof Collection>;

/** Campaign detail: the scenario graph and campaign-level content. Separate from scenarios and from the registry row. */
export const CampaignDetail = z.object({
  id: z.string().regex(/^BB\d{3}$/),
  version: z.number().int().min(1),
  overview: z.string().max(1500),
  companies: z.array(z.object({ id: Id, name: z.string(), color: z.string(), logo: z.string().optional() })).min(2).max(4),
  scenarios: z.array(z.object({
    scenarioId: z.string().regex(/^BB\d{3}-S\d{2}$/),
    slug: z.string(),
    order: z.number().int().min(1),
    title: z.string(),
    /** Scenario IDs that must be completed earlier in the same campaign run. */
    prerequisites: z.array(z.string()).default([]),
    /** Conditions on the carried player state; the scenario is skipped in a campaign run when they fail. */
    when: z.array(Condition).max(6).optional(),
    /** If set, this scenario replaces the named one when its conditions pass (a branch). */
    branchOf: z.string().optional(),
  })).min(1),
  timeline: z.array(z.object({ date: z.string(), event: z.string(), sourceIds: z.array(Id).default([]) })),
  objectives: z.array(z.string()).min(1).max(6),
  outcome: z.string().max(1200),
  sources: z.array(Source).default([]),
  quickBattleSlug: z.string().optional(),
}).superRefine((c, ctx) => {
  const ids = new Set(c.scenarios.map((x) => x.scenarioId));
  for (const x of c.scenarios) {
    if (!x.scenarioId.startsWith(c.id + '-')) ctx.addIssue({ code: 'custom', message: `${x.scenarioId} is not in campaign ${c.id}` });
    for (const p of x.prerequisites) if (!ids.has(p)) ctx.addIssue({ code: 'custom', message: `${x.scenarioId} prerequisite ${p} unknown` });
    if (x.branchOf && !ids.has(x.branchOf)) ctx.addIssue({ code: 'custom', message: `${x.scenarioId} branches from unknown ${x.branchOf}` });
  }
  if (ids.size !== c.scenarios.length) ctx.addIssue({ code: 'custom', message: 'duplicate scenario IDs' });
});
export type CampaignDetail = z.infer<typeof CampaignDetail>;

export const CampaignRecord = z.object({
  id: z.string().regex(/^BB\d{3}$/),
  priority: z.number().int().min(1),
  phase: z.number().int().min(1).max(6),
  startYear: z.number().int().min(1800).max(2100),
  strategicChallenge: z.string(),
  /** Logo keys (apps/web/public/logos/<key>) for the companies named in the title, in order. */
  logos: z.array(z.string()).default([]),
  title: z.string(), subtitle: z.string(), industry: z.string(), collection: z.string(),
  periodStart: z.string().nullable(), periodEnd: z.string().nullable(),
  playableCompanies: z.array(z.string()), nonPlayable: z.array(z.string()),
  difficultyRating: z.number().int().min(1).max(5).nullable(),
  estimatedMinutes: z.number().int().nullable(),
  modes: z.array(z.string()),
  mechanics: z.array(z.string()),
  scenarioSlug: z.string().nullable(),
  status: z.enum(['planned', 'researching', 'research_verified', 'scenario_development', 'financial_modeling', 'visual_development', 'playtesting', 'ready_for_approval', 'published', 'archived']),
  contentVerification: z.enum(['not_started', 'in_progress', 'sources_cited_pending_review', 'verified']),
  rightsReview: z.enum(['not_started', 'pending', 'cleared', 'not_required']),
  researchReferences: z.array(z.object({ title: z.string(), url: z.string().url() })),
  notes: z.string().default(''),
  versionHistory: z.array(z.object({ date: z.string(), change: z.string() })),
});
export type CampaignRecord = z.infer<typeof CampaignRecord>;

/** Legend, the fourth difficulty: Executive's lean, leveraged start, plus a rival that never passes and
 * counters the player's last move three times as hard, and harsher rival and events. Derived from the
 * scenario's own Executive profile unless the scenario defines one. */
export function legendProfile(exec: DifficultyProfile): DifficultyProfile {
  return {
    ...exec,
    label: 'Legend',
    description: 'Executive money, and a rival that never takes a round off and answers every move you make.',
    rivalAggressionBp: Math.min(30000, Math.floor((exec.rivalAggressionBp * 5) / 4)),
    eventSeverityBp: Math.min(30000, Math.floor((exec.eventSeverityBp * 5) / 4)),
    rivalCounterBp: 30000,
    rivalPassBp: 0,
    estimates: 'hidden',
    definitions: false,
  };
}
export function parseScenario(input: unknown): Scenario {
  const s = Scenario.parse(input);
  if (!s.difficultyProfiles.legend) s.difficultyProfiles.legend = legendProfile(s.difficultyProfiles.executive!);
  return s;
}
export function safeParseScenario(input: unknown) {
  return Scenario.safeParse(input);
}

/* ---------------------------------------------------------------- media */
const isoDay = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
/** ISBN-13 with a valid check digit. */
const Isbn13 = z.string().regex(/^97[89]\d{10}$/).refine((v) => {
  const sum = [...v].slice(0, 12).reduce((a, d, i) => a + Number(d) * (i % 2 ? 3 : 1), 0);
  return (10 - (sum % 10)) % 10 === Number(v[12]);
}, 'ISBN-13 check digit does not match');

/**
 * A real video on YouTube, checked by hand on verifiedOn (title and uploader confirmed through YouTube's
 * oEmbed endpoint). Plays in YouTube's privacy-enhanced player only after the player presses play.
 */
export const MediaVideo = z.object({
  id: z.string().min(1),
  youtubeId: z.string().regex(/^[A-Za-z0-9_-]{11}$/),
  title: z.string().min(1),
  /** The YouTube channel that uploaded it, exactly as YouTube reports it. */
  channel: z.string().min(1),
  /** True when the uploader made or owns the footage (the company, the network, the publisher). */
  official: z.boolean(),
  kind: z.enum(['news', 'commercial', 'documentary', 'explainer', 'interview']),
  /** When the footage is from, e.g. "1985" or "1975 to 1983". */
  year: z.string().min(1),
  startSec: z.number().int().min(0).optional(),
  endSec: z.number().int().min(1).optional(),
  minutes: z.number().int().min(1).optional(),
  /** Why it belongs here, in one line (shown to players). */
  note: z.string().min(1),
  verifiedOn: isoDay,
});
export type MediaVideo = z.infer<typeof MediaVideo>;

export const MediaBook = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  authors: z.array(z.string().min(1)).min(1),
  publisher: z.string().min(1),
  year: z.number().int().min(1800).max(2100),
  isbn13: Isbn13,
  note: z.string().min(1),
  verifiedOn: isoDay,
  /** Date this ISBN was confirmed for sale on Bookshop.org (the product page loads). Omit when it is not sold there: no buy link is shown. */
  bookshopVerifiedOn: isoDay.optional(),
});
export type MediaBook = z.infer<typeof MediaBook>;

/** Videos and books for one campaign. Clips belong to a round and unlock with its record; the rest is the deeper dive. */
export const CampaignMedia = z.object({
  campaignId: z.string().regex(/^BB\d{3}$/),
  clips: z.array(MediaVideo.extend({ scenarioId: z.string().regex(/^BB\d{3}-S\d{2}$/), roundId: z.string().min(1) })),
  videos: z.array(MediaVideo),
  books: z.array(MediaBook),
  /** Why there are no books yet, when none checked out (e.g. none in print about this rivalry). Required when books is empty. */
  booksNote: z.string().min(1).optional(),
}).refine((m) => m.books.length > 0 || Boolean(m.booksNote), { message: 'A campaign with no books needs booksNote saying why', path: ['booksNote'] });
export type CampaignMedia = z.infer<typeof CampaignMedia>;

/** The Strategy Shelf: classic strategy and branding books shown at the end of every battle. All sold on Bookshop.org. */
export const StrategyShelf = z.object({
  books: z.array(MediaBook.extend({ bookshopVerifiedOn: isoDay })).min(1),
});
export type StrategyShelf = z.infer<typeof StrategyShelf>;
