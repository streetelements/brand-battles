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
  companies: CompanyState[];
  market: { demandModifierBp: number };
  globalFlags: string[];
  pending: PendingEffect[];
  firedEvents: string[];
  choices: string[];
  lastPlayerTags: string[];
  lastRivalActionId: string | null;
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
