import type { Scenario } from '@bb/schema';
import { forFormat } from './engine';
import type { GameState } from './types';
import { clamp, mulDivFloor } from './math';

export const INSOLVENCY_SCORE_CAP = 250;

export interface ScoreComponent {
  metric: string;
  label: string;
  value: number;
  baseline: number;
  target: number;
  weight: number;
  attainmentBp: number;
  points: number;
}

export interface ScoreReport {
  score: number;
  maxScore: number;
  components: ScoreComponent[];
  capped: boolean;
  rule: string;
}

export function metricValue(state: GameState, metric: string): number {
  const p = state.companies.find((c) => c.id === state.side)!;
  switch (metric) {
    case 'cumulativeOperatingProfitCents': return p.cumulativeOperatingProfitCents;
    case 'finalShareBp': return p.shareBp ?? 0;
    case 'finalCashCents': return p.cashCents;
    case 'shareGainBp': return (p.shareBp ?? 0) - state.playerStartShareBp;
    // Net of any debt still owed, so borrowing can never pad the score.
    case 'cashRetainedBp': return state.playerStartCashCents > 0 ? mulDivFloor(Math.max(0, p.cashCents - p.debtCents), 10000, state.playerStartCashCents) : 0;
    case 'finalTrust': return p.trust;
    case 'finalInnovation': return p.innovation;
    case 'finalAwareness': return p.awareness;
    default: throw new RangeError(`unknown metric ${metric}`);
  }
}

/**
 * Score = sum over objectives of weight x attainment, scaled to 1000.
 * attainment = clamp((value - baseline) / (target - baseline), 0, 1), inverted for lower-is-better.
 * Integer math throughout: attainment in basis points, points floored per component.
 * Insolvency caps the total at 250.
 */
export function scoreSession(baseScenario: Scenario, state: GameState): ScoreReport {
  const scenario = forFormat(baseScenario, state.format);
  const components: ScoreComponent[] = scenario.objectives.map((o) => {
    const value = metricValue(state, o.metric);
    const span = o.target - o.baseline;
    let att = span === 0 ? (value >= o.target ? 10000 : 0) : mulDivFloor(value - o.baseline, 10000, span);
    att = clamp(att, 0, 10000);
    if (o.direction === 'lower') att = 10000 - att;
    const points = mulDivFloor(o.weight, att, 1000);
    return { metric: o.metric, label: o.label, value, baseline: o.baseline, target: o.target, weight: o.weight, attainmentBp: att, points };
  });
  let score = components.reduce((a, c) => a + c.points, 0);
  const capped = state.status === 'insolvent' && score > INSOLVENCY_SCORE_CAP;
  if (capped) score = INSOLVENCY_SCORE_CAP;
  return {
    score, maxScore: 1000, components, capped,
    rule: 'Each objective earns weight x attainment (0 to 100% between baseline and target), totaling up to 1000. Points round down. Insolvency caps the score at 250.',
  };
}
