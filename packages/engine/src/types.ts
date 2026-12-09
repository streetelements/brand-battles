import type { Difficulty, EffectT } from '@bb/schema';

export const ENGINE_VERSION = '1.1.0';

export type Format = 'quick' | 'campaign' | 'daily';

export interface CompanyState {
  id: string;
  cashCents: number;
  debtCents: number;
  priceCents: number;
  unitCostCents: number;
  fixedCostCents: number;
  capacity: number;
  awareness: number;
  loyalty: number;
  trust: number;
  innovation: number;
  distribution: number;
  risk: number;
  flags: string[];
  /** Results of the most recently resolved round. */
  unitsSold: number;
  shareBp: number | null;
  operatingProfitCents: number;
  cumulativeOperatingProfitCents: number;
}

export interface PendingEffect {
  dueRound: number;
  actorId: string;
  label: string;
  effects: EffectT[];
}

export interface GameState {
  engineVersion: string;
  scenarioId: string;
  scenarioVersion: number;
  seed: string;
  side: string;
  rivalId: string;
  /** Other playable companies that also act each round (three-way battles). Absent in two-company scenarios. */
  extraRivalIds?: string[];
  difficulty: Difficulty;
  format: Format;
  /** Number of rounds already resolved. The next round to play is round + 1. */
  round: number;
  totalRounds: number;
  /** Player cash at session start, after difficulty scaling. */
  playerStartCashCents: number;
  /** Player share of units at the starting position (before any decision), for shareGainBp. */
  playerStartShareBp: number;
  /** Player loan from the difficulty profile, if any. Repaid in full at the end of dueRound. */
  loan: { principalCents: number; dueRound: number } | null;
  status: 'active' | 'complete' | 'insolvent';
  /** Present only when the session started from a campaign carry: the scenario it continued from. */
  carriedFrom?: string;
  companies: CompanyState[];
  market: { demandModifierBp: number };
  globalFlags: string[];
  pending: PendingEffect[];
  firedEvents: string[];
  choices: string[];
  lastPlayerTags: string[];
  lastRivalActionId: string | null;
}

/** Business state carried from one campaign scenario into the next. Derived only by replay, never typed in. */
export interface CarriedCompany {
  cashCents: number; debtCents: number; priceCents: number; unitCostCents: number; fixedCostCents: number; capacity: number;
  awareness: number; loyalty: number; trust: number; innovation: number; distribution: number; risk: number; flags: string[];
}
export interface CampaignCarry {
  /** Scenario the state comes from. */
  fromScenarioId: string;
  /** Playable companies only. Non-playable market groups always start from the next scenario's own values. */
  companies: Record<string, CarriedCompany>;
  /** Scheduled effects still outstanding, counted in rounds from the start of the next scenario. */
  pending: { roundsFromNow: number; actorId: string; label: string; effects: PendingEffect['effects'] }[];
  /** Player loan still outstanding, if any. */
  loan: { principalCents: number; roundsFromNow: number } | null;
  globalFlags: string[];
  /** Every earlier scenario and the decisions made in it, oldest first. */
  history: { scenarioId: string; choices: string[] }[];
}

export interface SessionSetup {
  seed: string;
  side: string;
  difficulty: Difficulty;
  format: Format;
}

export interface Ledger {
  companyId: string;
  cashStartCents: number;
  actionOpexCents: number;
  capexCents: number;
  revenueCents: number;
  cogsCents: number;
  grossProfitCents: number;
  fixedCostCents: number;
  interestCents: number;
  otherItemsCents: number;
  operatingProfitCents: number;
  borrowingCents: number;
  debtRepaymentCents: number;
  cashEndCents: number;
  unitsSold: number;
  capacity: number;
  priceCents: number;
  unitCostCents: number;
}

export interface CompanySnapshot {
  id: string;
  cashCents: number;
  debtCents: number;
  priceCents: number;
  unitCostCents: number;
  capacity: number;
  awareness: number;
  loyalty: number;
  trust: number;
  innovation: number;
  distribution: number;
  risk: number;
  shareBp: number | null;
  unitsSold: number;
}

export interface TurnResult {
  round: number;
  roundId: string;
  optionId: string;
  optionTitle: string;
  rivalAction: { id: string; label: string; headline: string } | null;
  /** Moves by the other rivals in a three-way battle, in company order. Absent in two-company scenarios. */
  extraRivalActions?: { companyId: string; id: string; label: string; headline: string }[];
  event: { id: string; headline: string; body: string } | null;
  riskTriggered: { label: string } | null;
  dueEffects: { actorId: string; label: string }[];
  before: CompanySnapshot[];
  after: CompanySnapshot[];
  ledgers: Ledger[];
  totalDemandUnits: number;
  totalUnitsSold: number;
  unmetDemandUnits: number;
  explanations: string[];
  status: GameState['status'];
  stateHash: string;
}

export class EngineError extends Error {
  constructor(public code: 'invalid_option' | 'ineligible' | 'unaffordable' | 'game_over' | 'invalid_state' | 'invalid_setup', message: string) {
    super(message);
  }
}
