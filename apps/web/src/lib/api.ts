/**
 * Online leaderboards. Off unless the build sets VITE_API_URL. Players join anonymously:
 * the server issues a random token (kept only in this browser) and a generated public name.
 * Scores are never sent: the server replays the saved choices and computes them itself.
 */
import { cohortKey } from '@bb/engine';
import type { SavedSession } from './storage';

/** Build-time API origin. Tests may point at a same-origin path through localStorage (CSP still applies). */
function apiBase(): string {
  try { const o = localStorage.getItem('bb-api-url'); if (o && /^\/[a-z0-9/-]*$/i.test(o)) return o.replace(/\/$/, ''); } catch { /* storage blocked */ }
  return (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/$/, '') ?? '';
}
const BASE = apiBase();
const KEY = 'bb-online-player';

export const onlineEnabled = (): boolean => !!BASE;

export interface OnlinePlayer { token: string; alias: string }
export interface RankRow { rank: number; alias: string; score: number; you: boolean }
export interface Rankings { cohort: string; players: number; rows: RankRow[]; you: { rank: number; score: number } | null }
export interface PostResult { cohort: string; score: number; counted: boolean; entryScore: number; rank: number; players: number; alias: string }

export class ApiError extends Error {
  constructor(public code: string, public status: number) { super(code); }
}

export function onlinePlayer(): OnlinePlayer | null {
  try { const v = localStorage.getItem(KEY); return v ? (JSON.parse(v) as OnlinePlayer) : null; } catch { return null; }
}
function savePlayer(p: OnlinePlayer | null) {
  try { if (p) localStorage.setItem(KEY, JSON.stringify(p)); else localStorage.removeItem(KEY); } catch { /* storage blocked */ }
}

async function call<T>(path: string, init: RequestInit = {}, auth = true): Promise<T> {
  if (!BASE) throw new ApiError('offline', 0);
  const p = auth ? onlinePlayer() : null;
  let res: Response;
  try {
    res = await fetch(`${BASE}${path}`, { ...init, headers: { 'content-type': 'application/json', ...(p ? { authorization: `Bearer ${p.token}` } : {}), ...(init.headers ?? {}) } });
  } catch { throw new ApiError('network', 0); }
  const body = (await res.json().catch(() => ({}))) as { error?: string };
  if (!res.ok) throw new ApiError(body.error ?? 'http_error', res.status);
  return body as T;
}

export async function joinOnline(): Promise<OnlinePlayer> {
  const r = await call<{ token: string; alias: string }>('/api/players', { method: 'POST' }, false);
  const p = { token: r.token, alias: r.alias };
  savePlayer(p);
  return p;
}

export async function refreshAlias(): Promise<{ alias: string; rerollsLeft: number }> {
  const r = await call<{ alias: string; rerollsLeft: number }>('/api/me');
  const p = onlinePlayer();
  if (p) savePlayer({ ...p, alias: r.alias });
  return r;
}

export async function rerollAlias(): Promise<{ alias: string; rerollsLeft: number }> {
  const r = await call<{ alias: string; rerollsLeft: number }>('/api/me/alias', { method: 'POST' });
  const p = onlinePlayer();
  if (p) savePlayer({ ...p, alias: r.alias });
  return r;
}

export async function exportOnline(): Promise<unknown> { return call('/api/me/export'); }

export async function deleteOnline(): Promise<void> {
  await call('/api/me', { method: 'DELETE' });
  savePlayer(null);
}

/** Only standalone and daily runs rank: campaign stages depend on earlier stages. */
export function rankable(s: SavedSession): boolean {
  return s.status !== 'active' && !s.campaign && !s.scenarioId.startsWith('personal-');
}

export function cohortFor(s: SavedSession, slug: string): string {
  return cohortKey(slug, s.scenarioVersion, s.setup, s.dailyDate ?? null);
}

export async function postRun(s: SavedSession, slug: string): Promise<PostResult> {
  return call<PostResult>('/api/runs', {
    method: 'POST',
    body: JSON.stringify({ slug, version: s.scenarioVersion, setup: s.setup, choices: s.choices, ...(s.dailyDate ? { dailyDate: s.dailyDate } : {}) }),
  });
}

export async function fetchRankings(cohort: string, limit = 10): Promise<Rankings> {
  return call<Rankings>(`/api/rankings?cohort=${encodeURIComponent(cohort)}&limit=${limit}`);
}

export function apiMessage(e: unknown): string {
  const code = e instanceof ApiError ? e.code : 'network';
  switch (code) {
    case 'network': return 'Could not reach the leaderboard. Your game is saved on this device; try again later.';
    case 'daily_closed': return 'That daily challenge has closed, so it can no longer be ranked.';
    case 'rate_limited': return 'Too many runs posted this hour. Try again later.';
    case 'version_mismatch': return 'This battle has been updated since you played it, so this run cannot be ranked.';
    case 'unauthenticated': return 'Your leaderboard name was removed. Join again to post scores.';
    default: return 'The leaderboard could not accept this run.';
  }
}
