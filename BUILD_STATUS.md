# Build status

Last updated: 2026-12-07 by Claude (session 1). Evidence for every "Done" item is in `TEST_REPORT.md`.

## Milestones
| Milestone | Status | Notes |
|---|---|---|
| A0 Foundation | Done, pending owner visual approval | Repo, pnpm workspace, tokens, navigation, docs, screenshots at 360/768/1440. Brand Battles visual references (`visuals/01-08`) were NOT in the supplied package, so design alignment against them has not happened. |
| A1 Vertical slice | Done (local) | Fictional beverage battle "Fizz Frontier", guest start to final, ledger tests, save/resume, replay verification. Not deployed. |
| A2 Core beta | Not started | Profile/HQ exist in local-only form. Personal mode, scenario publishing pipeline, admin, staging, auth not started. |
| B1-B3, C | Not started | |

## Routes
| Route | Status |
|---|---|
| `/` | Working. Featured rivalry (rotates when 2+ published), Play free, resume, your recent battles (real local data or honest empty state). No daily challenge or creator/classroom links yet because those features do not exist. |
| `/play` | Working. Imagined available; Historic shown as "In research"; Personal shown as "Planned". |
| `/battles` | Working. Search + industry filter over published content only. |
| `/battles/:slug/setup` | Working. Side, difficulty, objectives, source status; launches pinned session. Format fixed to quick (only format the fixture offers). |
| `/session/:id/brief` | Working. Dossier, objectives, market, starting position, assumptions, source status. |
| `/session/:id/war-room` | Working. Five fictional advisors, deterministic state-driven advice that conflicts. Portraits are abstract SVG, not illustrated people yet. |
| `/session/:id/decision` | Working. 3-5 shuffled options, cost, tradeoff, risk, difficulty-dependent estimates, lock with idempotent commit. |
| `/session/:id/results` | Working. Animated metrics between exact ledger values, share bar, full ledger, explanations. |
| `/session/:id/news` | Working. In-world headlines from actual results, persistent SIMULATED label. |
| `/session/:id/final` | Working. Score breakdown, rival comparison, decision audit, play again, switch sides, share, HQ. |
| `/session/:id/history` | Working for fictional content: honest "no real-world record" plus your decision timeline. Historical comparison awaits researched scenarios. |
| `/hq` | Working (local). Resume, XP, rank, personal bests, achievements derived by replaying real completed runs. |
| `/profile`, `/settings`, `/help`, `/privacy`, `/terms` | Working. Privacy/terms are drafts for owner and legal review. |
| `/session/:id/map`, `/legacy`, `/rankings`, `/daily`, `/seasons`, `/challenges`, `/creator`, `/classroom`, `/join/:code`, `/admin` | Not built and not linked. |

## API (apps/worker, not deployed)
`GET /api/health`, `GET /api/scenarios`, `GET /api/scenarios/:id/version/:v`, `POST /api/verify` (server replay; rejects tampered choices, reports forged score/hash). Sessions, turns, rankings, duels, creator, classroom endpoints and D1 persistence not built.

## Blockers and owner decisions needed
1. Brand Battles visual references `visuals/01-home.png` to `08-overview-concept.png` and START_HERE.md were not in the upload (the zip was the BetterBrandBureau.com package). Needed for the design alignment pass.
2. Final BBB mark artwork (current wordmark is typeset text).
3. GitHub: no authenticated GitHub access in this session, so no remote repository was created. Code exists as a local git repo and a zip handoff.
4. Hosting, domain, auth provider, budget alerts: not needed until staging.
5. Historical scenarios (Coca-Cola vs Pepsi, Apple vs Microsoft, Nike vs Adidas): research not started; trademark/rights review required before any real names or marks.

## Known issues
See `TEST_REPORT.md` "Known issues".
