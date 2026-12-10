/**
 * Guest persistence in localStorage. Saves store only the setup and committed choices;
 * the game state is always rebuilt by deterministic replay, so a save cannot hold
 * numbers the engine did not produce. Every access is wrapped: storage can be full,
 * blocked or cleared.
 */
import type { SessionSetup } from '@bb/engine';

const KEY = 'bb.v1';

export interface SavedSession {
  id: string;
  scenarioId: string;
  scenarioVersion: number;
  setup: SessionSetup;
  choices: string[];
  /** Increments on every committed turn. Used to reject stale submissions from another tab. */
  revision: number;
  /** Submission id of the last committed turn, for idempotent retries. */
  lastSubmissionId: string | null;
  stateHash: string;
  status: 'active' | 'complete' | 'insolvent';
  score: number | null;
  /** UTC date (YYYY-MM-DD) when this is a daily challenge run. */
  dailyDate?: string;
  /** Blitz mode: a decision clock per round. Presentation only; the engine outcome is the same for the same choices. */
  blitz?: { seconds: number };
  /** Started from a friend's challenge link: who sent it and the score their replayed choices produced. */
  challenge?: { from: string; score: number };
  /** Set when this session is one stage of a full campaign run. */
  campaign?: { runId: string; campaignId: string; stageIndex: number; prevSessionId: string | null };
  createdAt: string;
  updatedAt: string;
}

export type PlayStyle = 'casual' | 'student' | 'pro';
export interface Profile {
  alias: string;
  avatarId: string;
  company: string;
  title?: string;
  playStyle?: PlayStyle;
  goals?: string[];
  defaultDifficulty: 'explorer' | 'competitor' | 'executive' | 'legend';
  showDefinitions: boolean;
}

export interface AudioSettings {
  /** Master switch; off by default (spec: mute by default). */
  on: boolean;
  /** Volumes, 0 to 100. */
  music: number;
  sfx: number;
  /** Show a short text caption for each sound. */
  captions: boolean;
}
export interface Settings {
  motion: 'system' | 'reduced' | 'full';
  audio?: AudioSettings;
}

/** A full campaign played as one company: an ordered chain of linked sessions. */
export interface CampaignRun {
  id: string;
  campaignId: string;
  campaignVersion: number;
  side: string;
  difficulty: SessionSetup['difficulty'];
  seed: string;
  sessionIds: string[];
  status: 'active' | 'complete' | 'failed';
  createdAt: string;
  updatedAt: string;
}

interface Store {
  version: 1;
  profile: Profile | null;
  settings: Settings;
  sessions: Record<string, SavedSession>;
  runs: Record<string, CampaignRun>;
}

const empty = (): Store => ({ version: 1, profile: null, settings: { motion: 'system' }, sessions: {}, runs: {} });

export function readStore(): Store {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return empty();
    const parsed = JSON.parse(raw) as Store;
    if (parsed?.version !== 1 || typeof parsed.sessions !== 'object') return empty();
    return { ...empty(), ...parsed };
  } catch {
    return empty();
  }
}

export function writeStore(s: Store): boolean {
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
    window.dispatchEvent(new Event('bb-store'));
    return true;
  } catch {
    return false;
  }
}

export function getSession(id: string): SavedSession | null {
  return readStore().sessions[id] ?? null;
}

export function listSessions(): SavedSession[] {
  return Object.values(readStore().sessions).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

export function putSession(s: SavedSession): boolean {
  const store = readStore();
  store.sessions[s.id] = s;
  return writeStore(store);
}

export type CommitOutcome =
  | { ok: true; session: SavedSession }
  | { ok: false; reason: 'stale' | 'missing' | 'storage' };

/**
 * Commit one turn. Re-reads storage first so a second tab cannot double-commit:
 * the caller's expected revision must match what is stored. A retry with the same
 * submission id after a successful write returns the stored session unchanged.
 */
export function commitTurn(id: string, expectedRevision: number, submissionId: string, next: Omit<SavedSession, 'revision' | 'lastSubmissionId' | 'updatedAt'>): CommitOutcome {
  const store = readStore();
  const cur = store.sessions[id];
  if (!cur) return { ok: false, reason: 'missing' };
  if (cur.lastSubmissionId === submissionId) return { ok: true, session: cur };
  if (cur.revision !== expectedRevision) return { ok: false, reason: 'stale' };
  const saved: SavedSession = { ...next, revision: cur.revision + 1, lastSubmissionId: submissionId, updatedAt: new Date().toISOString() };
  store.sessions[id] = saved;
  return writeStore(store) ? { ok: true, session: saved } : { ok: false, reason: 'storage' };
}

export function getRun(id: string): CampaignRun | null {
  return readStore().runs[id] ?? null;
}
export function listRuns(): CampaignRun[] {
  return Object.values(readStore().runs).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}
export function putRun(r: CampaignRun): boolean {
  const s = readStore();
  s.runs[r.id] = { ...r, updatedAt: new Date().toISOString() };
  return writeStore(s);
}
/** Writes a new stage session and its run in one store write, so they can never disagree. */
export function putStage(session: SavedSession, run: CampaignRun): boolean {
  const s = readStore();
  s.sessions[session.id] = session;
  s.runs[run.id] = { ...run, updatedAt: new Date().toISOString() };
  return writeStore(s);
}

export function getProfile(): Profile | null { return readStore().profile; }
export function saveProfile(p: Profile): boolean { const s = readStore(); s.profile = p; return writeStore(s); }
export function getSettings(): Settings { return readStore().settings; }
export function saveSettings(v: Settings): boolean { const s = readStore(); s.settings = v; return writeStore(s); }
export function exportData(): string { return JSON.stringify(readStore(), null, 2); }
export function deleteAllData(): void {
  try { localStorage.removeItem(KEY); window.dispatchEvent(new Event('bb-store')); } catch { /* storage unavailable */ }
}

export function newId(): string {
  const a = new Uint8Array(9);
  crypto.getRandomValues(a);
  return Array.from(a, (b) => b.toString(36).padStart(2, '0')).join('').slice(0, 14);
}
