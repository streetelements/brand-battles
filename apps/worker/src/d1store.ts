/** D1 (SQLite) implementation of Store. Schema: migrations/0001_init.sql. */
import type { Player, RunRecord, Store } from './store';

/** Minimal D1 surface used here, so the package needs no Cloudflare type dependency. */
export interface D1Like {
  prepare(sql: string): { bind(...v: unknown[]): { first<T = unknown>(): Promise<T | null>; all<T = unknown>(): Promise<{ results: T[] }>; run(): Promise<unknown> } };
}

type RunRow = {
  id: string; player_id: string; cohort: string; slug: string; version: number; side: string; difficulty: string; format: string;
  daily_date: string | null; seed: string; choices: string; run_key: string; state_hash: string; score: number; status: string; created_at: string;
};
const toRun = (r: RunRow): RunRecord => ({
  id: r.id, playerId: r.player_id, cohort: r.cohort, slug: r.slug, version: r.version, side: r.side, difficulty: r.difficulty, format: r.format,
  dailyDate: r.daily_date, seed: r.seed, choices: r.choices, runKey: r.run_key, stateHash: r.state_hash, score: r.score, status: r.status, createdAt: r.created_at,
});
const ORDER = (daily: boolean) => (daily ? 'created_at ASC, id ASC' : 'score DESC, created_at ASC, id ASC');
/** One row per player: their first run (daily) or best run (other cohorts). */
const ENTRIES = (daily: boolean) => `SELECT * FROM (SELECT runs.*, ROW_NUMBER() OVER (PARTITION BY player_id ORDER BY ${ORDER(daily)}) AS rn FROM runs WHERE cohort = ?1) WHERE rn = 1`;

export class D1Store implements Store {
  constructor(private db: D1Like) {}
  async createPlayer(p: Player) {
    await this.db.prepare('INSERT INTO players (id, alias, token_hash, rerolls, created_at) VALUES (?1, ?2, ?3, ?4, ?5)').bind(p.id, p.alias, p.tokenHash, p.rerolls, p.createdAt).run();
  }
  async playerByTokenHash(h: string) {
    const r = await this.db.prepare('SELECT id, alias, token_hash, rerolls, created_at FROM players WHERE token_hash = ?1').bind(h).first<{ id: string; alias: string; token_hash: string; rerolls: number; created_at: string }>();
    return r ? { id: r.id, alias: r.alias, tokenHash: r.token_hash, rerolls: r.rerolls, createdAt: r.created_at } : null;
  }
  async updateAlias(id: string, alias: string, rerolls: number) {
    await this.db.prepare('UPDATE players SET alias = ?2, rerolls = ?3 WHERE id = ?1').bind(id, alias, rerolls).run();
  }
  async deletePlayer(id: string) {
    await this.db.prepare('DELETE FROM runs WHERE player_id = ?1').bind(id).run();
    await this.db.prepare('DELETE FROM players WHERE id = ?1').bind(id).run();
  }
  async runByKey(playerId: string, key: string) {
    const r = await this.db.prepare('SELECT * FROM runs WHERE player_id = ?1 AND run_key = ?2').bind(playerId, key).first<RunRow>();
    return r ? toRun(r) : null;
  }
  async playerEntry(playerId: string, cohort: string, daily: boolean) {
    const r = await this.db.prepare(`SELECT * FROM runs WHERE cohort = ?1 AND player_id = ?2 ORDER BY ${ORDER(daily)} LIMIT 1`).bind(cohort, playerId).first<RunRow>();
    return r ? toRun(r) : null;
  }
  async countRunsSince(playerId: string, since: string) {
    const r = await this.db.prepare('SELECT COUNT(*) AS n FROM runs WHERE player_id = ?1 AND created_at >= ?2').bind(playerId, since).first<{ n: number }>();
    return r?.n ?? 0;
  }
  async insertRun(r: RunRecord) {
    await this.db.prepare('INSERT INTO runs (id, player_id, cohort, slug, version, side, difficulty, format, daily_date, seed, choices, run_key, state_hash, score, status, created_at) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13, ?14, ?15, ?16)')
      .bind(r.id, r.playerId, r.cohort, r.slug, r.version, r.side, r.difficulty, r.format, r.dailyDate, r.seed, r.choices, r.runKey, r.stateHash, r.score, r.status, r.createdAt).run();
  }
  async rankings(cohort: string, daily: boolean, limit: number) {
    const { results } = await this.db.prepare(`SELECT e.player_id, p.alias, e.score, e.created_at FROM (${ENTRIES(daily)}) e JOIN players p ON p.id = e.player_id ORDER BY e.score DESC, e.created_at ASC LIMIT ?2`).bind(cohort, limit)
      .all<{ player_id: string; alias: string; score: number; created_at: string }>();
    return results.map((r) => ({ playerId: r.player_id, alias: r.alias, score: r.score, createdAt: r.created_at }));
  }
  async position(cohort: string, daily: boolean, score: number, createdAt: string) {
    const r = await this.db.prepare(`SELECT SUM(CASE WHEN score > ?2 OR (score = ?2 AND created_at < ?3) THEN 1 ELSE 0 END) AS above, COUNT(*) AS total FROM (${ENTRIES(daily)})`).bind(cohort, score, createdAt)
      .first<{ above: number | null; total: number }>();
    return { above: r?.above ?? 0, total: r?.total ?? 0 };
  }
  async runsForPlayer(playerId: string) {
    const { results } = await this.db.prepare('SELECT * FROM runs WHERE player_id = ?1 ORDER BY created_at').bind(playerId).all<RunRow>();
    return results.map(toRun);
  }
}
