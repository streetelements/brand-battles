/**
 * Daily challenge, derived deterministically from the UTC date: no server, no cron.
 * Everyone on the same UTC day and difficulty gets the same published version and seed.
 * The first completed attempt per date+difficulty is the official one; later runs are practice.
 * Scores stay local until verified server rankings exist.
 */
import type { Difficulty } from '@bb/schema';
import type { SavedSession } from './storage';

export function utcDate(now: Date = new Date()): string {
  return now.toISOString().slice(0, 10);
}
export function dailySeed(date: string, difficulty: Difficulty): string {
  return `daily-${date}-${difficulty}`;
}
export function nextRollover(now: Date = new Date()): Date {
  return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1));
}
export function timeLeft(now: Date = new Date()): string {
  const ms = nextRollover(now).getTime() - now.getTime();
  const h = Math.floor(ms / 3_600_000);
  const m = Math.floor((ms % 3_600_000) / 60_000);
  return `${h}h ${m}m`;
}
/** Official attempt = the first daily run for that date and difficulty to finish (finished saves never change, so updatedAt is the completion time). */
export function officialAttempt(sessions: SavedSession[], date: string, difficulty: Difficulty): SavedSession | null {
  return sessions
    .filter((s) => s.dailyDate === date && s.setup.difficulty === difficulty && s.status !== 'active')
    .sort((a, b) => a.updatedAt.localeCompare(b.updatedAt) || a.id.localeCompare(b.id))[0] ?? null;
}
export function isPractice(s: SavedSession, all: SavedSession[]): boolean {
  if (!s.dailyDate) return false;
  const off = officialAttempt(all, s.dailyDate, s.setup.difficulty);
  return !!off && off.id !== s.id;
}

/** Consecutive UTC days with a finished official daily run, counting back from today (or yesterday, until today ends). */
export function dailyStreak(sessions: SavedSession[], today: string = utcDate()): number {
  const done = new Set(sessions.filter((s) => s.dailyDate && s.status !== 'active' && !isPractice(s, sessions)).map((s) => s.dailyDate!));
  const day = (d: string, back: number) => new Date(Date.parse(`${d}T00:00:00Z`) - back * 86400000).toISOString().slice(0, 10);
  const start = done.has(today) ? 0 : 1;
  let n = 0;
  while (done.has(day(today, start + n))) n++;
  return n;
}

/** Longest run of consecutive days with a finished official daily, ever. */
export function longestDailyStreak(sessions: SavedSession[]): number {
  const days = [...new Set(sessions.filter((s) => s.dailyDate && s.status !== 'active' && !isPractice(s, sessions)).map((s) => s.dailyDate!))].sort();
  let best = 0, run = 0, prev = 0;
  for (const d of days) {
    const t = Date.parse(`${d}T00:00:00Z`) / 86400000;
    run = t - prev === 1 ? run + 1 : 1; prev = t; best = Math.max(best, run);
  }
  return best;
}
