import { useEffect, useMemo, useState } from 'react';
import { getCampaignDetail, getScenario } from './content';
import { applyTurn, planNextScenario, createSession, extractCarry, hashState, replay, scoreSession, type CampaignCarry, type GameState, type SessionSetup, type TurnResult, forFormat } from '@bb/engine';
import type { Scenario } from '@bb/schema';
import { commitTurn, getRun, getSession, newId, putRun, putSession, putStage, type CampaignRun, type CommitOutcome, type SavedSession } from './storage';

/** A loaded scenario by id or slug (sessions store the id). */
export function scenarioById(id: string): Scenario | undefined {
  return getScenario(id);
}

export function startSession(scenario: Scenario, setup: Omit<SessionSetup, 'seed'> & { seed?: string }, extra: { dailyDate?: string; blitz?: { seconds: number }; challenge?: { from: string; score: number } } = {}): SavedSession | null {
  const seed = setup.seed ?? newId();
  const state = createSession(scenario, { ...setup, seed });
  const now = new Date().toISOString();
  const s: SavedSession = {
    id: newId(), scenarioId: scenario.id, scenarioVersion: scenario.version, setup: { side: setup.side, difficulty: setup.difficulty, format: setup.format, seed },
    choices: [], revision: 0, lastSubmissionId: null, stateHash: hashState(state), status: 'active', score: null,
    createdAt: now, updatedAt: now, ...(extra.dailyDate ? { dailyDate: extra.dailyDate } : {}),
    ...(extra.blitz ? { blitz: extra.blitz } : {}), ...(extra.challenge ? { challenge: extra.challenge } : {}),
  };
  return putSession(s) ? s : null;
}

export interface LoadedGame {
  saved: SavedSession;
  scenario: Scenario;
  state: GameState;
  results: TurnResult[];
  /** Business state this session started from, when it is a campaign stage after the first. */
  carry: CampaignCarry | null;
  run: CampaignRun | null;
}

export type LoadResult = { ok: true; game: LoadedGame } | { ok: false; reason: 'missing' | 'scenario' | 'corrupt' };

/**
 * Rebuilds a session by replay. A campaign stage first rebuilds every earlier stage and carries
 * its end state forward, so a stage can never start from numbers the engine did not produce.
 */
export function loadGame(id: string, depth = 0): LoadResult {
  const saved = getSession(id);
  if (!saved) return { ok: false, reason: 'missing' };
  const scenario = getScenario(saved.scenarioId) ?? scenarioById(saved.scenarioId);
  if (!scenario || scenario.version !== saved.scenarioVersion) return { ok: false, reason: 'scenario' };
  let carry: CampaignCarry | null = null;
  if (saved.campaign?.prevSessionId) {
    if (depth > 20) return { ok: false, reason: 'corrupt' };
    const prev = loadGame(saved.campaign.prevSessionId, depth + 1);
    if (!prev.ok || prev.game.state.status !== 'complete') return { ok: false, reason: 'corrupt' };
    carry = extractCarry(prev.game.state, prev.game.carry ?? undefined);
  }
  try {
    const { state, results } = replay(scenario, saved.setup, saved.choices, carry ?? undefined);
    if (hashState(state) !== saved.stateHash) return { ok: false, reason: 'corrupt' };
    const run = saved.campaign ? getRun(saved.campaign.runId) : null;
    return { ok: true, game: { saved, scenario: forFormat(scenario, saved.setup.format), state, results, carry, run } };
  } catch {
    return { ok: false, reason: 'corrupt' };
  }
}

/* ------------------------------------------------------------ campaign runs */

function stageSession(scenario: Scenario, setup: SessionSetup, carry: CampaignCarry | undefined, link: NonNullable<SavedSession['campaign']>): SavedSession {
  const state = createSession(scenario, setup, carry);
  const now = new Date().toISOString();
  return {
    id: newId(), scenarioId: scenario.id, scenarioVersion: scenario.version, setup, choices: [], revision: 0, lastSubmissionId: null,
    stateHash: hashState(state), status: 'active', score: null, createdAt: now, updatedAt: now, campaign: link,
  };
}

/**
 * Picks the next scenario in a campaign run: the lowest-order scenario not yet played whose
 * prerequisites are met. A branch replaces its main scenario when the branch's conditions pass;
 * a scenario whose own conditions fail is skipped.
 */
export function nextCampaignScenario(campaignId: string, played: string[], carry: CampaignCarry | null, side: string): Scenario | null {
  const detail = getCampaignDetail(campaignId);
  if (!detail) return null;
  const entry = planNextScenario(detail, getScenario, played, carry, side);
  return entry ? getScenario(entry.slug) ?? null : null;
}

export function startCampaignRun(campaignId: string, side: string, difficulty: SessionSetup['difficulty']): { run: CampaignRun; session: SavedSession } | null {
  const detail = getCampaignDetail(campaignId);
  const first = nextCampaignScenario(campaignId, [], null, side);
  if (!detail || !first) return null;
  const now = new Date().toISOString();
  const run: CampaignRun = { id: newId(), campaignId, campaignVersion: detail.version, side, difficulty, seed: newId(), sessionIds: [], status: 'active', createdAt: now, updatedAt: now };
  const session = stageSession(first, { seed: `${run.seed}:${first.scenarioId ?? first.id}`, side, difficulty, format: 'quick' }, undefined, { runId: run.id, campaignId, stageIndex: 0, prevSessionId: null });
  run.sessionIds.push(session.id);
  return putStage(session, run) ? { run, session } : null;
}

/** After a stage is complete: start the next scenario from the carried state, or close the run. */
export function continueCampaignRun(game: LoadedGame): { next: SavedSession | null; run: CampaignRun } | null {
  const run = game.run;
  if (!run || !game.saved.campaign || game.state.status !== 'complete') return null;
  if (run.sessionIds[run.sessionIds.length - 1] !== game.saved.id) {
    // Already continued (for example from another tab): return the existing next stage.
    const idx = run.sessionIds.indexOf(game.saved.id);
    const nextId = run.sessionIds[idx + 1];
    return { next: nextId ? getSession(nextId) : null, run };
  }
  const carry = extractCarry(game.state, game.carry ?? undefined);
  const played = carry.history.map((h) => getScenarioById(h.scenarioId)?.scenarioId ?? h.scenarioId);
  const next = nextCampaignScenario(run.campaignId, played, carry, run.side);
  if (!next) {
    const done = { ...run, status: 'complete' as const };
    putRun(done);
    return { next: null, run: done };
  }
  const session = stageSession(next, { seed: `${run.seed}:${next.scenarioId ?? next.id}`, side: run.side, difficulty: run.difficulty, format: 'quick' }, carry,
    { runId: run.id, campaignId: run.campaignId, stageIndex: run.sessionIds.length, prevSessionId: game.saved.id });
  const updated = { ...run, sessionIds: [...run.sessionIds, session.id] };
  return putStage(session, updated) ? { next: session, run: updated } : null;
}

function getScenarioById(id: string): Scenario | undefined {
  return getScenario(id);
}

/** Marks a run failed when a stage ends insolvent. */
export function failCampaignRun(run: CampaignRun) {
  if (run.status === 'active') putRun({ ...run, status: 'failed' });
}

/** Reloads whenever storage changes in this tab or another one. */
export function useGame(id: string | undefined): LoadResult | null {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const bump = () => setTick((t) => t + 1);
    window.addEventListener('bb-store', bump);
    window.addEventListener('storage', bump);
    return () => { window.removeEventListener('bb-store', bump); window.removeEventListener('storage', bump); };
  }, []);
  return useMemo(() => (id ? loadGame(id) : null), [id, tick]);
}

export function lockDecision(game: LoadedGame, optionId: string, submissionId: string): CommitOutcome & { result?: TurnResult } {
  const { state, result } = applyTurn(game.scenario, game.state, optionId);
  const score = state.status === 'active' ? null : scoreSession(game.scenario, state).score;
  const outcome = commitTurn(game.saved.id, game.saved.revision, submissionId, {
    ...game.saved,
    choices: [...game.saved.choices, optionId],
    stateHash: result.stateHash,
    status: state.status,
    score,
  });
  if (outcome.ok && state.status === 'insolvent' && game.run) failCampaignRun(game.run);
  return outcome.ok ? { ...outcome, result } : outcome;
}

export function companyName(s: Scenario, id: string) {
  return s.companies.find((c) => c.id === id)?.name ?? id;
}
export function companyColor(s: Scenario, id: string) {
  return s.companies.find((c) => c.id === id)?.color ?? '#C7C6CE';
}
