/**
 * Persistence for players and verified runs. D1 in production (d1store.ts), memory in tests.
 * Only server-computed values are stored: the client never supplies a score.
 */
export interface Player {
  id: string;
  alias: string;
  tokenHash: string;
  rerolls: number;
  createdAt: string;
}

export interface RunRecord {
  id: string;
  playerId: string;
  /** slug@version|side|difficulty|format (+|date for daily). Scores compare only within a cohort. */
  cohort: string;
  slug: string;
  version: number;
  side: string;
  difficulty: string;
  format: string;
  dailyDate: string | null;
  seed: string;
  choices: string;
  /** Hash of setup + choices, so a resubmitted run is stored once. */
  runKey: string;
  stateHash: string;
  score: number;
  status: string;
  createdAt: string;
}

export interface RankRow {
  rank: number;
  alias: string;
  score: number;
  createdAt: string;
  you: boolean;
}

export interface Store {
  createPlayer(p: Player): Promise<void>;
  playerByTokenHash(tokenHash: string): Promise<Player | null>;
  updateAlias(playerId: string, alias: string, rerolls: number): Promise<void>;
  deletePlayer(playerId: string): Promise<void>;
  runByKey(playerId: string, runKey: string): Promise<RunRecord | null>;
  /** The player's best run in a cohort (for daily cohorts: their first, which is official). */
  playerEntry(playerId: string, cohort: string, daily: boolean): Promise<RunRecord | null>;
  countRunsSince(playerId: string, sinceIso: string): Promise<number>;
  insertRun(r: RunRecord): Promise<void>;
  /** Top entries, one per player: best score, or the first run for daily cohorts. */
  rankings(cohort: string, daily: boolean, limit: number): Promise<{ playerId: string; alias: string; score: number; createdAt: string }[]>;
  /** How many players rank above this score in the cohort, and the total number of players. */
  position(cohort: string, daily: boolean, score: number, createdAt: string): Promise<{ above: number; total: number }>;
  runsForPlayer(playerId: string): Promise<RunRecord[]>;
}

/** Each player's entry for a cohort: daily cohorts keep the first finished run; others keep the best. */
export function entries(runs: RunRecord[], daily: boolean): RunRecord[] {
  const by = new Map<string, RunRecord>();
  for (const r of runs) {
    const cur = by.get(r.playerId);
    const better = !cur || (daily
      ? r.createdAt < cur.createdAt
      : r.score > cur.score || (r.score === cur.score && r.createdAt < cur.createdAt));
    if (better) by.set(r.playerId, r);
  }
  return [...by.values()].sort((a, b) => b.score - a.score || a.createdAt.localeCompare(b.createdAt));
}

export class MemoryStore implements Store {
  players = new Map<string, Player>();
  runs: RunRecord[] = [];
  async createPlayer(p: Player) { this.players.set(p.id, { ...p }); }
  async playerByTokenHash(h: string) { return [...this.players.values()].find((p) => p.tokenHash === h) ?? null; }
  async updateAlias(id: string, alias: string, rerolls: number) { const p = this.players.get(id); if (p) { p.alias = alias; p.rerolls = rerolls; } }
  async deletePlayer(id: string) { this.players.delete(id); this.runs = this.runs.filter((r) => r.playerId !== id); }
  async runByKey(playerId: string, key: string) { return this.runs.find((r) => r.playerId === playerId && r.runKey === key) ?? null; }
  async playerEntry(playerId: string, cohort: string, daily: boolean) {
    return entries(this.runs.filter((r) => r.cohort === cohort && r.playerId === playerId), daily)[0] ?? null;
  }
  async countRunsSince(playerId: string, since: string) { return this.runs.filter((r) => r.playerId === playerId && r.createdAt >= since).length; }
  async insertRun(r: RunRecord) { this.runs.push({ ...r }); }
  async rankings(cohort: string, daily: boolean, limit: number) {
    return entries(this.runs.filter((r) => r.cohort === cohort), daily).slice(0, limit)
      .map((r) => ({ playerId: r.playerId, alias: this.players.get(r.playerId)?.alias ?? 'Former player', score: r.score, createdAt: r.createdAt }));
  }
  async position(cohort: string, daily: boolean, score: number, createdAt: string) {
    const all = entries(this.runs.filter((r) => r.cohort === cohort), daily);
    return { above: all.filter((r) => r.score > score || (r.score === score && r.createdAt < createdAt)).length, total: all.length };
  }
  async runsForPlayer(playerId: string) { return this.runs.filter((r) => r.playerId === playerId); }
}
