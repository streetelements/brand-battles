export * from './types';
export * from './engine';
export * from './score';
export * from './advisors';
export { fingerprint, stableStringify } from './hash';
export { makeRng, weightedPick, shuffle } from './prng';
export { largestRemainder, mulDivFloor } from './math';

/** Leaderboard cohort: scores compare only within the same scenario version, side, difficulty and format (and date for the daily). */
export function cohortKey(slug: string, version: number, setup: { side: string; difficulty: string; format: string }, dailyDate?: string | null): string {
  return `${slug}@${version}|${setup.side}|${setup.difficulty}|${setup.format}${dailyDate ? `|${dailyDate}` : ''}`;
}
