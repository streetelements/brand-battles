# CLAUDE.md: Battling Brands

Persistent instructions for every AI development session on this repository. Read this first, then `BUILD_STATUS.md`, then the latest entries in `DECISIONS.md`.

## What this is
Battling Brands (renamed from Brand Battles on Dec 10, 2026; domain battlingbrands.com) is a standalone, cinematic business strategy game ("Powered by Better Brand Bureau"). Product owner: David E. Bracken. The authoritative requirements are in `docs/MASTER_BUILD_SPEC.md` (v1.0, Dec 7, 2026), the kickoff in `docs/START_HERE.md`, and the approved visual references in `docs/visuals/01-08` (reference only: never paste them into the UI, never treat their numbers, logos or activity as real). Where this file and the spec disagree, the spec wins unless `DECISIONS.md` records an owner-approved change.

This is a new project. Never modify, overwrite or delete earlier Brand Battles prototypes or any other repository.

## Non-negotiables
- Core gameplay is free and unlimited: no energy gates, no paid advantages, no gambling, no required AI subscription.
- Zero LLM or external AI calls in free gameplay. No per-turn AI, no live market feeds, no constant polling.
- No fabricated data: no fake players, activity, testimonials, metrics or historical facts. Empty states are honest.
- Historical content follows spec section 5. Owner-approved exception (Dec 8): BB001 is playable as a labeled research beta with cited sources; the registry may not mark any campaign `published` until content is `verified` and rights `cleared` (enforced by test). Records unlock only after the player decides (no hindsight).
- Never redraw real logos. Real-company logo files are shown only if David supplies them (`apps/web/public/logos/`); otherwise names are typeset. Always show the no-affiliation note on historic battles. Trademark risk is accepted by David for the build and tracked as rightsReview in the registry.
- Ask David before: purchases, paid services, public deployment, domain/DNS changes, destructive operations. Local preview and tests are fine without asking.
- Never claim a test passed, a feature works or a deployment exists without evidence recorded in `TEST_REPORT.md` or `BUILD_STATUS.md`.
- No secrets in the repo, logs or shared docs. `.env.example` holds placeholder names only.

## Architecture (see README for commands)
- `packages/schema`: Zod scenario schema. Effects are an allowlisted typed vocabulary (add, multiply, setFlag, schedule, conditional, borrow). Never execute user code or formulas.
- `packages/engine`: pure deterministic TypeScript engine. No network, Date, Math.random, Math.pow or other transcendental math in the simulation path. Money is integer cents (BigInt for products), shares in basis points, indices 0 to 10000. Seeded PRNG (xmur3 + sfc32) with namespaces `options`, `rival`, `event`, `risk`, so UI ordering cannot change outcomes.
- `packages/content`: bundles and validates scenarios (`content/scenarios/`), the 78-campaign registry and 6 collections (`content/registry/`), campaign details with scenario graphs (`content/campaigns/BBxxx.json`) and the logo manifest (`content/logos.json`). Scenario IDs (BBxxx-Snn) never change once assigned. New scenarios: validate, calibrate objectives with `SLUG=<slug> npx tsx scripts/calibrate-objectives.ts 600 --write`, then balance. Phase 1 generators live in `content/generators/` (`p1lib.py`, `bbXXX.py`); after adding scenario files run `python3 scripts/gen-content-index.py`, and check full campaigns with `CAMPAIGN=BBxxx npx tsx scripts/campaign-chain.ts 40`. Check a new scenario with `npx tsx scripts/validate-scenario.ts <file>`; balance with `SLUG=<slug> npx tsx scripts/balance-report.ts N` and `SLUG=<slug> npx tsx scripts/exec-check.ts executive N`.
- `apps/web`: React 18 + Vite + React Router. Pages import content only through `apps/web/src/lib/content.ts`: lists use the small catalog (`content/catalog.json`, from `@bb/content/meta`), and full scenarios load on demand (one chunk per campaign) inside `ContentGate`. Never import `@bb/content` (the full bundle) from web code. `scripts/gen-content-index.py` regenerates the catalog. Guest saves in localStorage store only setup + choices; state is always rebuilt by replay and verified against the stored hash. Campaign stages link to the previous stage and are rebuilt by replaying the whole chain (`extractCarry` then `createSession(..., carry)`); never store a carried state directly.
- `apps/worker`: Hono app (Cloudflare Workers compatible, NOT deployed). Scenario catalog and authoritative replay verification. No D1/auth yet.

## Campaign rules
- Campaigns, scenarios and collections are separate entities. A campaign run never resets to historical conditions: each scenario starts from the carried state plus that scenario's `campaignEntry` rules. Historical external events stay fixed (quietWeight 0); company decisions and outcomes stay dynamic. Never force the historical winner.
- Campaign entry rules (`campaignEntry`) must never take cash: a stage could open with no affordable move. Use ongoing costs (fixedCostCents) or non-cash stats instead (enforced by test). Large `cashCents` extras on later-stage purchases also break careful play; prefer distribution or fixed-cost effects.
- Three-way battles: list a third company as `C` in the generator; every company the player doesn't control acts each round (`extraRivalIds`, RNG namespace `rival:<id>`). Per-round options are capped at 16.
- Label four kinds of content distinctly: documented facts (cited), estimated historical conditions (calibration), normalized gameplay values, player-generated alternative history.
- Books: every campaign ships `content/media/BBxxx.json` with books looked up on Bookshop.org (title, authors, publisher, year, ISBN and availability from the product page, never from memory) or a `booksNote` saying why there are none (test-enforced). Buy links (affiliate 133044) only where `bookshopVerifiedOn` is set. The Strategy Shelf (`content/shelf.json`) shows after every battle.
- Ads: only via `AdSlot` at transitions, never inside a decision; inert until an approved network is configured; classroom and premium are ad-free.

## Engine rules that must not drift
- Resolution order: eligibility/affordability, one-time costs, due scheduled effects, player effects, rival action, event, option risk, market allocation, financials, persistence (awareness fade, loyalty drift), status checks, immutable result + state hash.
- Market share = units sold / total units sold (largest-remainder to exactly 10000 bp). N/A when nothing sold.
- Ledger must reconcile exactly: cashEnd = cashStart - opex - capex + other + borrowing + revenue - COGS - overhead - interest - debtRepayment.
- Scores compare only within identical scenario version, side, difficulty and format.
- Difficulty works only through explicit profile parameters (startingCashBp, fixedCostBp, sideFixedCostBp (per player company), loan, sideCampaignLoanCents (Executive/Legend bridge loan per company in campaign stages after the first, recorded in `content/generators/balance/campaign-loans.json`; re-apply with `python3 scripts/apply-campaign-loans.py` after regenerating a campaign, tune with `scripts/campaign-pressure.ts`), rivalAggressionBp, rivalCounterBp, rivalPassBp, eventSeverityBp, estimates). Four levels: Explorer, Competitor, Executive, Legend. Legend is derived from each scenario's Executive profile at parse time (`legendProfile`) unless a scenario defines its own. Executive is a leveraged start; re-run `SLUG=<slug> npx tsx scripts/exec-check.ts executive 120` after any balance change and keep: big spender mostly insolvent, careful (informed) play <5%. Current numbers per scenario are in `DECISIONS.md`.
- Changing engine math or fixture content changes golden snapshots. Update snapshots only deliberately, bump `ENGINE_VERSION` or scenario `version` when results change for existing saves, and log it in `DECISIONS.md`.

## Brand assets
The official Better Brand Bureau master is `assets/brand/BBB_Primary_FullColor_RGB.svg`: never edit it. UI uses `apps/web/src/assets/bbb-mark.svg` (mark-only crop, same geometry) via `PoweredBy` in `components/Layout.tsx`.

## Design system
Tokens live in `apps/web/src/styles.css`: obsidian #090510, deep purple #200A35, electric violet #7928CA, hot magenta #EC00C9, platinum white #F5F2FA, plus #C7C6CE for secondary text. Owner-approved working colors, not audited BBB values. Wordmark: Barlow 900 italic; display: Barlow Condensed 800 italic; body: Manrope (all OFL, self-hosted via @fontsource). Visual language from 01-08: glow-edged glass panels, CSS/SVG arena backdrops (`ArenaBackdrop`), crown + laurel `HeroTitle` with white/magenta two-tone headlines, magenta gamepad CTAs. All art is original SVG in `components/Art.tsx`. Interface chrome is never blue/yellow; company art may use its own colors. Green/red always paired with ▲/▼ glyphs. Magenta primary buttons, outlined violet secondary. Respect reduced motion. Target WCAG 2.2 AA (axe runs in e2e). Breakpoints verified at 360, 768, 1440.

## Preview
`VITE_PREVIEW=1` builds `apps/web/dist-preview` with in-memory routing and relative paths for the private claude.ai artifact preview (https://claude.ai/artifact/94N5jGWGnzBBCkQffj5M3V). Republish it after meaningful UI changes. Public deployment approved by David on Dec 9: GitHub Pages via `.github/workflows/pages.yml` (free), served at https://battlingbrands.com (custom domain approved by David on Dec 10; GoDaddy DNS; `VITE_BASE=/`), deployed on every push to main once Pages is enabled in the repo settings. Any other host, a custom domain or paid service still needs David's approval. Note: the GitHub repository is public.

## Workflow for every session
1. Read `BUILD_STATUS.md` and recent `DECISIONS.md` entries.
2. Work on a feature branch off main and push it to https://github.com/streetelements/brand-battles (public as of Dec 9; never commit secrets). Keep commits small and descriptive. Never force-push main.
3. Run `pnpm test` and `pnpm test:e2e` (needs `pnpm --filter @bb/web build` first) before claiming anything works.
4. Update `BUILD_STATUS.md`, `DECISIONS.md`, `TEST_REPORT.md` (observed results only) and, when relevant, `CONTENT_SOURCES.md` and `COST_MODEL.md`.
5. Record assumptions and blockers. Stop at a gate when credentials, legal clearance or research are missing; continue unrelated tasks.
6. Shared project memory lives in dAvId OS (Google Drive). After meaningful work, save a dated session update there and read it back.

**Design lock:** visual files listed in `design-review.config.json` do not deploy after a change until D3-S1GN (`.claude/agents/d3-s1gn.md`) returns APPROVED and her words are recorded with `node scripts/design-review.mjs --approve "her words"`. Commit `design-review.json` with the change. `--david` is only for when David himself says yes in chat.
