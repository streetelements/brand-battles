# Scenario generators

Historic scenarios are authored as Python generators that write validated JSON into `content/scenarios/` and `content/campaigns/`.
`camplib.py` holds the shared builders and balance rules (marketing costs x0.75, price-only moves cost trust, capex adds running costs).

Regenerating overwrites calibrated objectives and Executive settings, so after any run:
1. `npx tsx scripts/validate-scenario.ts <file>` for each scenario
2. `SLUG=<slug> npx tsx scripts/calibrate-objectives.ts 600 --write`
3. `python3 content/generators/tune.py '{"<slug>": <fixedCostBp>}'` with the values recorded in DECISIONS.md
4. `SLUG=<slug> npx tsx scripts/exec-check.ts executive 60` and `CAMPAIGN=<id> npx tsx scripts/campaign-chain.ts 40`


## Phase 1 builder (BB004 to BB010)
`p1lib.py` turns a campaign written as story, sourced records and archetype choices (`P('launch', title, text, tradeoff, flag=..., later=..., risk=...)`) into five scenarios and a campaign detail. Overhead scales with company size (6% of starting cash per round) so leaders and challengers face comparable pressure.

Executive tuning is automated:
- `python3 autotune.py BB004` starts S01 at 1.5x and later scenarios at 1.65x overhead, then lowers any scenario where careful (informed) play goes insolvent more than 3.4% of the time.
- `python3 uptune.py BB004` then raises overhead where reckless spending survives, as long as careful play stays safe (S01 capped at 1.75x because first-stage overhead carries through a full campaign).
Both write `/tmp/tune-<id>.json` with the final settings and the exec-check report.

After adding scenario files, run `python3 scripts/gen-content-index.py` to register them.
