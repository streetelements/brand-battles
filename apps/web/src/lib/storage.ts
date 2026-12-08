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
  defaultDifficulty: 'explorer' | 'competitor' | 'executive';
  showDefinitions: boolean;
}

export interface Settings {
  motion: 'system' | 'reduced' | 'full';
}

interface Store {
  version: 1;
  profile: Profile | null;
  settings: Settings;
  sessions: Record<string, SavedSession>;
}

const empty = (): Store => ({ version: 1, profile: null, settings: { motion: 'system' }, sessions: {} });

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
