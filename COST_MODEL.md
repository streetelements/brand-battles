# Cost model

Status: the prototype is not deployed and incurs no hosting cost. No paid service has been activated. Provider prices and free quotas below are deliberately NOT filled in: they must be checked against official Cloudflare documentation on the day staging is proposed, then approved by David.

## What a game costs today (measured on local build)
- External AI calls per game: **0** (verified by e2e network trace, G11).
- Network requests during play after initial load: **0**. The engine runs in the browser; guest saves use localStorage.
- Initial JavaScript: 425 KB minified, **128 KB gzip** (Dec 8; spec budget under 300 KB compressed). CSS about 7 KB gzip. Fonts: eight WOFF2 subsets, about 20 KB each, loaded on use.
- Private preview: hosted as a claude.ai artifact at no cost to the project; not a production host.
- Artwork: inline SVG, no image downloads.

## Projected server usage once registered play and verification exist (model, not a quote)
Assumptions per spec section 9: 6-round standard game, 1 write per round, 4 other API calls per game.

| Monthly completed games | Turn writes | Other API calls | Total requests | DB rows written (3/round) |
|---|---|---|---|---|
| 1,000 | 6,000 | 4,000 | 10,000 | 18,000 |
| 10,000 | 60,000 | 40,000 | 100,000 | 180,000 |
| 100,000 | 600,000 | 400,000 | 1,000,000 | 1,800,000 |

Before auth, browsing, rankings, retries and abuse. Static asset delivery: about 0.13 MB compressed per first visit with the current build (JS + CSS + 2-3 fonts), much less on repeat visits.

## To fill in before staging (owner approval required)
Current Workers request and CPU quotas and billing units; D1 rows read/written, storage, indexed write multipliers; R2 if used; auth/email provider; logs retention; egress; cache hit ratio; alerts at owner-approved thresholds; rate limits. Target: at most $0.001 incremental infrastructure per standard game at scale, zero LLM cost in free play.
