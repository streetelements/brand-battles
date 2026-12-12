# Build status

Last updated: 2026-12-10 by Claude (session 17: rival transmissions, announcer, hype meter, Blitz mode, challenge links, daily streak and sealed dossier, share cards, 16-trophy room. Session 16: synthesized sound and music, cinematic beats, archive footage and books, BB001 pilot. Session 15: renamed Battling Brands. Session 14: scenarios load on demand, main bundle 11.5 MB to 1.4 MB; Executive campaign bridge loans close most of the reckless-play gap. Session 13: Phases 5 and 6, BB056 to BB078, all 78 campaigns playable; industry product art; supplied logos backfilled; Phase 4 full-campaign balance retuned. Session 12: GitHub Pages live at https://streetelements.github.io/brand-battles/ ; Phase 4 Culture Controls Everything, BB041 to BB055. Session 11: Phase 3 Disrupt or Be Disrupted, BB026 to BB040, and a fix for campaign entry rules that could strand a player. Session 10: Phase 2 Battle for the Consumer, BB011 to BB025, and three-way battles. Session 9: Milestone 7, Phase 1 complete, BB004 to BB010 as five-scenario campaigns. Session 8: Legend difficulty, GitHub Pages deployment. Session 7: Milestone 6, BB002 Nike vs. Adidas and BB003 Netflix vs. Blockbuster as five-scenario campaigns). Earlier session 6: campaign and scenario architecture, 78-campaign registry, BB001 five-scenario campaign, logos. Earlier: session 5 campaign format, BB002, BB001 fact-check. Earlier: session 4 BB001, Spin Cycle, Heat Check, registry. Earlier Dec 8 evening: BBB logo, Executive liquidity. Earlier Dec 8: design alignment. Previous: 2026-12-07 session 1. Evidence for every "Done" item is in `TEST_REPORT.md`.

## Milestones
| Milestone | Status | Notes |
|---|---|---|
| A0 Foundation | Done, pending owner visual approval | Repo, pnpm workspace, tokens, navigation, docs. Dec 8: full design alignment against `docs/visuals/01-08` (arena backdrops, two-tone wordmark with crown and laurels, glow panels, illustrated fictional avatars and advisors). Screenshots in `docs/screenshots/`. Private preview: https://claude.ai/artifact/94N5jGWGnzBBCkQffj5M3V |
| A1 Vertical slice | Done (local) | Fictional beverage battle "Fizz Frontier", guest start to final, ledger tests, save/resume, replay verification. Not deployed. |
| A1+ Daily challenge | Done (local) | `/daily`: UTC date seed per difficulty, local reset countdown, first finished run official, replays marked practice. No public rankings (needs server verification). |
| A2 Core beta | Partial | Profile/HQ local. Personal mode live (template-based, local only). Imagined mode = fictional battles. History debrief per round and full comparison view. Anonymous online players (leaderboards). Not started: scenario publishing pipeline, admin, staging. |
| Campaign architecture (addendum Milestones 1-5) | Done for BB001 | Collections, campaigns and scenarios are separate entities. BB001 has five standalone scenarios and a full campaign with carried state. Pages: /campaigns, /campaigns/:id, /campaigns/:id/run/:runId, /scenarios, /credits, /studio (read-only tracker). |
| Addendum Milestone 6 (BB002, BB003) | Done (local), pending human editorial review and playtest | BB002 Nike vs. Adidas (BB002-S01 to S05, 1984 to 1998) and BB003 Netflix vs. Blockbuster (BB003-S01 to S05, 1999 to 2011), each standalone and as a full campaign with carried state and cross-scenario consequences. Achievements are now per campaign. Generators in `content/generators/`. 3 campaigns and 15 historic scenarios playable; 75 campaigns in production. Next: Milestone 7 (rest of Phase 1, starting BB004 McDonald's vs. Burger King). |
| Addendum Milestone 7 (Phase 1: BB004 to BB010) | Done (local), pending human editorial review and playtest | McDonald's vs. Burger King, Sony vs. Nintendo, Starbucks vs. Dunkin', Apple vs. Microsoft, Marvel vs. DC, Amazon vs. Walmart, BlackBerry vs. iPhone: five 3-round scenarios each (35 new), standalone and as full campaigns with carried state. All 10 Phase 1 campaigns (50 historic scenarios) are playable research betas, status playtesting. Next: human fact-check and playtest of Phase 1, then Phase 2 (BB011 onward). |
| Phase 2: Battle for the Consumer (BB011 to BB025) | Done (local), pending human editorial review and playtest | Fifteen campaigns, 75 new scenarios (five 3-round scenarios each), standalone and as full campaigns with carried state. BB020 (Kellogg's vs. General Mills vs. Post) and BB022 (Levi's vs. Wrangler vs. Lee) are three-way battles: every company the player doesn't control acts each round. 25 campaigns and 125 historic scenarios are now playable research betas (status playtesting). Logos: Post, Lee, Monster, Wingstop and Buffalo Wild Wings have no files, so their names are typeset. Next: human fact-check and playtest of Phases 1 and 2, then Phase 3. |
| Phase 3: Disrupt or Be Disrupted (BB026 to BB040) | Done (local), pending human editorial review and playtest | Fifteen campaigns, 75 new scenarios, standalone and as full campaigns with carried state. BB036 (DoorDash vs. Uber Eats vs. Grubhub) and BB037 (Tinder vs. Bumble vs. Match) are three-way battles. Six campaigns end at their last sourced 2025 event and label what follows as open. 40 campaigns and 200 historic scenarios are now playable research betas (status playtesting). Match has no logo file, so its name is typeset. Also fixed: entry rules in BB016-S05 and BB024-S05 that could open a stage with no affordable move (both now version 2). Next: human fact-check and playtest of Phases 1 to 3, then Phase 4. |
| Phase 4: Culture Controls Everything (BB041 to BB055) | Done (local), pending human editorial review and playtest | Fifteen campaigns, 75 new scenarios, standalone and as full campaigns with carried state. 55 campaigns and 275 historic scenarios are playable research betas (status playtesting). Careful play fails under 5% everywhere; reckless play never fails full campaigns for 20 of 30 companies (gap noted in DECISIONS). Several names typeset for lack of logo files. Next: human fact-check and playtest of Phases 1 to 4, tighten full-campaign Executive balance, then Phase 5. |
| Phase 5 (BB056 to BB070) and Phase 6 (BB071 to BB078) | Done (local), pending human editorial review and playtest | 23 campaigns, 115 new scenarios, standalone and as full campaigns with carried state. All 78 campaigns and 390 historic scenarios are playable research betas (status playtesting). Careful Executive play fails under 5% in every full campaign. Battle art is now industry-specific product art with supplied logos on the name plate. Next: human fact-check and playtest, supply missing logo files. |
| Performance and Executive campaign balance | Done (local) | Scenarios load on demand (catalog plus one chunk per campaign); main bundle 1.4 MB, 309 KB gzipped. Executive and Legend campaign stages after the first open with a per-company bridge loan; reckless full-campaign play now fails at least 50% for 154 of 162 sides, careful play under 5% everywhere. Remaining: 8 sides listed in DECISIONS (session 14). |
| Sound, music and cinematic beats | Done (local) | Synthesized effects and three music loops, muted by default, with captions. Round intros, lock-in flash, breaking-news strip, confetti, shake, page transitions; reduced motion respected. |
| Excitement layer | Done (local) | Rival CEO transmissions (labeled as game characters for real companies), play-by-play announcer, hype meter in the HUD, Blitz mode (45 s clock, off by default, selected or cheapest affordable move locks at zero), head-to-head challenge links scored by replay, daily streaks and sealed dossier reveal, 1080x1350 share cards, trophy room with 16 bronze/silver/gold trophies. All local, no server, no AI calls. |
| Archive footage and books | Books: all 78 campaigns (Dec 12); footage: BB001 pilot | 110 rivalry books across 67 campaigns, every ISBN, title, publisher, year and availability read from its Bookshop.org page on Dec 12, 2026. The 11 campaigns with nothing in print carry a `booksNote`. The 12-book Strategy Shelf (`content/shelf.json`) shows after every battle. Bookshop.org affiliate links (ID 133044) appear only for books orderable there (3 out-of-stock books keep only the library link). Test: every registry campaign needs books or a `booksNote`. Footage clips remain BB001 only. |
| Campaign library (earlier entry) | Superseded | Registry (`content/registry/campaigns.json`) with BB001 playtesting, BB002 Nike vs. Adidas and BB003 Netflix vs. Blockbuster planned. BB001 (19 sources, Claude fact-checked) and BB002 Nike vs. Adidas (27 sources, 1984 to 1998) playable as research betas, status playtesting. Campaign format built: Fizz Frontier 10-round season. |
| More fictional battles | Done (local) | Spin Cycle (laundromats) and Heat Check (craft hot sauce), 5 rounds each, balanced. |
| Fourth difficulty (Legend) | Done (local) | Executive's start plus a rival that never holds course and counters 3x harder, with harsher rival and events. Measured 2 to 15% lower scores than Executive with no rise in careful-play insolvency. |
| Public deployment | Done, HTTPS pending | Approved by David Dec 9. http://battlingbrands.com live via Cloudflare DNS (Dec 11 01:58 UTC); waiting on GitHub certificate to enable Enforce HTTPS. Pages source set to GitHub Actions; every push to main builds, tests and deploys to https://streetelements.github.io/brand-battles/ (evidence in TEST_REPORT). |
| Leaderboards backend (B1 rankings) | Live | https://api.battlingbrands.com: anonymous players with generated names, server-replayed scores, daily and per-battle leaderboards, /rankings page, Settings name/export/delete. Worker + D1 on Cloudflare. Auto-deploy from Git waits on David reconnecting Cloudflare's GitHub access. |
| Skill tree | Done | HQ panel, five branches from mastered objectives. |
| B1 (rest), B2, B3, C | Not started | Seasons, server-side duels, creator tools, classroom, payments. |

## Routes
| Route | Status |
|---|---|
| `/` | Working, aligned to visual 01. Arena hero with fictional cans, BRAND/BATTLES lockup, Play free, today's challenge or resume, four mode cards with honest status (only Imagined is live), daily challenge strip, your real activity (never fake), feature strip. |
| `/play` | Working. Imagined, Historic (research beta) and Daily playable; Personal "Planned". |
| `/daily` | Working (local). |
| `/battles`, `/battles/:slug/setup` | Working, aligned to visual 04 as one battle-selection screen: industry rail (published only), real/fictional toggle (real shows the research gate), search, rivalry hero card, choose company, difficulty tiles, format/time/cash/source summary, Launch battle. |
| `/session/:id/brief` | Working, aligned to visual 05: intelligence briefing hero, situation, brand-strength bars, market overview, competitor analysis, challenges, opportunities, sources and assumptions, objectives, starting position. |
| `/session/:id/war-room` | Working. Five fictional advisors with illustrated SVG portraits; deterministic, state-driven, conflicting advice. |
| `/session/:id/decision` | Working, aligned to visual 06: round pill, VS company cards, strategy cards with icon and projected-impact row, sticky executive status bar with lock. |
| `/session/:id/results` | Working. Market pulse tiles animate between exact ledger values, share bar, share-by-round chart, full ledger, explanations. |
| `/session/:id/news` | Working. In-world headlines from actual results, persistent SIMULATED label. |
| `/session/:id/final` | Working. Score breakdown, rival comparison, decision audit, play again, switch sides, share, HQ. |
| `/session/:id/history` | Working. Historic battles: your call vs. the sourced record per played round, then outcome, timeline, debated points, discussion questions and sources once finished. Fictional: honest "no real-world record". |
| `/hq` | Working (local), aligned to visual 02: identity card, XP and stats, headquarters hero, quick actions, active battles, today's daily, achievements, executive journey, personal bests. Globe animation not built. |
| `/profile` | Working, aligned to visual 03: four-step wizard (12 diverse fictional avatars, executive identity, play style, up to 3 goals), rank journey, Create profile & enter HQ. |
| `/settings`, `/help`, `/privacy`, `/terms` | Working. Privacy/terms are drafts for owner and legal review. |
| `/session/:id/map`, `/legacy`, `/rankings`, `/seasons`, `/challenges`, `/creator`, `/classroom`, `/join/:code`, `/admin` | Not built and not linked. Visual 07 (classroom & creator) not implemented; Rankings/Creator/Classroom removed from the nav until they exist. |

## API (apps/worker, not deployed)
`GET /api/health`, `GET /api/scenarios`, `GET /api/scenarios/:id/version/:v`, `POST /api/verify` (server replay; rejects tampered choices, reports forged score/hash). Sessions, turns, rankings, duels, creator, classroom endpoints and D1 persistence not built.

## Blockers and owner decisions needed
0. Owner decisions: define the fourth difficulty level; approve accounts and a database (admin editing, leaderboards); approve an ad network. BB001, BB002 and BB003 need a human editorial sign-off and human playtest before the registry can say published (Claude's fact-check and scripted playtest are done). Logo files (if wanted) must come from David; trademark use is noted, not cleared. The 78-campaign ranked list was not attached.
1. Resolved Dec 8: Brand Battles package received; spec identical to the one built from. Owner approval of the aligned screens is now the open item.
2. Final BBB mark artwork (current wordmark is typeset text).
3. Resolved Dec 8: code is on GitHub at https://github.com/streetelements/brand-battles (private). Branches: main, feature/design-alignment, feature/bbb-logo-executive.
4. Hosting, domain, auth provider, budget alerts: not needed until staging.
5. Historical scenarios (Coca-Cola vs Pepsi, Apple vs Microsoft, Nike vs Adidas): research not started; trademark/rights review required before any real names or marks.

## Executive difficulty (Dec 8 evening)
Leveraged start: $90k own cash + $50k loan due end of round 3, overhead x1.2, sharper rival, harsher shocks, no estimates. Loan shown in setup, briefing warning, HUD, company card, decision status bar and ledger ("Loan repayment"). CFO advisor warns when cash after the loan falls below one round of overhead. Calibration in TEST_REPORT.md.

## Known issues
See `TEST_REPORT.md` "Known issues".

## Commands and outcomes (Dec 8)
- `pnpm test`: 25/25 pass (evening).
- `pnpm --filter @bb/web build`: pass, 128 KB gzip JS.
- `pnpm test:e2e`: 24/24 pass (8 tests x 360/768/1440), zero axe violations (evening).
- Preview build: `VITE_PREVIEW=1 pnpm --filter @bb/web exec vite build` (memory routing, relative paths) to `apps/web/dist-preview`, smoke-tested end to end locally, then published as a private claude.ai artifact.


## Update 2026-12-11 (session 19)
- Fact-check of all 27 dated 2025-2026 claims complete: 27/27 confirmed, see `docs/FACT_CHECK_2025_2026.md`.
- Tests: 573/573 unit, 78/78 e2e.
- Open items needing David: reconnect Cloudflare Workers Builds to GitHub (needs his GitHub password), Bookshop.org affiliate verification, legal review of Privacy/Terms drafts.

## Update 2026-12-11 (HTTPS)
- GitHub Pages DNS check succeeded; "Enforce HTTPS" ticked on Dec 11 ~10:45 AM PT (David approved "try GitHub again"). Public DNS (dns.google) returns the four GitHub Pages A records; https://battlingbrands.com serves the game.
- wrangler.toml CONTENT_ORIGIN switched to https. Dashboard variable updated to https and deployed on Dec 12.
