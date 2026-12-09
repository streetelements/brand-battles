# Content sources

## Published scenarios
| Scenario | Version | Mode | Factual claims | Sources | Status |
|---|---|---|---|---|---|
| Fizz Frontier (`content/scenarios/fizz-frontier.json`) | 3 | Imagined, fully fictional | None | None required | Published (local) |
| Spin Cycle (`spin-cycle.json`), laundromats | 1 | Imagined, fully fictional | None | None required | Published (local) |
| Heat Check (`heat-check.json`), craft hot sauce | 1 | Imagined, fully fictional | None | None required | Published (local) |
| BB001 Coca-Cola vs. Pepsi, 1975 to 1985 (`coca-cola-vs-pepsi.json`) | 1 | Historic | 4 | 17 | Playable as research beta. Sources cited, editorial review and rights review pending. |

Fizz Frontier companies, events, headlines and numbers are invented and labeled fictional in the UI. Any resemblance to real brands is unintended.

## Historical candidates (spec section 5): not researched
| Candidate | Status | Needed before publishing |
|---|---|---|
| Coca-Cola vs Pepsi, 1975 taste-test era | Built as BB001 research beta (see below) | Primary sources (annual reports, contemporaneous releases), per-claim citations with URL/title/publisher/dates/locator/excerpt/confidence, editorial review, playtest, trademark/rights review |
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


## BB001 Coca-Cola vs. Pepsi: sources (accessed 2026-12-08)
Business Wars was used for discovery only; no podcast content is used or paraphrased. Every round's "what actually happened" text and every timeline entry cites the IDs below. Player results are always simulated and labeled so. No statement is attributed to a real person beyond what the cited source reports.

| ID | Source | Publisher | Published | Confidence | Accessed |
|---|---|---|---|---|---|
| drum-1975 | [1975: Cola wars heat up with launch of Pepsi Challenge](https://www.thedrum.com/news/2016/06/14/marketing-moment-75-cola-wars-heat-1975-launch-pepsi-challenge) | The Drum | 2016-03-31 | high | 2026-12-08 |
| warc-challenge | [Pepsi-Cola Company: Pepsi Challenge campaign (Encyclopedia of Major Marketing Campaigns)](https://www.warc.com/en/article/pepsi-cola-company%3A-pepsi-challenge-campaign-e95ced0df47b4ff2b981d94a4ff990ce) | WARC | n/a | high | 2026-12-08 |
| global-brands-dallas | [The Pepsi Challenge (Corporate Cultures and Global Brands)](https://www.globalspec.com/reference/48635/203279/the-pepsi-challenge) | GlobalSpec reference excerpt | n/a | medium | 2026-12-08 |
| hartley-ch3 | [Cola Wars: Coca-Cola vs. PepsiCo (Marketing Mistakes and Successes, ch. 3)](https://catalogimages.wiley.com/images/db/pdf/0471743216.ch3.pdf) | John Wiley & Sons (Hartley textbook) | n/a | high | 2026-12-08 |
| proquest-reformulate | [The attempt to reformulate Coca-Cola](https://www.proquest.com/openview/4c9167b55ca610abd43435db371a1b70/1) | ProQuest (journal article) | n/a | medium | 2026-12-08 |
| slate-2013 | [Sweet Sorrow: Coke won the cola wars because great taste takes more than a single sip](https://www.slate.com/articles/business/rivalries/2013/08/pepsi_paradox_why_people_prefer_coke_even_though_pepsi_wins_in_taste_tests.html) | Slate | 2013-08-09 | medium | 2026-12-08 |
| coke-diet-1982 | [The Extraordinary Story of How Diet Coke Came to Be](https://www.coca-colacompany.com/about-us/history/diet-coke-global-premiere-1982) | The Coca-Cola Company | n/a | high | 2026-12-08 |
| si-diet-coke | [Diet Coke can (object record)](https://www.si.edu/object/diet-coke%3Anmah_880981) | Smithsonian National Museum of American History | n/a | high | 2026-12-08 |
| warc-diet | [Coca-Cola Company: Just For The Taste Of It, Diet Coke campaign (1982)](https://www.warc.com/en/article/coca-cola-company:-just-for-the-taste-of-it,-diet-coke-campaign-(1982)-5d41299e4cf341e88de9acc65a368c6b) | WARC | n/a | medium | 2026-12-08 |
| ebsco-newcoke | [Coca-Cola Introduces a New Formula (Research Starter)](https://www.ebsco.com/research-starters/history/coca-cola-introduces-new-formula) | EBSCO | n/a | high | 2026-12-08 |
| adweek-mj | [Michael Jackson, Pepsi Made Marketing History](https://www.adweek.com/brand-marketing/michael-jackson-pepsi-made-marketing-history-99789/) | Adweek | 2009-07-06 | medium | 2026-12-08 |
| ibt-mj | [Michael Jackson, Pepsi made marketing history](https://ibtimes.com/michael-jackson-pepsi-made-marketing-history-289730) | International Business Times | n/a | medium | 2026-12-08 |
| aol-classic | [Coke Classic: The Story of How America Saved Its Favorite Drink](https://www.aol.com/coke-classic-story-america-saved-170000315.html) | AOL | n/a | low | 2026-12-08 |
| history-newcoke | [New Coke debuts, one of the biggest product flops in history](https://www.history.com/this-day-in-history/april-23/new-coke-debuts-one-of-the-biggest-product-flops-in-history) | HISTORY (A&E Networks) | n/a | high | 2026-12-08 |
| coke-newcoke | [New Coke: The Most Memorable Marketing Blunder Ever?](https://www.coca-colacompany.com/about-us/history/new-coke-the-most-memorable-marketing-blunder-ever.html) | The Coca-Cola Company | n/a | high | 2026-12-08 |
| time-1985 | [Fiddling with the Real Thing](https://content.time.com/time/subscriber/article/0,33009,967559-2,00.html) | TIME | 1985-05-06 | high | 2026-12-08 |
| business-wars | [Business Wars (podcast)](https://podcasts.apple.com/us/podcast/business-wars/id1335814741) | Wondery | n/a | low | 2026-12-08 |

Open items before BB001 can be marked published in the registry: a human editorial pass on every claim (especially the low-confidence AOL item and the 1975 share baseline), a playtest, and a trademark review. Real logos are not drawn; the logo slot shows a file only when David supplies one.
