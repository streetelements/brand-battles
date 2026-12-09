# Decisions log

Format: date, decision, reason, who. "Owner" means David approved it; "Claude (proposal)" means an implementation choice awaiting review.

## 2026-12-07
- **New standalone repository `brand-battles`.** Spec section 0. Earlier prototypes untouched. Owner.
- **Visual direction source.** The supplied zip contained the BetterBrandBureau.com corporate-site package (4 BBB boards) instead of the Brand Battles visuals. Used the spec's tokens plus BBB boards for palette and typography cues only. A design pass against `visuals/01-08` is pending. Claude (proposal).
- **Fonts: Barlow Condensed 700 / 800 italic (display) and Manrope (body)**, OFL, self-hosted via @fontsource packages. Matches "bold condensed italic display face" and BBB board guidance. Claude (proposal).
- **Platinum #C7C6CE and muted text #A89FB8 added** to the spec palette for secondary text, checked by axe at AA. Gains/losses #4BE38A / #FF6B7E always paired with ▲/▼. Claude (proposal).
- **Stack as proposed in spec section 9:** React + TypeScript + Vite, Hono worker, pnpm workspace, Vitest, Playwright. No Three.js yet (not needed for A1). Claude.
- **First fixture named "Fizz Frontier"** with fictional brands Lumen Fizz and Torque Pop plus a non-playable "Store brands and others" segment. Not labeled Cola Wars. Parameters follow spec section 4 (100,000 units, $250k cash, $2.00 price, $0.90 unit cost, $25k overhead, 65k capacity). Claude.
- **Attraction exponent added (scenario-configurable integer, Fizz Frontier uses 2).** With the linear v1 formula, a $25k campaign could never pay back in 3 rounds and passive play dominated. Squaring attraction (repeated multiply, deterministic) doubles competitive sensitivity while keeping the spec's weights. Claude (proposal, needs owner review).
- **Cash objective measured relative to starting cash** (`cashRetainedBp`) so difficulty-scaled budgets are scored fairly. Claude.
- **Persistence rules:** awareness fades 4% per round; loyalty drifts 8% toward trust. Gives marketing a reason to be sustained. Disclosed in scenario assumptions. Claude.
- **Insolvency rule:** player cash below zero after a round ends the session with an educational debrief; score capped at 250. Claude.
- **Guest saves store only setup + choices.** State is rebuilt by replay and checked against the stored hash; a corrupted or edited save is refused rather than loaded. Two-tab safety via revision check; retries via submission id. Claude.
- **Estimates by difficulty:** Explorer numeric (labeled: assumes no rival move or event), Competitor directional arrows vs the middle of the pack, Executive none. Claude.
- **State hash is FNV-1a 64-bit (non-cryptographic).** Used only for determinism checks; ranked trust will come from server replay, never a client hash. Claude.
- **Production CSP injected at build time** (dev server needs the React refresh inline preamble). `style-src 'unsafe-inline'` remains because React style attributes are used. Claude.

## 2026-12-08
- **Design aligned to approved visuals 01-08.** Glow-edged glass panels, CSS/SVG stadium backdrops (no mockup images copied), crown + laurel title lockups, two-tone white/magenta display headlines as in the mockups, magenta gamepad CTAs. Barlow 900 italic added for the wordmark. Claude (proposal, needs owner approval).
- **Nav shows only built features:** Home, Battles, Daily, HQ, How to play, Play free, profile. Rankings, Creator and Classroom from the mockups stay out until they work (spec G20, feature-flag incomplete routes). Claude.
- **No real logos or fake activity from the mockups.** Coca-Cola/Pepsi/Apple etc. appear only as named research candidates in text. The mockup "activity ticker" became "Your activity" from real local saves. Claude.
- **Avatars and advisors are illustrated fictional SVG presets** (12 avatars, deliberately diverse; 5 advisors). Not owner portraits or real people. Claude.
- **Battle selection merged with setup** on one screen per visual 04; `/battles/:slug/setup` preselects. Claude.
- **Profile became the 4-step wizard** from visual 03; play style sets a default difficulty (Casual and Student: Explorer, Business pro: Executive), editable. Claude.
- **Daily challenge pulled forward (local only).** Seed `daily-<UTC date>-<difficulty>`; first finished run per date and difficulty is official, later runs practice and never replace it. No public rankings until server verification exists. Claude.
- **Fizz Frontier v2.** Adds presentation-only `briefing` copy and the `daily` format. Golden snapshot ledger values unchanged; only state hashes changed because the version is part of state. v1 saves (test data only) no longer load. Claude.
- **Private artifact preview** instead of any public deployment, so David can click through without a domain, account or cost. Claude.

## 2026-12-08 (evening)
- **Official Better Brand Bureau mark adopted** (owner-supplied `BBB_Primary_FullColor_RGB.svg`, stored unedited in `assets/brand/`). UI uses a derived mark-only crop with identical geometry and colors, beside the typeset name "Better Brand Bureau" in platinum, in the nav, home hero and footer. The master's #6c3eea wordmark is not used on the dark interface because its contrast against #090510 is too low at small sizes. Owner instruction; treatment is Claude's proposal.
- **Executive difficulty rebuilt around liquidity.** Tuning cash and overhead alone could not create failure: affordability checks and positive round cash flow made insolvency nearly impossible. New explicit profile parameters `fixedCostBp` and `loan`. Executive: $90k own cash (36%), +$50k loan due end of round 3, overhead x1.2, rival aggression x1.7, shock severity x1.6, no estimates. Measured over 120 to 150 seeds: big-spender play goes insolvent 98 to 100%, random play 5 to 9%, thinking-ahead play 0 to 4% while scoring about 70 to 100 points higher. Cash resilience is scored against own money only. Owner asked to fix Executive; calibration is Claude's proposal.
- **Fizz Frontier v3** (Executive profile and assumptions note). Explorer and Competitor results unchanged; golden snapshot ledger values identical, only state hashes moved.
- **GitHub:** the session's GitHub access can push to existing `streetelements` repos but cannot create repositories. Waiting on David to create `streetelements/brand-battles`.
