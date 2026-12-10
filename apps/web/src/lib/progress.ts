/**
 * Progression derived only from the player's actual completed runs (replayed, not trusted).
 * XP rewards completion and objective mastery, never competitive advantage.
 */
import { getScenario } from './content';
import { replay, scoreSession } from '@bb/engine';
import { loadGame } from './game';
import type { SavedSession } from './storage';
import { campaignSummaries } from './content';
import { longestDailyStreak } from './daily';

export const RANKS = [
  { name: 'Starter CEO', xp: 0 },
  { name: 'Rising CEO', xp: 300 },
  { name: 'Strategist', xp: 800 },
  { name: 'Industry Leader', xp: 1600 },
  { name: 'Legendary CEO', xp: 3000 },
];

export type TrophyTier = 'bronze' | 'silver' | 'gold';
export interface Achievement { id: string; title: string; requirement: string; earned: boolean; tier: TrophyTier }

export interface Progress {
  xp: number;
  rank: string;
  nextRank: { name: string; xp: number } | null;
  completed: number;
  bestScores: { key: string; label: string; score: number }[];
  achievements: Achievement[];
}

const COMPLETION_XP = 100;
const COMPLETION_CAP_PER_SCENARIO = 5;
const MASTERY_XP = 40; // once per objective per scenario/side/difficulty at >= 80% attainment

export function computeProgress(sessions: SavedSession[]): Progress {
  const finished = sessions.filter((s) => s.status !== 'active').sort((a, b) => a.updatedAt.localeCompare(b.updatedAt));
  let xp = 0;
  const completions = new Map<string, number>();
  const mastered = new Set<string>();
  const best = new Map<string, { label: string; score: number }>();
  const sides = new Map<string, Set<string>>();
  let survivedCrisis = false, profitableExpansion = false, wonShare = false, executiveFinish = false, legendFinish = false;
  let comeback = false, cashGrown = false, score600 = false, score800 = false, blitzFinish = false, challengeWon = false, seasonFinale = false;

  for (const s of finished) {
    const sc = getScenario(s.scenarioId);
    if (!sc || sc.version !== s.scenarioVersion) continue;
    let out;
    if (s.campaign?.prevSessionId) {
      const g = loadGame(s.id);
      if (!g.ok) continue;
      out = { state: g.game.state, results: g.game.results };
    } else {
      try { out = replay(sc, s.setup, s.choices); } catch { continue; }
    }
    const { state, results } = out;
    const report = scoreSession(sc, state);
    if (state.status === 'complete') {
      const n = completions.get(sc.id) ?? 0;
      if (n < COMPLETION_CAP_PER_SCENARIO) xp += COMPLETION_XP;
      completions.set(sc.id, n + 1);
      (sides.get(sc.id) ?? sides.set(sc.id, new Set()).get(sc.id)!).add(s.setup.side);
      if (s.setup.difficulty === 'executive' || s.setup.difficulty === 'legend') executiveFinish = true;
      if (s.setup.difficulty === 'legend') legendFinish = true;
    }
    for (const c of report.components) {
      const key = `${sc.id}:${s.setup.side}:${s.setup.difficulty}:${c.metric}`;
      if (c.attainmentBp >= 8000 && !mastered.has(key)) { mastered.add(key); xp += MASTERY_XP; }
    }
    const cohort = `${sc.id}:${s.setup.side}:${s.setup.difficulty}`;
    const label = `${sc.title} · ${sc.companies.find((c) => c.id === s.setup.side)?.name} · ${s.setup.difficulty}`;
    if (!best.has(cohort) || best.get(cohort)!.score < report.score) best.set(cohort, { label, score: report.score });
    const me = state.companies.find((c) => c.id === state.side)!;
    const rival = state.companies.find((c) => c.id === state.rivalId)!;
    if (state.status === 'complete' && results.some((r) => r.riskTriggered || r.event) && s.choices.includes('voluntary-recall')) survivedCrisis = true;
    if (state.status === 'complete' && s.choices.includes('second-line') && me.cumulativeOperatingProfitCents > 0) profitableExpansion = true;
    if (state.status === 'complete' && (me.shareBp ?? 0) > (rival.shareBp ?? 0)) wonShare = true;
    if (state.status === 'complete') {
      const r1 = results[0]?.after;
      const m1 = r1?.find((c) => c.id === state.side)?.shareBp ?? 0, v1 = r1?.find((c) => c.id === state.rivalId)?.shareBp ?? 0;
      if (m1 < v1 && (me.shareBp ?? 0) > (rival.shareBp ?? 0)) comeback = true;
      if (me.cashCents - me.debtCents > state.playerStartCashCents) cashGrown = true;
      if (report.score >= 600) score600 = true;
      if (report.score >= 800) score800 = true;
      if (s.blitz) blitzFinish = true;
      if (s.challenge && report.score > s.challenge.score) challengeWon = true;
      if (s.campaign && s.campaign.stageIndex === campaignSummaries(s.campaign.campaignId).length - 1) seasonFinale = true;
    }
  }
  const bothSides = [...sides.values()].some((set) => set.size >= 2);
  const streakBest = longestDailyStreak(sessions);
  const rankIdx = RANKS.reduce((acc, r, i) => (xp >= r.xp ? i : acc), 0);
  return {
    xp,
    rank: RANKS[rankIdx]!.name,
    nextRank: RANKS[rankIdx + 1] ?? null,
    completed: finished.length,
    bestScores: [...best.entries()].map(([key, v]) => ({ key, ...v })).sort((a, b) => b.score - a.score),
    achievements: [
      { id: 'first-battle', title: 'First Battle', requirement: 'Finish any battle.', earned: completions.size > 0, tier: 'bronze' },
      { id: 'share-leader', title: 'Shelf Leader', requirement: 'Finish with more market share than your rival.', earned: wonShare, tier: 'bronze' },
      { id: 'cash-machine', title: 'Cash Machine', requirement: 'Finish with more cash, net of debt, than you started with.', earned: cashGrown, tier: 'bronze' },
      { id: 'streak-3', title: 'Daily Habit', requirement: 'Finish the daily challenge three days in a row.', earned: streakBest >= 3, tier: 'bronze' },
      { id: 'both-sides', title: 'Master Both Sides', requirement: 'Finish the same battle playing each company.', earned: bothSides, tier: 'silver' },
      { id: 'comeback', title: 'Comeback Kid', requirement: 'Trail your rival after round 1, then finish ahead on share.', earned: comeback, tier: 'silver' },
      { id: 'crisis', title: 'Survive a Crisis', requirement: 'Finish a battle after issuing a voluntary recall.', earned: survivedCrisis, tier: 'silver' },
      { id: 'expansion', title: 'Profitable Expansion', requirement: 'Build new capacity and still finish with positive operating profit.', earned: profitableExpansion, tier: 'silver' },
      { id: 'score-600', title: 'Strong Finish', requirement: 'Score 600 or more.', earned: score600, tier: 'silver' },
      { id: 'blitz', title: 'Beat the Clock', requirement: 'Finish a Blitz battle.', earned: blitzFinish, tier: 'silver' },
      { id: 'challenge', title: 'Challenge Accepted', requirement: "Beat a friend's score from a challenge link.", earned: challengeWon, tier: 'silver' },
      { id: 'executive', title: 'Executive Floor', requirement: 'Finish a battle on Executive difficulty or harder.', earned: executiveFinish, tier: 'gold' },
      { id: 'score-800', title: 'Elite Operator', requirement: 'Score 800 or more.', earned: score800, tier: 'gold' },
      { id: 'season-finale', title: 'Season Finale', requirement: 'Finish the last stage of a full campaign.', earned: seasonFinale, tier: 'gold' },
      { id: 'streak-7', title: 'Week of Wins', requirement: 'Finish the daily challenge seven days in a row.', earned: streakBest >= 7, tier: 'gold' },
      { id: 'legend', title: 'Legend', requirement: 'Finish a battle on Legend difficulty.', earned: legendFinish, tier: 'gold' },
    ],
  };
}
