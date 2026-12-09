import type { AdvisorRole, Scenario } from '@bb/schema';
import type { GameState } from './types';
import { availableOptions, previewOption, type OptionView } from './engine';

export interface Advisor {
  role: AdvisorRole;
  name: string;
  title: string;
}

/** Fictional advisor presets. Not real people. */
export const ADVISORS: Advisor[] = [
  { role: 'cfo', name: 'Imani Vance', title: 'Chief Financial Officer' },
  { role: 'cmo', name: 'Theo Marsh', title: 'Chief Marketing Officer' },
  { role: 'coo', name: 'Rosa Delgado', title: 'Chief Operating Officer' },
  { role: 'legal', name: 'Desmond Hale', title: 'General Counsel' },
  { role: 'innovation', name: 'Kai Okoro', title: 'Head of Innovation' },
];

export interface AdvisorMessage {
  advisor: Advisor;
  favorsOptionId: string | null;
  headline: string;
  message: string;
}

const has = (v: OptionView, tag: string) => v.option.tags.includes(tag);
const pickTag = (views: OptionView[], tags: string[]) => {
  for (const t of tags) {
    const v = views.find((x) => x.affordable && has(x, t));
    if (v) return v;
  }
  return null;
};

/**
 * Deterministic, state-driven advice. Each advisor reads a different part of the ledger,
 * so recommendations genuinely conflict. No AI calls.
 */
export function advisorBriefing(scenario: Scenario, state: GameState): AdvisorMessage[] {
  const views = availableOptions(scenario, state).slice().sort((a, b) => a.option.id.localeCompare(b.option.id));
  if (!views.length) return [];
  const me = state.companies.find((c) => c.id === state.side)!;
  const rival = state.companies.find((c) => c.id === state.rivalId)!;
  const out: AdvisorMessage[] = [];
  const note = (role: AdvisorRole, v: OptionView | null, fallback: string) =>
    (v && v.option.advisorNotes[role]) || fallback;
  const A = (role: AdvisorRole) => ADVISORS.find((a) => a.role === role)!;

  // CFO: runway and best estimated operating profit
  const burn = me.fixedCostCents + Math.max(0, -me.operatingProfitCents);
  const runwayRounds = burn > 0 ? Math.floor(me.cashCents / burn) : 99;
  const loanDue = state.loan && state.loan.dueRound > state.round ? state.loan : null;
  const freeCash = me.cashCents - (loanDue ? loanDue.principalCents : 0);
  let cfoPick: OptionView | null;
  let cfoHead: string;
  if (loanDue && freeCash < me.fixedCostCents) {
    cfoPick = pickTag(views, ['conserve', 'efficiency']) ?? views.filter((v) => v.affordable).sort((a, b) => a.option.costCents - b.option.costCents)[0] ?? null;
    cfoHead = `We owe ${'$'}${Math.round(loanDue.principalCents / 100000)}k at the end of round ${loanDue.dueRound}. After that, we have ${freeCash < 0 ? 'less than nothing' : `about ${'$'}${Math.round(freeCash / 100000)}k`} to play with.`;
  } else if (runwayRounds < 3) {
    cfoPick = pickTag(views, ['conserve', 'efficiency']) ?? views.filter((v) => v.affordable).sort((a, b) => a.option.costCents - b.option.costCents)[0] ?? null;
    cfoHead = `Cash covers about ${runwayRounds} rounds of fixed costs. Protect liquidity.`;
  } else {
    let best: OptionView | null = null;
    let bestProfit = -Infinity;
    for (const v of views) {
      if (!v.affordable) continue;
      const p = previewOption(scenario, state, v.option.id);
      if (p && p.operatingProfitCents > bestProfit) { bestProfit = p.operatingProfitCents; best = v; }
    }
    cfoPick = best;
    cfoHead = 'Pick the move with the strongest profit this round. Growth has to pay for itself.';
  }
  out.push({ advisor: A('cfo'), favorsOptionId: cfoPick?.option.id ?? null, headline: cfoHead, message: note('cfo', cfoPick, 'Every dollar you spend now is a dollar you cannot use when the market turns.') });

  // CMO: awareness gap
  const gap = rival.awareness - me.awareness;
  const cmoPick = pickTag(views, gap > 0 ? ['marketing', 'brand', 'price'] : ['brand', 'marketing', 'innovation']);
  out.push({
    advisor: A('cmo'), favorsOptionId: cmoPick?.option.id ?? null,
    headline: gap > 0 ? `${scenarioName(scenario, rival.id)} is out-shouting us. Awareness gap: ${(gap / 100).toFixed(0)} points.` : 'We own more mindshare right now. Press the advantage.',
    message: note('cmo', cmoPick, 'People cannot choose a brand they do not remember.'),
  });

  // COO: utilization
  const util = me.capacity > 0 ? Math.floor((me.unitsSold * 100) / me.capacity) : 0;
  const cooPick = util >= 90 ? pickTag(views, ['capacity', 'distribution']) : pickTag(views, ['efficiency', 'conserve', 'distribution']);
  out.push({
    advisor: A('coo'), favorsOptionId: cooPick?.option.id ?? null,
    headline: state.round === 0 ? 'Plants are ready. Make sure demand you create can actually be shipped.' : `Plants ran at ${util}% last round.`,
    message: note('coo', cooPick, util >= 90 ? 'We are leaving sales on the table if we cannot make more product.' : 'We have room to grow. Do not pay for capacity we are not using.'),
  });

  // Legal: trust and risk
  const risky = views.filter((v) => v.option.risk && v.option.risk.chanceBp >= 2000);
  const legalPick = pickTag(views, ['trust', 'quality', 'conserve']);
  out.push({
    advisor: A('legal'), favorsOptionId: legalPick?.option.id ?? null,
    headline: risky.length ? `${risky.length} option${risky.length > 1 ? 's carry' : ' carries'} real downside risk this round.` : 'No major legal exposure on the table this round.',
    message: note('legal', legalPick, 'Trust takes years to build and one headline to lose.'),
  });

  // Innovation
  const innPick = pickTag(views, ['innovation', 'brand', 'capacity']);
  out.push({
    advisor: A('innovation'), favorsOptionId: innPick?.option.id ?? null,
    headline: me.innovation < rival.innovation ? 'Our product story is falling behind.' : 'We have a product edge. Make it visible.',
    message: note('innovation', innPick, 'Price cuts can be matched by Friday. A better product cannot.'),
  });
  return out;
}

function scenarioName(s: Scenario, id: string) {
  return s.companies.find((c) => c.id === id)?.name ?? id;
}
