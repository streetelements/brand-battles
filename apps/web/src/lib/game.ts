import { useEffect, useMemo, useState } from 'react';
import { getScenario, SCENARIOS } from '@bb/content';
import { applyTurn, createSession, hashState, replay, scoreSession, type GameState, type SessionSetup, type TurnResult, forFormat } from '@bb/engine';
import type { Scenario } from '@bb/schema';
import { commitTurn, getSession, newId, putSession, type CommitOutcome, type SavedSession } from './storage';

export function scenarioById(id: string): Scenario | undefined {
  return SCENARIOS.find((s) => s.id === id);
}

export function startSession(scenario: Scenario, setup: Omit<SessionSetup, 'seed'> & { seed?: string }, extra: { dailyDate?: string } = {}): SavedSession | null {
  const seed = setup.seed ?? newId();
  const state = createSession(scenario, { ...setup, seed });
  const now = new Date().toISOString();
  const s: SavedSession = {
    id: newId(), scenarioId: scenario.id, scenarioVersion: scenario.version, setup: { side: setup.side, difficulty: setup.difficulty, format: setup.format, seed },
    choices: [], revision: 0, lastSubmissionId: null, stateHash: hashState(state), status: 'active', score: null,
    createdAt: now, updatedAt: now, ...(extra.dailyDate ? { dailyDate: extra.dailyDate } : {}),
  };
  return putSession(s) ? s : null;
}

export interface LoadedGame {
  saved: SavedSession;
  scenario: Scenario;
  state: GameState;
  results: TurnResult[];
}

export type LoadResult = { ok: true; game: LoadedGame } | { ok: false; reason: 'missing' | 'scenario' | 'corrupt' };

export function loadGame(id: string): LoadResult {
  const saved = getSession(id);
  if (!saved) return { ok: false, reason: 'missing' };
  const scenario = getScenario(saved.scenarioId) ?? scenarioById(saved.scenarioId);
  if (!scenario || scenario.version !== saved.scenarioVersion) return { ok: false, reason: 'scenario' };
  try {
    const { state, results } = replay(scenario, saved.setup, saved.choices);
    if (hashState(state) !== saved.stateHash) return { ok: false, reason: 'corrupt' };
    return { ok: true, game: { saved, scenario: forFormat(scenario, saved.setup.format), state, results } };
  } catch {
    return { ok: false, reason: 'corrupt' };
  }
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
  return outcome.ok ? { ...outcome, result } : outcome;
}

export function companyName(s: Scenario, id: string) {
  return s.companies.find((c) => c.id === id)?.name ?? id;
}
export function companyColor(s: Scenario, id: string) {
  return s.companies.find((c) => c.id === id)?.color ?? '#C7C6CE';
}
