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

/** Deterministic achievements from verified saves and runs. No streaks, no purchases, no randomness. */
export function campaignAchievements(v: Verified[], runs: CampaignRun[]): CampaignAchievement[] {
  const s04CokeKept = v.some((x) => x.scenario.scenarioId === 'BB001-S04' && x.complete && x.saved.setup.side === 'coca-cola' && !x.saved.choices.includes('s04-c-replace'));
  const s04CokeRecovered = v.some((x) => x.scenario.scenarioId === 'BB001-S04' && x.complete && x.saved.setup.side === 'coca-cola' && x.saved.choices.includes('s04-c-replace') && x.score >= 600);
  return [
    { id: 'first-scenario', title: 'Opening move', requirement: 'Finish any historic scenario.', earned: v.some((x) => x.complete && !!x.scenario.scenarioId) },
    { id: 'both-sides', title: 'Both sides of history', requirement: 'Finish the same historic scenario as each company.', earned: SCENARIOS.some((sc) => sc.scenarioId && new Set(v.filter((x) => x.scenario.slug === sc.slug && x.complete).map((x) => x.saved.setup.side)).size >= 2) },
    { id: 'campaign-complete', title: 'The long game', requirement: 'Finish every scenario of a full campaign in one run.', earned: runs.some((r) => r.status === 'complete') },
    { id: 'executive-campaign', title: 'Leveraged decade', requirement: 'Finish a full campaign on Executive.', earned: runs.some((r) => r.status === 'complete' && r.difficulty === 'executive') },
    { id: 'rewrite-new-coke', title: 'Rewrite history', requirement: 'Finish The New Coke Decision as Coca-Cola without replacing the formula.', earned: s04CokeKept },
    { id: 'recover-new-coke', title: 'Comeback', requirement: 'Replace the formula as Coca-Cola and still score 600 or more.', earned: s04CokeRecovered },
  ];
}
