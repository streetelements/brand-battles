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
