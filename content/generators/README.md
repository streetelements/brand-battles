# Scenario generators

Historic scenarios are authored as Python generators that write validated JSON into `content/scenarios/` and `content/campaigns/`.
`camplib.py` holds the shared builders and balance rules (marketing costs x0.75, price-only moves cost trust, capex adds running costs).

Regenerating overwrites calibrated objectives and Executive settings, so after any run:
1. `npx tsx scripts/validate-scenario.ts <file>` for each scenario
2. `SLUG=<slug> npx tsx scripts/calibrate-objectives.ts 600 --write`
3. `python3 content/generators/tune.py '{"<slug>": <fixedCostBp>}'` with the values recorded in DECISIONS.md
4. `SLUG=<slug> npx tsx scripts/exec-check.ts executive 60` and `CAMPAIGN=<id> npx tsx scripts/campaign-chain.ts 40`

