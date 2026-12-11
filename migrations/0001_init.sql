-- Battling Brands API: players with generated aliases and server-verified runs.
-- No emails, passwords or real names are stored. Tokens are stored only as SHA-256 hashes.
CREATE TABLE IF NOT EXISTS players (
  id TEXT PRIMARY KEY,
  alias TEXT NOT NULL,
  token_hash TEXT NOT NULL UNIQUE,
  rerolls INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS runs (
  id TEXT PRIMARY KEY,
  player_id TEXT NOT NULL REFERENCES players(id) ON DELETE CASCADE,
  cohort TEXT NOT NULL,
  slug TEXT NOT NULL,
  version INTEGER NOT NULL,
  side TEXT NOT NULL,
  difficulty TEXT NOT NULL,
  format TEXT NOT NULL,
  daily_date TEXT,
  seed TEXT NOT NULL,
  choices TEXT NOT NULL,
  run_key TEXT NOT NULL,
  state_hash TEXT NOT NULL,
  score INTEGER NOT NULL,
  status TEXT NOT NULL,
  created_at TEXT NOT NULL,
  UNIQUE (player_id, run_key)
);

CREATE INDEX IF NOT EXISTS runs_cohort_score ON runs (cohort, score DESC, created_at);
CREATE INDEX IF NOT EXISTS runs_player_time ON runs (player_id, created_at);
