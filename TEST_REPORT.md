# Test report

Latest run: 2026-12-09 (campaign architecture, 78-campaign registry, BB001 S01-S05, logos). Earlier: Dec 8 late night (campaign format, BB002, BB001 fact-check). Earlier: Dec 8 night (BB001, Spin Cycle, Heat Check, registry). Earlier: Dec 8 evening (BBB logo + Executive liquidity). Earlier: Dec 8 design alignment. First run: 2026-12-07, local Linux container, Node 22.23.5, Chromium (Playwright 1.63.0, headless). Commit: see `git log`. Only observed results are recorded here.

## 2026-12-12 (session 20): books for every battle and the Strategy Shelf
Observed in this session's sandbox:
- `pnpm typecheck`: pass (all packages).
- `pnpm test` (Vitest): 10 files, 575/575 pass, including the two new book tests (every registry campaign has books or a booksNote; Strategy Shelf has 12 distinct Bookshop-sold books).
- `pnpm --filter @bb/web build`: pass.
- `npx playwright test`: 78/78 pass in 10.3 min at 360, 768 and 1440 px. `media.spec.ts` now checks the "Read about this rivalry" heading, the open Strategy Shelf, 13 Bookshop links with the affiliate URL, the disclosure and 16 library links. (youtube-nocookie.com is blocked in this sandbox; the test only asserts the embed URL.)
- After rebasing on main (3e70823): typecheck pass, 575/575 unit, build pass. First full e2e run: 77/78, one axe `target-size` failure on a book's links at 1440 px. Fixed with a 24px minimum link height in `.book` rows; excitement + media specs 12/12 pass. Full e2e rerun: 78/78 pass (8.8 min).

## Summary
| Suite | Result |
|---|---|
| TypeScript typecheck (schema, engine, content, worker, web) | 5/5 pass |
| Production build (`apps/web`) | Pass. JS 128 KB gzip (budget 300 KB) |
| Vitest (engine, schema, API, catalog) | 43/43 pass. Added: 300 seeded 10-round seasons (ledger reconciles, always an affordable move), campaign replay determinism, format projection, borrowing cannot pad cash score, BB002 record completeness, buyout-plus-IPO not free money. Earlier: New: 300 seeded runs per scenario for all 4 scenarios (ledger reconciles, shares sum to 100%, every side sees 3+ options of its own), BB001 record completeness, start shares 23-26% Coke and 16-19% Pepsi, wrong-side options rejected, registry validation and publish gate. Golden snapshot hashes updated deliberately for engine 1.1.0; ledger values unchanged. |
| Playwright e2e at 360, 768, 1440 px | 30/30 pass (10 tests x 3 viewports), including campaign setup and launch. Earlier: 27/27 (9 tests x 3 viewports), zero axe violations. New: BB001 historic flow (side brief, record hidden before the decision, record shown after, history page with sources). |
| Preview build smoke (memory router) | Pass: full game to final report, no console errors |

## Acceptance tests (spec section 11)
| ID | Status | Evidence |
|---|---|---|
| G01 | Pass | e2e: guest plays all 3 rounds to final at 3 viewports without login; every screen has a forward action. |
| G02 | Partial | BB001 historic flow runs end to end at 3 viewports; record appears only after each decision. Editorial review of claims not yet done (human task). |
| G03 | Pass | e2e rebuilds the browser's saved run in Node and compares state hashes (equal); worker test confirms server replay hash equals engine hash. |
| G04 | Pass | 1,000 seeded runs (3,000 turns) across all difficulties and sides: ledger reconciles exactly, gross/operating profit identities hold, revenue = units x price, units <= capacity, sold + unmet = demand, shares sum to 10,000 bp, indices in range, no NaN/Infinity. Insolvency path tested with a forced low-cash variant (ends session, score capped at 250). |
| G05 | Pass, calibration documented | 120 seeds per difficulty/side. Mean scores: first-shown 418-462, random 412-453, advisor-majority 443-476, informed rollout 491-564. First-shown is within 40 points of random (order behaves like chance) and the informed policy beats it by 71-104 points in every cohort. No 50% win-rate enforced. |
| G06 | Pass | Distribution push lands capacity +15,000 next round and unlocks the retailer deal; price cut multiplies rival match-price weight >5x and unlocks price follow-ups; quality issue unlocks recall and removes premium edition. |
| G07 | Pass | e2e: final report opens, Rewrite History routes correctly, Switch sides starts a new session as the other company. |
| G08 | Pass (guest/local) | e2e: two tabs on the same session; the second tab reloads to the next round after the first commits, never a double commit (choices length checked). Refresh/resume via replay. Server-side idempotency not built yet. |
| G09 | Pass for current content | Only fictional content; schema rejects non-fictional scenarios without sourced claims. UI labels fiction and SIMULATED news. |
| G10 | Not started | No personal mode yet. |
| G11 | Pass | e2e network trace during a full game: zero requests to any host other than localhost. No paid gates exist. |
| G12 | Pass (verification endpoint) | Worker rejects tampered choices (400 ineligible), reports forged score mismatch and returns the replayed score. Rankings not built. |
| G13 | Partial pass (local) | e2e: two daily runs share one seed; first finished run stays Official, the replay shows Practice; only one Official. UTC rollover and server cohort isolation not tested (no server). |
| G14-G18 | Not started | Duels, creator, moderation, classroom not built. |
| G19 | Partial pass | axe-core (WCAG 2.0/2.1/2.2 A and AA tags) reports zero violations on all 15 tested routes/states at 360, 768 and 1440; no horizontal overflow on any; keyboard-only round completed; reduced-motion run skips the lock animation; focus outline present. Manual screen-reader testing not done. |
| G20 | Pass for built features | No dummy data, fake activity or fake buttons; unbuilt routes are not linked. |
| G21 | Not started | No staging. |

## Fixes made during testing
- axe: SIMULATED stamp contrast (white on magenta at 12px) fixed with dark text.
- axe: scrollable tables and HUD were not keyboard focusable; tables now focusable regions, HUD wraps on mobile instead of scrolling.
- Layout: `.page` padding overrode `.wrap` gutters; fixed.
- Mobile: score breakdown table now stacks into labeled rows below 600px.

## Balance snapshot (pnpm balance 30)
Every legal path (64 per seed) x 30 seeds per cohort. Score p10/p50/p90: explorer about 335/435/534, competitor 297/407/534, executive 266/386/518. Top paths span four distinct styles (distribution + retail partnership, price war, brand campaign + lean suppliers, conserve + lean), each within about 5% of the best average, so no single dominant line.

## Fixed in Dec 8 review
- Profile form crashed on render (an input named `style` shadowed `form.style`); renamed.
- Projected-impact arrows lost their gain/loss colors; fixed.
- HQ title overflowed its panel; advisor titles cramped; checkbox unstyled; fixed.

## Known issues
| Severity | Issue | Repro / note |
|---|---|---|
| Medium | Visual alignment awaits owner approval. Not yet built from the mockups: HQ rotating globe, classroom & creator screen (07), rankings, domination map, skill tree. | See screenshots. |
| Low | Preview artifact: data export download and Web Share are blocked by the viewer frame; share falls back to clipboard. Refreshing the preview returns to Home (in-memory routing) but saves persist. | Preview only. |
| Resolved | Executive lacked failure pressure. | Fixed Dec 8 with the leveraged start; see Executive calibration below. |
| Low | "Build a second bottling line" is a trap in a 3-round game because capacity never binds. Intentional teaching moment, but it may read as a bad option rather than a tradeoff. | Revisit with campaign format. |
| Low | Executive max scores slightly exceed Explorer max in some seeds because harsher shocks hit the rival too. Scores are only compared within cohort, so no fairness issue. | Calibration note. |
| Low | Avatars and advisors are simple vector illustrations, less detailed than the mockups' rendered portraits. | Commission or approve higher-fidelity art later. |
| Info | Real-device and Safari/Firefox testing not performed; only headless Chromium. | |
| Info | Full-page screenshots show sticky header/HUD mid-page; that is a capture artifact, not a layout bug. | |

Screenshots: `docs/screenshots/{mobile-360,tablet-768,desktop-1440}-NN-*.png` (17 states each).

## Executive calibration (Dec 8, `npx tsx scripts/exec-check.ts executive 120`)
| Play style | Lumen insolvent | Torque insolvent | Mean score (Lumen / Torque) |
|---|---|---|---|
| Random | 5.0% | 9.2% | 297 / 292 |
| Big spender (most expensive affordable move) | 98.3% | 100% | 255 / 250 |
| Informed (imagines futures before choosing) | 0.0% | 4.2% | 393 / 358 |

Unit tests lock this in: big spender insolvent above 90%, a careful policy below 5% on both sides. G05 on Executive: first-shown 297-299, informed 402-419.
Fixed during this pass: the new nav endorsement overrode the mobile hide rule and caused 13px overflow at 360px; caught by e2e and fixed.

## Claude playtest, 2026-12-08 (scripted full games, then screenshots reviewed by Claude)
| Battle | Side | Viewport | Result |
|---|---|---|---|
| BB001 | Pepsi | 1440 | 5 rounds to final; record shown after each round; history lists all 5 records and sources; no console errors |
| BB001 | Coca-Cola | 360 | Same; no overflow, no console errors |
| BB002 | Nike | 1440 | Same; found briefing "fully fictional" bug and soda-can art (both fixed) |
| BB002 | Adidas | 360 | Same; found lowercased rival names in sentences (fixed) |
This is not a substitute for the human playtest required before ready_for_approval.

## 2026-12-09 run
| Suite | Result |
|---|---|
| Vitest | 59/59 pass. New `campaign.test.ts` (11): 78 registry rows in 6 collections with contiguous IDs; BB001 five scenarios with stable IDs, sourced records, 3+ eligible options per side; carry-forward keeps cash, debt, prices and flags (standalone start differs); keeping a rejected formula costs exactly -1200 trust entering S05 while restoring it costs nothing; a full five-scenario campaign replays to identical hashes twice; Executive loan applies once and an outstanding loan and pending effects carry with remaining terms; insolvent companies cannot continue; planner order, branch taken only when its conditions pass, failing conditional skipped, broken graphs rejected. Catalog test now runs 300 seeded games on each of 10 scenarios. |
| Playwright 360/768/1440 | 36/36 pass, zero axe violations. New: campaign library, planned campaign honesty, scenario library filter, credits, production tracker; full campaign from start through scenario 1 into scenario 2, asserting the HUD cash in scenario 2 equals scenario 1's final cash. |
| Balance (Competitor, exhaustive paths) | Pivotal moves lead in each scenario (heritage ads/grocery deals and the blind test in S01; Diet Coke in S02; the superstar in S03; keeping the original in S04; the East German blitz and the India acquisition in S05). |
| Executive (60 seeds, exec-check) | Careful play 0 to 1.7% insolvent everywhere. Reckless spending insolvent: S01 Coke 0%, Pepsi 100%; S02 Coke 85%, Pepsi 0%; S03 100%/85%; S04 Coke 100%, Pepsi 0%; S05 100%/100%. |

## 2026-12-09 run (session 7, Milestone 6)
| Suite | Result |
|---|---|
| Vitest | 76/76 pass. New in `campaign.test.ts` (7): BB002 and BB003 each have five scenarios with stable IDs, every round record cites a source listed in its own scenario, 3+ eligible options per side; each plays as a full five-scenario campaign for both companies with carried state and replays to identical hashes; a signature line in BB002-S01 adds exactly +400 loyalty entering S02 (0 without); keeping Total Access adds +400 loyalty entering BB003-S05, cutting it costs -300; the 2009 kiosk surge is a fixed historical event (quietWeight 0) while Blockbuster's outcome stays dynamic. The catalog test now runs 300 seeded games on each of 20 scenarios (ledgers reconcile, shares total 100%, scores in range). |
| Playwright 360/768/1440 | 39/39 pass, zero axe violations. New: BB002 and BB003 campaign pages list all five scenarios and the full-campaign start; starting BB003 as Blockbuster opens scenario 1 of 5 with Blockbuster's own options. |
| Executive, standalone (exec-check, 60 seeds) | Careful (informed) play 0% insolvent in all 20 scenario-side combinations. Reckless spending insolvent: BB002 S01 Nike 70% / Adidas 97%; S02 0% / 58%; S03 100% / 100%; S04 45% / 100%; S05 37% / 100%. BB003 S01 Netflix 100% / Blockbuster 0%; S02 100% / 0%; S03 7% / 0%; S04 100% / 0%; S05 0% / 45%. |
| Executive, full campaign (`campaign-chain.ts`, 40 runs; careful 10) | BB002: careful 0% failed for Nike and Adidas; reckless 65% (Nike) and 97.5% (Adidas) failed. BB003: careful 0% failed for Netflix and Blockbuster; reckless 100% (Netflix) and 0% (Blockbuster) failed. Competitor: 0% failed for every policy and side. BB001 for reference: careful 0%, reckless Pepsi 100%, Coca-Cola 0%. |
| Claude visual check | BB003 campaign page, brief and round 1 decision as Netflix at 1440: logos render on light chips, no console errors. Not a substitute for the human playtest. |

## 2026-12-09 run (session 8, Legend and deployment)
| Suite | Result |
|---|---|
| Vitest | 77/77 pass. New: Legend exists for every scenario with Executive's cash, overhead and loan, and the rival never holds course in a full Legend game. Catalog and 1,000-run simulation tests now include Legend. Golden snapshots unchanged. |
| Playwright 360/768/1440 | 39/39 pass. |
| Subpath build | `VITE_BASE=/brand-battles/` build served at /brand-battles/: deep link to /campaigns/BB003 loads, no console errors or failed requests; 404.html fallback emitted. |
| GitHub Actions run 48376477121 | Build job passed (install, 77 unit tests, build). Deploy job failed because GitHub Pages is not enabled on the repository yet. |
| Legend vs. Executive (exec-check, 40 seeds) | Fizz Frontier informed 402/361 to 346/355; BB001-S01 548/416 to 522/386; BB002-S03 341/362 to 326/348; BB003-S04 605/319 to 572/313. Careful insolvency 0 to 2.5% in both. |

## 2026-12-09 run (session 9, Phase 1 BB004 to BB010)
| Suite | Result |
|---|---|
| Vitest | 124/124 pass. New: all 10 Phase 1 campaigns have five scenarios with stable IDs, sourced records and 3+ eligible options per side, and each plays as a full campaign for both companies with identical replay hashes; Legend and per-company overhead (`sideFixedCostBp`) rules. Catalog test covers all 55 scenarios. Golden snapshots unchanged. |
| Playwright 360/768/1440 | 42/42 pass, zero axe violations. New: BB004 to BB010 campaign pages show five scenarios and a working Start full campaign button, no horizontal overflow. |
| Executive, standalone (sidetune, 60 seeds) | Careful (informed) play at or below 3.4% insolvent in all 70 BB004 to BB010 company-scenario combinations. Reckless insolvent at or above 50% in 32 of 70. Per-scenario values in `content/generators/balance/`. |
| Executive, full campaign (`campaign-chain.ts`, 40 runs, careful 10) | Careful 0% failed for all 14 companies. Reckless failed: McDonald's 7.5%, Burger King 0%; Sony 5%, Nintendo 5%; Starbucks 0%, Dunkin' 47.5%; Apple 0%, Microsoft 0%; Marvel 35%, DC 5%; Amazon 100%, Walmart 100%; BlackBerry 12.5%, iPhone 55%. |

## 2026-12-09 run (session 10, Phase 2 BB011 to BB025)
| Suite | Result |
|---|---|
| Vitest | 219/219 pass. New: Phase 2 registry has exactly BB011 to BB025 playable; every playable campaign (25) has five sourced scenarios and replays deterministically as a full campaign for every company; three-way battles: in BB020-S05 the other two companies both act every round for each of the three sides, every ledger reconciles, replay hashes match, and a full Post campaign carries all three companies through five stages; two-company scenarios carry no extra rivals. Catalog test covers all 130 scenarios. Golden snapshots unchanged. |
| Playwright 360/768/1440 | 45/45 pass, zero axe violations. New: all 15 Phase 2 campaign pages show a working Start full campaign button with no overflow; BB012 shows Monster; starting BB020 offers Kellogg's, General Mills and Post. |
| Executive, standalone (sidetune, 60 seeds) | Careful (informed) play at or below 3.4% insolvent in every Phase 2 company-scenario combination. Per-scenario values in `content/generators/balance/side-bb011.json` to `side-bb025.json`. |
| Executive, full campaign (`campaign-chain.ts`, 40 runs, careful 10) | Careful 0% failed for 29 of 32 companies; Taco Bell, Wrangler and Lee 10% (1 of 10) at 40 runs and 2.5% (1 of 40) at 160 runs; L'Oréal 0 of 10 at 40 runs and 2.5% (1 of 40) at 160 runs. Reckless failed: Pizza Hut 50%, Domino's 52.5%; Red Bull 17.5%, Monster 7.5%; Target 80%, Walmart 95%; KFC 25%, Chick-fil-A 32.5%; Hershey 22.5%, Mars 72.5%; Hasbro 0%, Mattel 62.5%; Taco Bell 0%, Chipotle 47.5%; Häagen-Dazs 5%, Ben & Jerry's 5%; North Face 65%, Patagonia 7.5%; Kellogg's 85%, General Mills 32.5%, Post 20%; Subway 12.5%, Quiznos 10%; Levi's 5%, Wrangler 100%, Lee 100%; Estée Lauder 15%, L'Oréal 2.5%; Louis Vuitton 0%, Gucci 10%; Wingstop 95%, Buffalo Wild Wings 20%. |

## 2026-12-09 run (session 11, Phase 3 BB026 to BB040)
| Suite | Result |
|---|---|
| Vitest | 310/310 pass. New: Phase 3 registry has exactly BB026 to BB040 playable and BB036 and BB037 have three companies; every playable campaign (40) has five sourced scenarios and replays deterministically as a full campaign for every company; no campaign entry rule takes cash (guards the stranded-player bug below). Catalog test covers all 205 scenarios. Golden snapshots unchanged. |
| Playwright 360/768/1440 | 48/48 pass, zero axe violations (after a rebuild with the final content). New: all 15 Phase 3 campaign pages show a working Start full campaign button with no overflow; starting BB036 offers DoorDash, Uber Eats and Grubhub. Test changes: the four tests that loop over many pages with an axe scan each now have a 3-minute budget (they exceeded 60 seconds on tablet once 200 scenarios existed); the scenario-library Company filter is found by its new accessible name. An earlier run had 7 to 8 failures: timeouts while balance simulations ran on the same machine, and the ambiguous Company filter. |
| Bug found by `campaign-chain.ts` | BB032's chain crashed: a campaign entry rule took cash before round 1, leaving Napster with no affordable move. Same pattern in BB016-S05 and BB024-S05 (live since Phase 2). Fixed in content and guarded by the new unit test; see `DECISIONS.md`. After the fix, BB016 careful play: Hasbro 0%, Mattel 2.5% (1 of 40); BB024: both 0%. |
| Executive, standalone (sidetune, 60 seeds) | Careful (informed) play at or below 3.4% insolvent in every Phase 3 company-scenario combination after tuning. Per-scenario values in `content/generators/balance/side-bb026.json` to `side-bb040.json` (first-stage values changed by hand afterwards are noted in each file). |
| Executive, full campaign, BB026 to BB030 (`campaign-chain.ts`, 40 runs, careful 10) | Careful 0% failed for all 10 companies. Reckless failed: Xbox 100%, PlayStation under 13%; Uber 67.5%, Lyft 57.5%; Facebook 100%, Snapchat 52.5%; TikTok 100%, Instagram 0%; Netscape 17.5%, Microsoft 100%. Not rerun at 160. |
| Executive, full campaign, BB031 to BB040 (160 runs, careful 40) | Careful 0% failed for all 22 companies. Reckless failed: eBay 100%, PayPal 96.9%; Napster 100%, the Labels 0%; IBM 10%, UNIVAC 23.8%; Tesla 0%, Detroit 14.4%; SpaceX 26.9%, Blue Origin 48.1%; DoorDash 100%, Uber Eats 11.3%, Grubhub 78.1%; Tinder 100%, Bumble 100%, Match 100%; OpenAI 100%, Google 2.5%; Warby Parker 100%, Luxottica 10%; Meta 30.6%, Google 0.6%. The low cases are cash-rich incumbents where no first-stage setting separated reckless from careful play; careful play was kept safe. |

## 2026-12-09 GitHub Pages deployment
| Check | Result |
|---|---|
| Pages source | Set to GitHub Actions in repo settings (by Claude in David's browser, at his request). |
| Deploy workflow | Run 48456760577 (commit 1d41d52) rerun: success. |
| Live site | https://streetelements.github.io/brand-battles/ loads the home page (checked in Chrome). |

## 2026-12-09 run (session 12, Phase 4 BB041 to BB055)
| Suite | Result |
|---|---|
| Vitest | 400/400 pass. New: Phase 4 registry has exactly BB041 to BB055 playable; every playable campaign (55) has five sourced scenarios and replays deterministically as a full campaign for every company; no campaign entry rule takes cash. The entry-cash test caught one new BB055 rule before commit (fixed). Golden snapshots unchanged. |
| Playwright 360/768/1440 | Full run: 48 passed, 3 failed. The 3 failures were one test at all three sizes that used BB045 as its example of an unplayable campaign; BB045 is now playable, so the test points at BB060 (planned). That test then passed at all three sizes (3/3). New: all 15 Phase 4 campaign pages show a working Start full campaign button with no overflow and zero axe violations; BB052 shows its typeset company names. |
| Executive, standalone (sidetune, 60 seeds) | Careful (informed) play at or below 3.4% insolvent in every Phase 4 company-scenario combination after tuning; values in `content/generators/balance/side-bb041.json` to `side-bb055.json`. |
| Executive, full campaign (`campaign-chain.ts`, 160 runs, careful 40) | Careful failed under 5% for all 30 companies: 0% everywhere except Paramount 2.5% (BB055). Before fixes: Hearst's Journal 10% then 12.5%, Toys R Us 7.5%. Reckless failed 100%: WCW, USFL, Universal, Fox Sports, Hearst's Journal, F1, KB Toys, Paramount; Toys R Us 5.6%; Disney parks 0.6%; 0% for the other 20 companies (gap recorded in DECISIONS). |

## 2026-12-09 run (session 13, Phases 5 and 6 BB056 to BB078, product art, logos)
| Suite | Result |
|---|---|
| Vitest | 539/539 pass. New: Phase 5 and 6 registry ids playable, BB066 and BB074 have three companies, no campaign is planned; every scenario industry has product art (art.test.ts). The entry-cash test caught a BB069-S04 rule that took cash; fixed before commit. |
| Build | `pnpm --filter @bb/web build` succeeds. |
| Playwright 360/768/1440, first full run | 49 passed, 8 failed. Causes: the battle-art test matched five Boeing images (strict mode; fixed with `.first()`); G01 and G08 timed out; the static-pages screenshot of /battles failed because the page was 145,701 px tall at 1440 with 1,327 SVGs. |
| Fix | /battles now shows 12 battles at a time with a "Show more battles" button and a "Showing N of M" count (resets when filters change). The art test now checks the button. |
| Playwright rerun of the failing tests | Battle art, G08 and static pages at all three sizes: 9/9 pass after the fix. G01 desktop passed on its rerun. |
| Executive, full campaign, Phases 5 and 6 (`campaign-chain.ts`, 160 runs, careful 40) | Careful failed under 5% for every company in BB056 to BB078. Nonzero careful: Budweiser 2.5% (BB067), Dannon 2.5% (BB074). Fixed with stage relief before the final check: Shein (was 45 to 47.5%), hotels 7.5%, landlords 5%, Chobani 7.5%, Dannon 10% then 5%, action camera rivals 47.5%. Reckless failed 100% for Lamborghini, Boeing, FedEx, Airbnb, CVS, Walgreens, Zara, Shein, Chobani, WeWork; under 10% for Ford, Toyota, Southwest, UPS, Marriott, Dannon (0%), hotels (0%), landlords (0%). |
| Phase 4 recheck after backoff (160 runs) | Careful 0% for Netflix, HBO, Taylor Swift, catalog owner, Tonight Show, Late Show, Gibson, Fender. Reckless: HBO 50.6%, catalog owner 33.1%, Gibson 18.1%, Fender 8.8%, Netflix 8.1%, Tonight Show 6.3%, Taylor Swift 3.8%, Late Show 0%. |
| Playwright full run after the pagination fix | 46 passed, 11 failed, all timeouts or late assertions. Cause found: after an environment restart two full e2e runs ran at once on 2 cores (load average near 10). |
| Rerun of those 6 tests x 3 sizes on an idle machine | 18/18 pass (G01, G08, G13, Phase 1 pages, Phase 5 and 6 pages, battle art). Combined with the 46: all 57 tests have passed on this build. Note: the main bundle is 11.5 MB (1.37 MB gzipped) with 390 scenarios; splitting content per campaign is a recommended follow-up. |

## 2026-12-10 run (session 14: on-demand content, Executive campaign bridge loans)
| Suite | Result |
|---|---|
| Typecheck | All five packages pass. |
| Vitest | 542/542 pass. New: catalog equals summarize() of every scenario; the `@bb/content/meta` entry carries no full scenarios; bridge loans only on Executive and Legend, never in a first stage, and match `campaign-loans.json`; loan rules (difficulty loan only in stage 1, bridge loan later, none on top of an unpaid loan, none on Competitor or standalone). One old test asserted "no loan after stage 1" and was updated to the new rule. Golden snapshots unchanged. |
| Build | Main JS 11,553,491 bytes before; 1,404,710 bytes (309 KB gzipped) after, plus 78 campaign chunks (BB059: 129,597 bytes, 14,707 gzipped) and 5 fictional-scenario chunks. |
| Page load, Playwright desktop 1440 (goto to network idle) | Before (session 13 build): /battles 5,190 ms, /play 2,215 ms, /campaigns/BB059 2,025 ms. After: / 887 ms, /battles 857 ms, /campaigns/BB059 764 ms, /scenarios 1,095 ms, /daily 734 ms. |
| Playwright 360/768/1440 | 57/57 pass in one run, 5.9 minutes (previous full runs took 24 to 32 minutes). |
| Big spender survey, Executive full campaign (`scripts/spender-survey.ts`, 80 runs per side) | Before: 76 of 162 sides failed at least 50%; 22 sides at 0%. After bridge loans: 154 of 162 at least 50% (106 at 80% or more); under 50%: Starbucks 0%, Taco Bell 0%, Hotels 0%, Dannon 0%, Office landlords 0%, PlayStation 37.5%, Southwest 40%, Christie's 25%. |
| Careful play with bridge loans (`campaign-pressure.ts` verification, 40 runs per tuned side) | At most 2.5% insolvent for all 81 tuned sides. Spot check with `campaign-chain.ts 160` from the files: BB001 Coca-Cola reckless 83.8%, careful 0%; BB007 Apple 95.6%, careful 0%; BB046 Netflix 100%, careful 0%; BB074 Yoplait 100%, careful 0%, Dannon careful 2.5% (unchanged, no loan). |

## 2026-12-10 run (sessions 15 and 16: rename, sound and motion, archive footage and books)
| Suite | Result |
|---|---|
| Typecheck | All packages pass. |
| Vitest | 543/543 pass. New: media file integrity (every clip points at a real scenario round with a historical record; ids unique; ISBN-13 check digits validated by the schema). |
| Sound play-through (Playwright, desktop, sound on) | A full Fizz Frontier battle with sound and captions on, no console or page errors. Screenshots confirmed the round intro, lock-in slam, breaking-news strip and final score. Found and fixed: the decision screen fired the next round's intro under "Locked in". |
| Media (new `media.spec.ts`, 360/768/1440) | 3/3 pass. BB001-S04 results show the CBS clip only after round 1 is decided; zero requests to YouTube before play; pressing play inserts a youtube-nocookie iframe; no clip on rounds without footage; deeper dive with 4 Bookshop.org and library links on the final report; axe clean on both pages. (The sandbox blocks YouTube, so playback itself was not observed.) |
| Playwright full suite | First run: 54/57 pass, 3 failed (axe caught text mid-fade on the news page; the header overflowed 31px at 360px). Fixed (movement-only transitions; tighter phone header), reruns pass. Second full run with media: 59/60, 1 failed (360px header overflowed before web fonts loaded). Fixed by a smaller phone header; verified 0px overflow on 5 pages with fonts blocked; static pages and G01 rerun at 360 pass. |

## 2026-12-10 run (session 17: excitement layer)
- `pnpm test`: 8 files, 551/551 passed (new tests/engine/excitement.test.ts, 8 tests: challenge round-trip, tampering, replay-verified score, streaks, voice determinism, hype bounds, trophy set).
- `pnpm --filter @bb/web build` then `pnpm test:e2e`: first run 65/66, one overflow failure (3 px at 768 on the campaign decision HUD). Fixed by letting the HUD wrap; reran game.spec + excitement.spec 63/63 and media.spec 3/3, at 360, 768 and 1440 with axe.
- New tests/e2e/excitement.spec.ts: Blitz clock expiry locks a move (fake clock), transmission, hype and announcer visible, challenge link copied, opened in a second page with the replayed score, tampered link rejected; trophy shelves and sealed dossier persist across reload. axe clean on each.

## 2026-12-11 run (session 17c: Bookshop.org affiliate links)
- `pnpm test` 551/551. Web build, then tests/e2e/media.spec.ts 3/3 at 360/768/1440 with axe: one Bookshop link (bookshop.org/a/133044/9780465029174), four library links, affiliate disclosure visible.
- Manual check in Chrome: /a/133044/9780465029174 opens For God, Country & Coca-Cola with affiliate=133044; 9780553051773, 9780394552736 and 9780375505621 return Bookshop "Page Not Found".

## 2026-12-11 01:58 UTC: custom domain live (HTTP)
- dns.google NS for battlingbrands.com returns kip.ns.cloudflare.com and samara.ns.cloudflare.com.
- GitHub Pages settings show "Your site is live at http://battlingbrands.com/" (custom domain DNS check still in progress, so HTTPS certificate not yet issued).
- Loaded http://battlingbrands.com/ in Chrome: Battling Brands home page renders (title "Battling Brands · Powered by Better Brand Bureau"). Enforce HTTPS pending.

## 2026-12-11 run (session 17d: challenge link fix)
- `pnpm test` 551/551. Web build, then `pnpm test:e2e` 69/69 at 360/768/1440 with axe, including a new test with navigator.clipboard and navigator.share removed: the link field shows a /challenge/ URL and a status message appears.

## 2026-12-11 run (session 18: backend)
- `pnpm test`: 568/568 (new apps/worker/test/backend.test.ts runs every API test against both the memory store and the real D1 SQL via node:sqlite: anonymous players, server replay scoring, idempotent resubmits, forged/unfinished/stale rejection, daily window and seed checks, first-run-counts for daily, rate limit, alias rerolls, export, delete, CORS, cohort validation, manifest freshness, tampered content rejection).
- `pnpm --filter @bb/web build`, then tests/e2e/online.spec.ts 6/6 at 360/768/1440 with axe (posting through the real API app via scripts/dev-api.ts; hidden when no API is configured). Launch-polish pages 3/3 viewports with axe.
- Live smoke test against https://api.battlingbrands.com (in Chrome): health ok (engine 1.1.0); create player 201; fizz-frontier run 201 score 499 rank 1 of 1; forged run 400 ineligible; rankings 200 with the player marked you; DELETE /api/me 200; rankings afterwards 0 players. Local engine score for the same run: 499.

## 2026-12-11 run (session 18b: personal mode, skill tree)
- `pnpm test` 573/573 (tests/engine/personal.test.ts: all three templates rename both companies everywhere, keep ids and play to the end; name cleaning; skill tree starts untested).
- `pnpm --filter @bb/web build`, then `pnpm test:e2e` 78/78 at 360/768/1440 with axe, including personal.spec.ts (validation, play, reload, no leaderboard or challenge link, saved list) and the HQ skill tree.

## 2026-12-11 Session 19 (fact-check, docs only)
- `pnpm test`: 573/573 passed (observed).
- `pnpm --filter @bb/web build`: succeeded.
- `pnpm test:e2e`: 78/78 passed in 8.6 min (observed).

## 2026-12-11 HTTPS check (observed)
- GitHub Pages settings: "DNS check successful", Enforce HTTPS checked.
- dns.google A records: 185.199.108-111.153 (TTL 300). https://battlingbrands.com returned the Battling Brands page.
- One local Chrome still showed GoDaddy's /lander page from a stale DNS cache; not a site fault.

## 2026-12-12 Worker CONTENT_ORIGIN switched to https (observed)
- Cloudflare dashboard: CONTENT_ORIGIN changed to https://battlingbrands.com and deployed (David approved Dec 12). Matches wrangler.toml.
- https://api.battlingbrands.com/api/health returned {"ok":true,"engineVersion":"1.1.0"} after the deploy. A run submission (which fetches scenario content) was not re-tested.

## 2026-12-12 Live end-to-end smoke test after HTTPS switch (observed)
- From https://battlingbrands.com: created a throwaway player, submitted fizz-frontier v3 (seed smoke-https-1212, torque, competitor, quick). Server returned 201, score 641, matching the local engine (641).
- Forged choice list rejected with 400. Player deleted (200). Rankings for that cohort back to 0 players.
