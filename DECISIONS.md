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
