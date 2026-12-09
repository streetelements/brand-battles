# Content sources

## Published scenarios
| Scenario | Version | Mode | Factual claims | Sources | Status |
|---|---|---|---|---|---|
| Fizz Frontier (`content/scenarios/fizz-frontier.json`) | 3 (quick unchanged; 10-round campaign added) | Imagined, fully fictional | None | None required | Published (local) |
| BB002 Nike vs. Adidas, 1984 to 1998 (`nike-vs-adidas.json`) | 1 | Historic | 10 | 27 | Playable as research beta. Sources cited, editorial review and rights review pending. |
| Spin Cycle (`spin-cycle.json`), laundromats | 1 | Imagined, fully fictional | None | None required | Published (local) |
| Heat Check (`heat-check.json`), craft hot sauce | 1 | Imagined, fully fictional | None | None required | Published (local) |
| BB001 Coca-Cola vs. Pepsi, 1975 to 1985 (`coca-cola-vs-pepsi.json`) | 1 | Historic | 6 | 19 | Playable as research beta. Sources cited, editorial review and rights review pending. |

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


## BB001 fact-check log (Claude, 2026-12-08)
Every number, date and quoted figure was re-opened at its source.
| Claim | Result |
|---|---|
| Shares 24.2/17.4 (1975), 23.9/17.9 (1979), 21.7/18.8 (1984); growth 13% to 2% (1976-78); Classic outsold 2:1; 1985 sales +10%, profit +9% | Confirmed (Hartley ch. 3) |
| New Coke April 23, 1985; Classic back July 11, 79 days; 99-year formula | Confirmed (History.com) |
| Michael Jackson deal Nov 1983, $5M, record | Confirmed (IBTimes) |
| Challenge replaced by "Choice of a New Generation" in 1983 | Confirmed (EBSCO) |
| Pepsi ~4% of Dallas before the Challenge | Confirmed (GlobalSpec excerpt via search; page itself did not load) |
| Coke's own blind tests favored Pepsi | Confirmed (ProQuest); added History.com as second source |
| Diet Coke July 8, 1982; $95M | Confirmed (Coca-Cola, WARC). Fixed wording: the company page implies but never states "first brand to carry the name"; now says it broke the rule against using the name on another brand. "Quickly became leading" replaced with the sourced "No. 1 diet soft drink by end of 1983". |
| Burger King to Pepsi in 1983 | Added Tasting Table as a second source (BK with Pepsi 1983 to 1990); confidence raised to medium; still flagged as lacking a primary record |
| The Drum (1975 launch) | Page content did not load on re-check; claim also supported by WARC and Wikipedia's citation of the same article |
Human editorial sign-off is still required before the registry can mark BB001 verified.

## BB002 Nike vs. Adidas: sources (accessed 2026-12-08)
Business Wars was used for discovery only. Starting market shares are game calibration because no reliable 1984 share data was found. Documented conflicts (Run-DMC deal $1M vs $1.6M; Brazil deal $200M vs $160M; Adidas 1992 loss $82M to ~$170M; Nike share 43% vs 47%; the agent-sourced Air Jordan figures) are shown to players in the history view.

| ID | Source | Publisher | Confidence |
|---|---|---|---|
| espn-jordan | [How Nike landed Michael Jordan](https://www.espn.com/blog/playbook/dollars/post/_/id/2918/how-nike-landed-michael-jordan) | ESPN | high |
| warc-jordan | [Nike, Inc.: Air Jordan campaign](https://www.warc.com/en/article/nike%2C-inc.%3A-air-jordan-campaign-4766032129cd4f4cacbf86a44c925f5d) | WARC / Encyclopedia of Major Marketing Campaigns | high |
| bi-jordan | [Michael Jordan was close to signing with Adidas](https://www.businessinsider.nl/michael-jordan-nike-billions-wanted-adidas-deal-2020-5/) | Business Insider | medium |
| cbs-lastdance | [The Last Dance: Story behind Michael Jordan nearly choosing Adidas](https://www.cbssports.com/nba/news/the-last-dance-story-behind-michael-jordan-nearly-choosing-adidas-over-nike-explained-in-doc/) | CBS Sports | medium |
| encyc-nike | [Nike, Inc.](https://www.encyclopedia.com/reference/trade-magazines/nike-inc) | Encyclopedia.com | medium |
| wiki-reebok | [Reebok](https://en.wikipedia.org/wiki/Reebok) | Wikipedia | medium |
| guinness-rundmc | [First non-sporting sneaker endorsement](https://guinnessworldrecords.com/world-records/776615-first-non-sporting-sneaker-endorsement) | Guinness World Records | high |
| fortune-rundmc | [From Jay-Z the billionaire to Run-D.M.C.'s $1 million Adidas deal](https://fortune.com/2023/08/09/hip-hop-50th-anniversary-business-jay-z-billionaire-adidas-mcdonalds/) | Fortune / Associated Press | high |
| wiki-myadidas | [My Adidas](https://en.wikipedia.org/wiki/My_Adidas) | Wikipedia | medium |
| aaaa-jdi | [Connecting aspiration to action: Nike challenges the world to Just Do It](https://www.aaaa.org/timeline-event/connecting-aspiration-action-nike-challenges-world-just/) | American Association of Advertising Agencies | high |
| bsi-jdi | [The Brand Brief Behind Nike's Just Do It Campaign](https://brandingstrategyinsider.com/behind-nikes-campaign/) | Branding Strategy Insider | medium |
| jdi-share | [Brand | Nike: The Rise and Rise of Sportswear Giant](https://thebrandhopper.com/2020/09/24/brand-nike-the-rise-and-rise-of-sportswear-giant/) | The Brand Hopper | medium |
| adidassler-timeline | [Adi Dassler: Life and work timeline](https://www.adidassler.org/en/life-and-work/timeline) | Adi & Käthe Dassler Memorial Foundation | high |
| strategy-business | [How Adidas rediscovered its past](https://www.strategy-business.com/article/00352) | strategy+business | high |
| wiki-adidas | [Adidas](https://en.wikipedia.org/wiki/Adidas) | Wikipedia | medium |
| spokesman-1998 | [Adidas bounces back; sneaker maker challenges Nike](https://www.spokesman.com/stories/1998/mar/22/adidas-bounces-back-sneaker-maker-challenges) | The Spokesman-Review / Associated Press | high |
| proquest-rld | [Robert Louis-Dreyfus profile](https://www.proquest.com/docview/220789043) | ProQuest (magazine profile) | medium |
| nzherald-pitch | [How a Frenchman's charisma got Adidas back up and running (extract from Pitch Invasion)](https://nzherald.co.nz/business/ipitch-invasioni-how-a-frenchmans-charisma-got-adidas-back-up-and-running/TG4S3C5SNUMZU66VZPE43SB75U) | NZ Herald / Barbara Smit, Pitch Invasion | medium |
| national-rld | [Dealmaker who saved Adidas from ruination](https://www.thenationalnews.com/uae/dealmaker-who-saved-adidas-from-ruination-1.549544) | The National | medium |
| ebsco-adidas | [Adidas (company)](https://www.ebsco.com/research-starters/sports-and-leisure/adidas-company) | EBSCO Research Starters | high |
| ap-brazil-1996 | [Nike signs Brazilian teams for $200 million](https://www.spokesman.com/stories/1996/dec/07/nike-signs-brazilian-teams-for-200-million) | The Spokesman-Review / Associated Press | high |
| nike-brazil | [I want Brazil: the four years that launched Nike Football](https://about.nike.com/en/magazine/i-want-brazil-the-four-years-that-launched-nike-football) | Nike, Inc. | high |
| ibt-brazil | [US probes Nike's 1996 sponsorship of Brazilian football team](https://www.ibtimes.co.uk/us-probes-nikes-1996-sponsorship-brazilian-football-team-possible-corruption-1505946) | International Business Times UK | medium |
| wiki-wc98 | [1998 FIFA World Cup](https://en.wikipedia.org/wiki/1998_FIFA_World_Cup) | Wikipedia | high |
| designweek-98 | [Get your kit on](https://designweek.co.uk/issues/23-april-1998/get-your-kit-on) | Design Week | medium |
| adage-1998 | [Athletic-shoe marketers look for new formulas (1997 U.S. share table)](https://www.its.caltech.edu/~xiuqin/strategy/MarketShare.htm) | Advertising Age, Sept. 28, 1998 (reprint) | medium |
| business-wars | [Business Wars (podcast)](https://podcasts.apple.com/us/podcast/business-wars/id1335814741) | Wondery | low |


## BB001 campaign scenarios S01 to S05 (2026-12-09)
Five independently playable scenarios: S01 The Pepsi Challenge (1975-1979), S02 The Diet Cola Battle (1980-1983), S03 The Celebrity Advantage (1983-1984), S04 The New Coke Decision (1985), S05 Global Domination (1989-1993). Each separates documented facts (round records, timeline, outcome, cited), estimated historical conditions (starting shares calibrated to documented figures where they exist, labeled calibration otherwise), normalized gameplay values and player-generated alternative history. Documented conflicts shown to players: Diet Coke unveiling vs. U.S. introduction dates; Pepsi's India entry (1986, 1989 or 1991); the value of Coca-Cola's Parle purchase; the Burger King switch resting on secondary sources; the "deliberate stunt" theory of New Coke, which Coca-Cola denies.

| ID | Source | Publisher | Confidence |
|---|---|---|---|
| drum-1975 | [1975: Cola wars heat up with launch of Pepsi Challenge](https://www.thedrum.com/news/2016/06/14/marketing-moment-75-cola-wars-heat-1975-launch-pepsi-challenge) | The Drum | high |
| global-brands-dallas | [The Pepsi Challenge (Corporate Cultures and Global Brands)](https://www.globalspec.com/reference/48635/203279/the-pepsi-challenge) | GlobalSpec reference excerpt | medium |
| proquest-reformulate | [The attempt to reformulate Coca-Cola](https://www.proquest.com/openview/4c9167b55ca610abd43435db371a1b70/1) | ProQuest (journal article) | medium |
| history-flop | [Why Coca-Cola's 'New Coke' Flopped](https://www.history.com/articles/why-coca-cola-new-coke-flopped) | History.com (Christopher Klein) | high |
| mentalfloss-mq | [11 Classic Blind Taste Test Commercials](https://www.mentalfloss.com/article/649033/classic-blind-taste-test-commercials) | Mental Floss | medium |
| warc-challenge-campaign | [Pepsi-Cola Company: Pepsi Challenge campaign](https://www.warc.com/en/article/pepsi-cola-company%3A-pepsi-challenge-campaign-e95ced0df47b4ff2b981d94a4ff990ce) | WARC / Encyclopedia of Major Marketing Campaigns | high |
| hartley-ch3 | [Cola Wars: Coca-Cola vs. PepsiCo (Marketing Mistakes and Successes, ch. 3)](https://catalogimages.wiley.com/images/db/pdf/0471743216.ch3.pdf) | John Wiley & Sons (Hartley textbook) | high |
| business-wars | [Business Wars (podcast)](https://podcasts.apple.com/us/podcast/business-wars/id1335814741) | Wondery | low |
| ebsco-hfcs | [High fructose corn syrup (HFCS)](https://www.ebsco.com/research-starters/nutrition-and-dietetics/high-fructose-corn-syrup-hfcs) | EBSCO Research Starters | high |
| wiki-diet-coke | [Diet Coke](https://en.wikipedia.org/wiki/Diet_Coke) | Wikipedia | medium |
| coke-diet-1982 | [The Extraordinary Story of How Diet Coke Came to Be](https://www.coca-colacompany.com/about-us/history/diet-coke-global-premiere-1982) | The Coca-Cola Company | high |
| warc-diet | [Coca-Cola Company: Just For The Taste Of It, Diet Coke campaign (1982)](https://www.warc.com/en/article/coca-cola-company:-just-for-the-taste-of-it,-diet-coke-campaign-(1982)-5d41299e4cf341e88de9acc65a368c6b) | WARC | medium |
| csm-1982-pepsifree | [US develops a taste for caffeine-free colas](https://csmonitor.com/1982/0727/072741.html) | Christian Science Monitor | high |
| csm-1983-caffeinefree | [Coca-Cola follows rivals into caffeine-free market](https://csmonitor.com/1983/0429/042912.html) | Christian Science Monitor | high |
| ebsco-newcoke | [Coca-Cola Introduces a New Formula (Research Starter)](https://www.ebsco.com/research-starters/history/coca-cola-introduces-new-formula) | EBSCO | high |
| ibt-mj | [Michael Jackson, Pepsi made marketing history](https://ibtimes.com/michael-jackson-pepsi-made-marketing-history-289730) | International Business Times | medium |
| adweek-mj | [Michael Jackson, Pepsi Made Marketing History](https://www.adweek.com/brand-marketing/michael-jackson-pepsi-made-marketing-history-99789/) | Adweek | medium |
| aol-classic | [Coke Classic: The Story of How America Saved Its Favorite Drink](https://www.aol.com/coke-classic-story-america-saved-170000315.html) | AOL | medium |
| tasting-bk | [American Fast Food Chains That Serve Coca-Cola Over Pepsi](https://www.tastingtable.com/2229348/american-fast-food-chains-serve-coke-not-pepsi-2026/) | Tasting Table | medium |
| time-1985 | [Fiddling with the Real Thing](https://content.time.com/time/subscriber/article/0,33009,967559-2,00.html) | TIME | high |
| history-newcoke | [New Coke debuts, one of the biggest product flops in history](https://www.history.com/this-day-in-history/april-23/new-coke-debuts-one-of-the-biggest-product-flops-in-history) | HISTORY (A&E Networks) | high |
| coke-newcoke | [New Coke: The Most Memorable Marketing Blunder Ever?](https://www.coca-colacompany.com/about-us/history/new-coke-the-most-memorable-marketing-blunder-ever.html) | The Coca-Cola Company | high |
| history-pepsi-navy | [How Pepsi briefly acquired a navy](https://www.history.com/articles/pepsi-navy-soviet-submarines) | History.com (Christopher Klein) | high |
| atlas-pepsi-1990 | [The Soviet Union's Pepsi deal](https://atlasobscura.com/articles/soviet-union-pepsi-ships) | Atlas Obscura | medium |
| fortune-berlin | [Coca-Cola's Berlin Wall blitz](https://fortune.com/2009/11/09/coca-colas-berlin-wall-blitz-lessons-in-leadership-20-years-later/) | Fortune | high |
| bangkokpost-india | [Fizz gets bigger for Indian soft drink makers](https://www.bangkokpost.com/business/general/375646/fizz-gets-bigger-for-indian-soft-drink-makers) | Bangkok Post | medium |
| wiki-thums-up | [Thums Up](https://en.wikipedia.org/wiki/Thums_Up) | Wikipedia | medium |
| theprint-thums | [Thums Up: the Indian cola Coca-Cola tried to kill](https://theprint.in/feature/brandma/thums-up-legendary-indian-cola-that-beverage-giant-coca-cola-tried-to-kill/1012208) | ThePrint | medium |
| slideshare-india | [Coke and Pepsi learn to compete in India](https://www.slideshare.net/slideshow/coke-and-pepsi-learn-to-compete-in-india/15470309) | Case study slides (SlideShare) | low |

New sources added 2026-12-09 have not yet had the source-by-source re-check that BB001's 1975-1985 material had. Human editorial sign-off is still required for all of BB001.

## Logos (2026-12-09)
137 logo sets supplied by David, from Wikimedia Commons via Wikidata, stored in `apps/web/public/logos/<key>/` with `content/logos.json` recording source and licence (124 public domain, 4 trademark of owner, 3 fair use, 3 CC0 icon data, 2 CC BY-SA 4.0, 1 GPLv3). Six folders were excluded as wrong or empty matches: "Leeuwarden" (searched Lee), "Postcode data" (Post), "Universal Music Group" (Universal parks), "Disney+" (Disney), and placeholder-only Budweiser and Post. Campaigns BB045, BB048, BB067, BB076 and BB077 have no usable logo. All logos are current marks and are labeled as such; a credits page lists source and licence for each.
