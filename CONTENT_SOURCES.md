# Content sources

## Published scenarios
| Scenario | Version | Mode | Factual claims | Sources | Status |
|---|---|---|---|---|---|
| Fizz Frontier (`content/scenarios/fizz-frontier.json`) | 2 | Imagined, fully fictional | None | None required | Published (local) |

Fizz Frontier companies, events, headlines and numbers are invented and labeled fictional in the UI. Any resemblance to real brands is unintended.

## Historical candidates (spec section 5): not researched
| Candidate | Status | Needed before publishing |
|---|---|---|
| Coca-Cola vs Pepsi, 1975 taste-test era | Not started | Primary sources (annual reports, contemporaneous releases), per-claim citations with URL/title/publisher/dates/locator/excerpt/confidence, editorial review, playtest, trademark/rights review |
| Apple vs Microsoft, defined PC era | Not started | Same |
| Nike vs Adidas, specific sourced period | Not started | Same |

The schema already enforces that non-fictional scenarios carry factual claims, and that every claim references a known source.

## Third-party assets
| Asset | License | Source |
|---|---|---|
| Barlow | SIL Open Font License 1.1 | @fontsource/barlow 5.1.0 (npm), self-hosted |
| Barlow Condensed | SIL Open Font License 1.1 | @fontsource/barlow-condensed 5.1.0 (npm), self-hosted in build |
| Manrope | SIL Open Font License 1.1 | @fontsource/manrope 5.1.0 (npm), self-hosted in build |
| Cans, arena backdrop, crown, laurels, 12 avatars, 5 advisors, icons | Original SVG made for this project; fictional people and brands | `apps/web/src/components/Art.tsx` |
| Visual references 01-08 | Owner-supplied mockups, reference only, not shipped | `docs/visuals/` |
