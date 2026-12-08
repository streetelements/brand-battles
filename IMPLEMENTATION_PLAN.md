# Implementation plan

Owner: David E. Bracken. Source of truth: `docs/MASTER_BUILD_SPEC.md` and `docs/START_HERE.md`. Visual references: `docs/visuals/01-08`. "Implemented" below means code exists and tests pass; "Planned" means not built.

## Principles
1. One playable loop before breadth. Engine, content, tests and UI ship together per milestone.
2. Zero AI calls and near-zero marginal cost in core play: the engine runs in the browser; the server only replays to verify.
3. Honesty gates: no invented history, no fake activity, no links to unbuilt features, no real logos until cleared.
4. Every milestone updates BUILD_STATUS.md with commands, observed results and screenshots.

## Milestones
| Milestone | Scope | Status |
|---|---|---|
| A0 Foundation | Repo, tokens, navigation, docs, local dev, screenshots | Implemented. Visual alignment to 01-08 done Dec 8; awaiting owner approval |
| A1 Vertical slice | Fizz Frontier from homepage to final debrief, ledger tests, save/resume, server replay | Implemented (local) |
| A1+ Daily (pulled forward) | UTC-seeded daily per difficulty, official first run, practice replays | Implemented (local only, no public rankings) |
| A2 Core beta | Auth + D1 persistence for registered runs, session/turn API with idempotency, personal-mode template, scenario publishing workflow, admin basics, staging | Planned. Needs owner decisions: auth provider, Cloudflare account/budget alerts |
| A2 Historic | First researched scenario through evidence gate | Planned. Needs research time and rights review |
| B1 Return loop | Verified rankings, skill tree, trophy room, seasons, score duels | Planned |
| B2 Creator | Guided 5-step builder, validation, sandbox, private share, moderation | Planned (schema validation already rejects malformed effects) |
| B3 Classroom | Teacher/student flows, lesson assets, adult/synthetic pilot | Planned. Minors blocked until legal/privacy review |

## Next build order (proposed)
1. Owner review of screenshots and the private preview; adjust art direction.
2. Executive difficulty calibration (real insolvency pressure) and illustrated advisor polish.
3. Campaign format (8-12 rounds) for Fizz Frontier so capacity and delayed effects matter.
4. Staging plan + COST_MODEL with current Cloudflare quotas, for approval before any account or deploy.
5. Auth + D1 + session/turn API (G08 server-side, G12 rankings), then verified daily rankings (G13).
6. Research pipeline for the first historic candidate.

## Dependency and decision log
Dependencies are pinned in package.json files (`save-exact`). Licenses: React, React Router, Vite, Hono, Zod, Vitest, Playwright, axe-core are MIT/Apache-2.0/MPL-2.0; Barlow, Barlow Condensed and Manrope fonts are SIL OFL 1.1. Decisions are logged in `DECISIONS.md`.
