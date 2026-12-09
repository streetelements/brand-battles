/**
 * Campaign and scenario progress, derived only from replay-verified saves.
 * Standalone completions count toward scenario mastery; only a finished run completes a campaign.
 */
import { CAMPAIGNS, campaignScenarios, getCampaignDetail, SCENARIOS } from '@bb/content';
import { scoreSession } from '@bb/engine';
import type { Scenario } from '@bb/schema';
import { loadGame } from './game';
import type { CampaignRun, SavedSession } from './storage';

export interface ScenarioProgress {
  standalone: boolean;
  inCampaign: boolean;
  best: number | null;
  sides: string[];
  difficulties: string[];
}

interface Verified { saved: SavedSession; scenario: Scenario; score: number; complete: boolean }

/** Replays every finished save once and keeps only those that verify. */
export function verifiedFinished(sessions: SavedSession[]): Verified[] {
  const out: Verified[] = [];
  for (const s of sessions) {
    if (s.status === 'active') continue;
    const r = loadGame(s.id);
    if (!r.ok) continue;
    out.push({ saved: s, scenario: r.game.scenario, score: scoreSession(r.game.scenario, r.game.state).score, complete: r.game.state.status === 'complete' });
  }
  return out;
}

export function scenarioProgress(v: Verified[], scenarioSlug: string): ScenarioProgress {
  const mine = v.filter((x) => x.scenario.slug === scenarioSlug && x.complete);
  return {
    standalone: mine.some((x) => !x.saved.campaign),
    inCampaign: mine.some((x) => !!x.saved.campaign),
    best: mine.length ? Math.max(...mine.map((x) => x.score)) : null,
    sides: [...new Set(mine.map((x) => x.saved.setup.side))],
    difficulties: [...new Set(mine.map((x) => x.saved.setup.difficulty))],
  };
}

export interface CampaignProgress { total: number; scenariosDone: number; runsComplete: number; runsActive: number; bestRun: number | null }

export function runScore(run: CampaignRun, v: Verified[]): number | null {
  const stages = run.sessionIds.map((id) => v.find((x) => x.saved.id === id)).filter(Boolean) as Verified[];
  if (!stages.length) return null;
  return Math.round(stages.reduce((a, b) => a + b.score, 0) / stages.length);
}

export function campaignProgress(campaignId: string, v: Verified[], runs: CampaignRun[]): CampaignProgress {
  const scen = campaignScenarios(campaignId);
  const done = scen.filter((x) => scenarioProgress(v, x.scenario.slug).best !== null).length;
  const mine = runs.filter((r) => r.campaignId === campaignId);
  const complete = mine.filter((r) => r.status === 'complete');
  const scores = complete.map((r) => runScore(r, v)).filter((n): n is number => n !== null);
  return { total: scen.length, scenariosDone: done, runsComplete: complete.length, runsActive: mine.filter((r) => r.status === 'active').length, bestRun: scores.length ? Math.max(...scores) : null };
}

export function collectionProgress(collectionId: string, runs: CampaignRun[]) {
  const ids = CAMPAIGNS.filter((c) => c.collection === collectionId).map((c) => c.id);
  const playable = ids.filter((id) => getCampaignDetail(id));
  const completed = playable.filter((id) => runs.some((r) => r.campaignId === id && r.status === 'complete'));
  return { campaigns: ids.length, playable: playable.length, completed: completed.length };
}

export interface CampaignAchievement { id: string; title: string; requirement: string; earned: boolean }

/** Deterministic achievements from verified saves and runs, scoped to one campaign. No streaks, no purchases, no randomness. */
export function campaignAchievements(campaignId: string, v: Verified[], runs: CampaignRun[]): CampaignAchievement[] {
  const inC = v.filter((x) => x.scenario.campaignId === campaignId && x.complete);
  const myRuns = runs.filter((r) => r.campaignId === campaignId);
  const played = (sid: string, side: string, test: (x: Verified) => boolean) => inC.some((x) => x.scenario.scenarioId === sid && x.saved.setup.side === side && test(x));
  const common: CampaignAchievement[] = [
    { id: 'first-scenario', title: 'Opening move', requirement: 'Finish any scenario of this campaign.', earned: inC.length > 0 },
    { id: 'both-sides', title: 'Both sides of history', requirement: 'Finish the same scenario as each company.', earned: SCENARIOS.some((sc) => sc.campaignId === campaignId && new Set(inC.filter((x) => x.scenario.slug === sc.slug).map((x) => x.saved.setup.side)).size >= 2) },
    { id: 'campaign-complete', title: 'The long game', requirement: 'Finish every scenario of this campaign in one run.', earned: myRuns.some((r) => r.status === 'complete') },
    { id: 'executive-campaign', title: 'Leveraged decade', requirement: 'Finish this full campaign on Executive.', earned: myRuns.some((r) => r.status === 'complete' && r.difficulty === 'executive') },
  ];
  const specific: Record<string, CampaignAchievement[]> = {
    BB001: [
      { id: 'rewrite-new-coke', title: 'Rewrite history', requirement: 'Finish The New Coke Decision as Coca-Cola without replacing the formula.', earned: played('BB001-S04', 'coca-cola', (x) => !x.saved.choices.includes('s04-c-replace')) },
      { id: 'recover-new-coke', title: 'Comeback', requirement: 'Replace the formula as Coca-Cola and still score 600 or more.', earned: played('BB001-S04', 'coca-cola', (x) => x.saved.choices.includes('s04-c-replace') && x.score >= 600) },
    ],
    BB002: [
      { id: 'adidas-rookie', title: 'Rewrite history', requirement: 'Finish The Rookie as Adidas after giving the rookie his own line.', earned: played('BB002-S01', 'adidas', (x) => x.saved.choices.includes('b2s1-a-signature')) },
      { id: 'nike-reform', title: 'Fix the factories', requirement: 'Finish The World Game as Nike after raising factory standards, scoring 600 or more.', earned: played('BB002-S05', 'nike', (x) => x.saved.choices.includes('b2s5-n-reform') && x.score >= 600) },
    ],
    BB003: [
      { id: 'buy-netflix', title: 'Rewrite history', requirement: 'Finish The Subscription Bet as Blockbuster after buying Netflix.', earned: played('BB003-S01', 'blockbuster', (x) => x.saved.choices.includes('b3s1-b-buy')) },
      { id: 'no-split', title: 'Keep the customers', requirement: 'Finish Streams and Kiosks as Netflix without splitting your plans, scoring 600 or more.', earned: played('BB003-S05', 'netflix', (x) => !x.saved.choices.includes('b3s5-n-split') && x.score >= 600) },
    ],
  };
  return [...common, ...(specific[campaignId] ?? [])];
}
