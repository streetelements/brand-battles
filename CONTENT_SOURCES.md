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

## BB002 campaign scenarios S01 to S05 and BB003 Netflix vs. Blockbuster S01 to S05 (2026-12-09)
Built by Claude from the sources below (Business Wars used for discovery only). Every round record cites at least one source listed in its own scenario (enforced by test). Primary sources preferred: Blockbuster and Netflix SEC filings, Netflix and Microsoft press releases, Nike's own archive pages. Contested points are shown to players as debated points. Awaiting human editorial review; registry stays `playtesting` / `sources_cited_pending_review`.

### BB002 Nike vs. Adidas
| ID | Source | Publisher | Confidence | Used in |
|---|---|---|---|---|
| espn-jordan | [How Nike landed Michael Jordan](https://www.espn.com/blog/playbook/dollars/post/_/id/2918/how-nike-landed-michael-jordan) | ESPN | high | S01 |
| warc-jordan | [Nike, Inc.: Air Jordan campaign](https://www.warc.com/en/article/nike%2C-inc.%3A-air-jordan-campaign-4766032129cd4f4cacbf86a44c925f5d) | WARC / Encyclopedia of Major Marketing Campaigns | high | S01 |
| bi-jordan | [Michael Jordan was close to signing with Adidas](https://www.businessinsider.nl/michael-jordan-nike-billions-wanted-adidas-deal-2020-5/) | Business Insider | medium | S01 |
| cbs-lastdance | [The Last Dance: Story behind Michael Jordan nearly choosing Adidas](https://www.cbssports.com/nba/news/the-last-dance-story-behind-michael-jordan-nearly-choosing-adidas-over-nike-explained-in-doc/) | CBS Sports | medium | S01 |
| nike-banned | [How the Air Jordan 1 banned colorway sparked a sneaker revolution](https://www.nike.com/a/air-jordan-banned-history) | Nike (Department of Nike Archives) | high | S01 |
| yahoo-banned | [The true story of the 'banned' Air Jordans](https://sports.yahoo.com/news/nike-celebrating-banned-air-jordans-with-new-release-174631314.html) | Yahoo Sports | medium | S01 |
| temple-aj1 | [How Michael Jordan revolutionized the sneaker industry](https://news.temple.edu/node/161131) | Temple University News | medium | S01 |
| business-wars | [Business Wars (podcast)](https://podcasts.apple.com/us/podcast/business-wars/id1335814741) | Wondery | low | S01, S02, S03, S04, S05 |
| encyc-nike | [Nike, Inc.](https://www.encyclopedia.com/reference/trade-magazines/nike-inc) | Encyclopedia.com | medium | S02 |
| wiki-reebok | [Reebok](https://en.wikipedia.org/wiki/Reebok) | Wikipedia | medium | S02 |
| wiki-myadidas | [My Adidas](https://en.wikipedia.org/wiki/My_Adidas) | Wikipedia | medium | S02 |
| guinness-rundmc | [First non-sporting sneaker endorsement](https://guinnessworldrecords.com/world-records/776615-first-non-sporting-sneaker-endorsement) | Guinness World Records | high | S02 |
| fortune-rundmc | [From Jay-Z the billionaire to Run-D.M.C.'s $1 million Adidas deal](https://fortune.com/2023/08/09/hip-hop-50th-anniversary-business-jay-z-billionaire-adidas-mcdonalds/) | Fortune / Associated Press | high | S02 |
| nike-am1 | [Nike Air Max 1](https://www.nike.com/ie/w/air-max-1-shoes-8p4egzy7ok) | Nike | high | S02 |
| complex-am1 | [A brief history of the Nike Air Max series](https://www.complex.com/sneakers/a/christopherturner/brief-history-nike-air-max-series) | Complex | medium | S02 |
| bsi-jdi | [The Brand Brief Behind Nike's Just Do It Campaign](https://brandingstrategyinsider.com/behind-nikes-campaign/) | Branding Strategy Insider | medium | S03 |
| aaaa-jdi | [Connecting aspiration to action: Nike challenges the world to Just Do It](https://www.aaaa.org/timeline-event/connecting-aspiration-action-nike-challenges-world-just/) | American Association of Advertising Agencies | high | S03 |
| jdi-share | [Brand | Nike: The Rise and Rise of Sportswear Giant](https://thebrandhopper.com/2020/09/24/brand-nike-the-rise-and-rise-of-sportswear-giant/) | The Brand Hopper | medium | S03 |
| adidassler-timeline | [Adi Dassler: Life and work timeline](https://www.adidassler.org/en/life-and-work/timeline) | Adi & Käthe Dassler Memorial Foundation | high | S03 |
| strategy-business | [How Adidas rediscovered its past](https://www.strategy-business.com/article/00352) | strategy+business | high | S03 |
| wiki-adidas | [Adidas](https://en.wikipedia.org/wiki/Adidas) | Wikipedia | medium | S03 |
| end-eqt | [A brief history of adidas EQT](https://www.endclothing.com/en-tw/blogs/features/a-brief-history-of-adidas-eqt) | END. Clothing | medium | S04 |
| spokesman-1998 | [Adidas bounces back; sneaker maker challenges Nike](https://www.spokesman.com/stories/1998/mar/22/adidas-bounces-back-sneaker-maker-challenges) | The Spokesman-Review / Associated Press | high | S04 |
| proquest-rld | [Robert Louis-Dreyfus profile](https://www.proquest.com/docview/220789043) | ProQuest (magazine profile) | medium | S04, S05 |
| nzherald-pitch | [How a Frenchman's charisma got Adidas back up and running (extract from Pitch Invasion)](https://nzherald.co.nz/business/ipitch-invasioni-how-a-frenchmans-charisma-got-adidas-back-up-and-running/TG4S3C5SNUMZU66VZPE43SB75U) | NZ Herald / Barbara Smit, Pitch Invasion | medium | S04 |
| national-rld | [Dealmaker who saved Adidas from ruination](https://www.thenationalnews.com/uae/dealmaker-who-saved-adidas-from-ruination-1.549544) | The National | medium | S04 |
| designboom-predator | [The World Cup: design, technology and innovation through football boots](https://www.designboom.com/design/history-world-cup-2018-football-boot-06-20-18/) | designboom | medium | S04 |
| complex-predator | [Game changer: why the adidas Predator was so revolutionary](https://www.complex.com/sneakers/2012/09/game-changer-why-the-adidas-predator-was-so-revolutionary) | Complex | medium | S04 |
| ebsco-adidas | [Adidas (company)](https://www.ebsco.com/research-starters/sports-and-leisure/adidas-company) | EBSCO Research Starters | high | S04 |
| adage-1998 | [Athletic-shoe marketers look for new formulas (1997 U.S. share table)](https://www.its.caltech.edu/~xiuqin/strategy/MarketShare.htm) | Advertising Age, Sept. 28, 1998 (reprint) | medium | S04, S05 |
| nike-brazil | [I want Brazil: the four years that launched Nike Football](https://about.nike.com/en/magazine/i-want-brazil-the-four-years-that-launched-nike-football) | Nike, Inc. | high | S05 |
| ap-brazil-1996 | [Nike signs Brazilian teams for $200 million](https://www.spokesman.com/stories/1996/dec/07/nike-signs-brazilian-teams-for-200-million) | The Spokesman-Review / Associated Press | high | S05 |
| ibt-brazil | [US probes Nike's 1996 sponsorship of Brazilian football team](https://www.ibtimes.co.uk/us-probes-nikes-1996-sponsorship-brazilian-football-team-possible-corruption-1505946) | International Business Times UK | medium | S05 |
| encyc-nike-97 | [Nike Inc.](https://www.encyclopedia.com/index%2ephp/economics/economics-magazines/nike-inc) | Encyclopedia.com | medium | S05 |
| cnn-knight-1998 | [Nike CEO: 'I can' change](https://money.cnn.com/1998/05/12/companies/nike/) | CNNfn | high | S05 |
| bof-nike | [Just fix it: Hannah Jones, Nike](https://www.businessoffashion.com/articles/sustainability/just-fix-it-hannah-jones-nike) | Business of Fashion | medium | S05 |
| wiki-wc98 | [1998 FIFA World Cup](https://en.wikipedia.org/wiki/1998_FIFA_World_Cup) | Wikipedia | high | S05 |
| designweek-98 | [Get your kit on](https://designweek.co.uk/issues/23-april-1998/get-your-kit-on) | Design Week | medium | S05 |

### BB003 Netflix vs. Blockbuster
| ID | Source | Publisher | Confidence | Used in |
|---|---|---|---|---|
| netflix-marquee | [Netflix.com transforms DVD business eliminating late fees and due dates](https://about.netflix.com/en/news/netflix-com-transforms-dvd-business-eliminating-late-fees-and-due-dates-from) | Netflix press release | high | S01 |
| chm-netflix | [Netflix](https://www.computerhistory.org/revolution/the-web/20/394/2353) | Computer History Museum | high | S01 |
| wiki-netflix-timeline | [Timeline of Netflix](https://en.wikipedia.org/wiki/Timeline_of_Netflix) | Wikipedia | medium | S01, S02, S04 |
| marketplace-hastings | [CEO Reed Hastings on how Netflix beat Blockbuster (book excerpt)](https://www.marketplace.org/story/2020/09/08/ceo-reed-hastings-on-how-netflix-beat-blockbuster) | Marketplace | high | S01 |
| fortune-randolph | [Netflix cofounder recalls Blockbuster rejecting chance to buy it](https://fortune.com/2023/04/14/netflix-cofounder-marc-randolph-recalls-blockbuster-rejecting-chance-to-buy-it/) | Fortune | high | S01 |
| fool-enron | [How Blockbuster almost beat Netflix](https://www.fool.com/investing/general/2013/11/14/how-blockbuster-almost-beat-netfilx.aspx) | The Motley Fool | medium | S01 |
| wiki-antioco | [John Antioco](https://en.wikipedia.org/wiki/John_Antioco) | Wikipedia | medium | S01 |
| business-wars | [Business Wars (podcast)](https://podcasts.apple.com/us/podcast/business-wars/id1335814741) | Wondery | low | S01, S02, S03, S04, S05 |
| fastco-decline | [Blockbuster bankruptcy: a decade of decline](https://www.fastcompany.com/1690654/blockbuster-bankruptcy-decade-decline) | Fast Company | medium | S02, S04 |
| cnbc-almost-lost | [How Netflix almost lost the movie rental wars to Blockbuster](https://www.cnbc.com/2020/09/22/how-netflix-almost-lost-the-movie-rental-wars-to-blockbuster.html) | CNBC | high | S02, S04 |
| bb-424b3-2006 | [Blockbuster Inc. prospectus supplement (Form 424B3)](https://www.sec.gov/Archives/edgar/data/0001085734/000119312506084528/d424b3.htm) | U.S. SEC | high | S03 |
| dallas-2010 | [Blockbuster is trying to turn it around](https://dallasnews.com/business/2010/05/08/blockbuster-is-trying-to-turn-it-around) | The Dallas Morning News | medium | S03, S04 |
| bb-10k-2004 | [Blockbuster Inc. Form 10-K for 2004](https://www.sec.gov/Archives/edgar/data/0001085734/000119312505063510/d10k.htm) | U.S. SEC | high | S03 |
| bb-10k-2005 | [Blockbuster Inc. Form 10-K for 2005](https://www.sec.gov/Archives/edgar/data/0001085734/000119312506055023/d10k.htm) | U.S. SEC | high | S03 |
| bb-s3a-2006 | [Blockbuster Inc. Form S-3/A](https://www.sec.gov/Archives/edgar/data/0001085734/000119312506083060/ds3a.htm) | U.S. SEC | high | S03 |
| bb-10k-2006 | [Blockbuster Inc. Form 10-K for 2006](https://www.sec.gov/Archives/edgar/data/0001085734/000119312507044360/d10k.htm) | U.S. SEC | high | S04 |
| globest-keyes | [Keyes of 7-Eleven takes Blockbuster helm](https://www.globest.com/2007/07/02/keyes-of-7-eleven-takes-blockbuster-helm) | GlobeSt | medium | S04 |
| cnbc-keyes | [Blockbuster names James Keyes CEO](https://www.cnbc.com/id/19546675) | CNBC | high | S04 |
| hm-icahn | [Icahn, Antioco opine on Blockbuster's fall](https://www.homemediamagazine.com/blockbuster/icahn-antioco-opine-blockbuster-fall-23394) | Home Media Magazine | medium | S04 |
| netflix-10k-2011 | [Netflix Inc. Form 10-K for 2011](https://www.sec.gov/Archives/edgar/data/0001065280/000119312512053009/d260328d10k.htm) | U.S. SEC | high | S04, S05 |
| netflix-10q-2008 | [Netflix Inc. Form 10-Q, 2008](https://www.sec.gov/Archives/edgar/data/0001065280/000119312508173275/d10q.htm) | U.S. SEC | high | S05 |
| ms-xbox-2009 | [One million Xbox LIVE members activate Netflix](https://news.microsoft.com/2009/02/05/one-million-xbox-live-members-download-and-activate-netflix-on-xbox360/) | Microsoft | high | S05 |
| movieweb-2009 | [DVD and Blu-ray rentals pick up the pace](https://movieweb.com/dvd-and-blu-ray-rentals-pick-up-the-pace/) | MovieWeb | medium | S05 |
| inquirer-kiosks | [Movie kiosks](https://www.inquirer.com/philly/business/technology/102109_movie_kiosks.html) | Philadelphia Inquirer | medium | S05 |
| phys-dish | [Dish Network buys Blockbuster for $320mn](https://phys.org/news/2011-04-dish-network-blockbuster-320mn.pdf) | AFP via Phys.org | medium | S05 |
| dish-8k | [Dish Network agrees to acquire Blockbuster assets (Form 8-K exhibit)](https://www.sec.gov/Archives/edgar/data/0001001082/000100108211000002/exhibit99_1.htm) | U.S. SEC | high | S05 |
| ap-netflix-2011 | [A look at Netflix since its stock plunged from its peak](https://news.yahoo.com/look-netflix-since-stock-plunged-222335750.html) | Associated Press via Yahoo News | high | S05 |

### Known conflicts and caveats shown to players
- BB002-S01: the $5,000-per-game fine for the Air Jordan 1 is disputed; Nike's own archive says the shoe that first drew the league's attention was the Air Ship, and Yahoo reports Jordan never wore the AJ1 in an official game.
- BB002-S05: the Brazil deal is reported at $160 million or $200 million.
- BB003-S01: accounts differ on whether Blockbuster executives laughed at the $50 million offer.
- BB003-S02: the 2002 Blockbuster loss was largely a write-down; sources summarize it differently.
- BB003 starting sizes are compressed calibration: Netflix was far smaller than Blockbuster in every year covered. Labeled in each scenario's assumptions.
- Rejected: one search result claimed Walmart's DVD-by-mail service closed within a year of launch; not used because the timing could not be confirmed.

## Phase 1 campaigns BB004 to BB010 (2026-12-09)
Researched and built by Claude in one session; Business Wars used for discovery only. Every round record cites sources listed in its own scenario (enforced by test). Primary sources preferred where found: company press releases (Walmart, Nike, Netflix, Microsoft), SEC filings and contemporaneous news (CNNfn, Fortune, AP). Lower-confidence sources are marked low and used only for points with no better source found. Awaiting human editorial review; registry `playtesting` / `sources_cited_pending_review`.

### BB004 McDonald's vs. Burger King
| ID | Source | Publisher | Confidence | Used in |
|---|---|---|---|---|
| ency-bk-campaigns | [Burger King Corp. (advertising campaigns)](https://www.encyclopedia.com/marketing/encyclopedias-almanacs-transcripts-and-maps/burger-king-corp) | Encyclopedia.com | medium | S01 |
| brandhopper-hiyw | [Case study: Burger King's Have It Your Way campaign](https://thebrandhopper.com/case-studies/case-study-analysis-burger-kings-have-it-your-way-campaign/) | The Brand Hopper | low | S01 |
| ency-bk-corp | [Burger King Corporation](https://www.encyclopedia.com/economics/economics-magazines/burger-king-corporation) | Encyclopedia.com | medium | S01, S04 |
| cbs-happymeal | [Happy Meal inventor says McDonald's didn't want it at first](https://www.cbsnews.com/miami/news/happy-meal-inventor-says-mcdonalds-didnt-want-it-at-first) | CBS News | high | S01 |
| mentalfloss-happymeal | [Arch Rivals: Unboxing the history of the Happy Meal](https://www.mentalfloss.com/food/fast-food/mcdonalds-happy-meal-history) | Mental Floss | medium | S01 |
| wiki-bk-history | [History of Burger King](https://en.wikipedia.org/wiki/History_of_Burger_King) | Wikipedia | medium | S01, S04 |
| business-wars | [Business Wars (podcast)](https://podcasts.apple.com/us/podcast/business-wars/id1335814741) | Wondery | low | S01, S02, S03, S04, S05 |
| marketingdive-burgerwars | [Burger wars: how Burger King's rivalry with McDonald's reverberates](https://www.marketingdive.com/news/burger-wars-how-burger-kings-rivalry-with-mcdonalds-reverberates-through/621713/) | Marketing Dive | high | S02, S03 |
| press-1982 | ['Battle of the burgers'](https://paperspast.natlib.govt.nz/newspapers/CHP19821011.2.67.9) | The Press (NZPA-Reuter) | high | S02 |
| huffpost-gellar | [Is Sarah Michelle Gellar banned from McDonald's?](https://www.huffpost.com/entry/is-sarah-michelle-gellar_b_8531828/amp) | HuffPost | medium | S02 |
| wiki-herb | [Where's Herb?](https://en.wikipedia.org/wiki/Where%27s_Herb%3F) | Wikipedia | medium | S03 |
| vinepair-herb | [Burger King ad campaign failure](https://vinepair.com/cocktail-chatter/burger-king-ad-campaign-failure) | VinePair | medium | S03 |
| tastingtable-herb | [Burger King's worst-ever ad campaign](https://www.tastingtable.com/2019256/burger-king-80s-worst-ad-campaign) | Tasting Table | medium | S03 |
| mentalfloss-1985 | [Remembering Burger King's 'Where's Herb?'](https://www.mentalfloss.com/article/89371/bad-beef-remembering-burger-kings-infamous-wheres-herb-campaign) | Mental Floss | medium | S03 |
| tastingtable-pillsbury | [The baking company that owned Burger King from 1967 to 1988](https://www.tastingtable.com/2183027/burger-king-owned-by-pillsbury-baking-company/) | Tasting Table | medium | S04 |
| wiki-deluxe | [McDonald's Deluxe line](https://en.wikipedia.org/wiki/McDonald%27s_Deluxe_line) | Wikipedia | medium | S04, S05 |
| seattle-mclean | [McDonald's skinny burger is a hard sell](https://archive.seattletimes.com/archive/19930421/1696983/mcdonalds-skinny-burger-is-a-hard-sell) | The Seattle Times | high | S04 |
| mashed-evm | [What McDonald's menu looked like in the 1980s](https://www.mashed.com/1397111/mcdonalds-1980s-menu) | Mashed | low | S04 |
| fundinguniverse-bk | [Burger King Corporation history](https://www.fundinguniverse.com/company-histories/burger-king-corporation-history/) | FundingUniverse (International Directory of Company Histories) | medium | S05 |
| wiki-arch | [Arch Deluxe](https://en.wikipedia.org/wiki/Arch_Deluxe) | Wikipedia | medium | S05 |
| cnn-campaign55 | [Another McBlunder ends](https://money.cnn.com/1997/06/04/companies/mcflop_pkg/) | CNNfn | high | S05 |
| wiki-bigking | [BK XXL / Big King](https://en.wikipedia.org/wiki/BK_XXL) | Wikipedia | medium | S05 |

### BB005 Sony vs. Nintendo
| ID | Source | Publisher | Confidence | Used in |
|---|---|---|---|---|
| wiki-gen5 | [Fifth generation of video game consoles](https://www.wikipedia.org/wiki/32-bit_era) | Wikipedia | medium | S01, S02 |
| mte-299 | [Sony's PlayStation, born from Nintendo's rejection](https://maketecheasier.com/sony-playstation-born-from-nintendo-rejection/) | MakeTechEasier | medium | S01, S02 |
| heise-299 | [30 years of "299"](https://heise.de/-10379507) | heise online | medium | S01 |
| ps-history | [30 years of play](https://www.playstation.com/en-us/playstation-history/) | PlayStation (Sony) | high | S01 |
| inverse-launch | [PlayStation 30th anniversary in North America](https://www.inverse.com/gaming/playstation-30-anniversary-north-america) | Inverse | medium | S01 |
| wiki-ps1 | [PlayStation (console)](https://en.wikipedia.org/wiki/PlayStation_(console)) | Wikipedia | medium | S01, S02 |
| business-wars | [Business Wars (podcast)](https://podcasts.apple.com/us/podcast/business-wars/id1335814741) | Wondery | low | S01, S02, S03, S04, S05 |
| giantbomb-ff7 | [PlayStation](https://giantbomb.com/playstation/3045-22/) | Giant Bomb | medium | S02 |
| vgcl-90s | [1990s video game consoles](https://www.videogameconsolelibrary.com/?p=76) | Video Game Console Library | low | S02 |
| wiki-ps2 | [PlayStation 2](https://en.wikipedia.org/wiki/PlayStation_2) | Wikipedia | medium | S03 |
| wiki-gen6 | [Sixth generation of video game consoles](https://www.wikipedia.org/wiki/Sixth_generation_era) | Wikipedia | medium | S03 |
| gadgetreview-ps2 | [PlayStation 2 launches in North America](https://www.gadgetreview.com/25-years-ago-this-week-playstation-2-launches-in-north-america) | GadgetReview | low | S03 |
| wiki-bestselling | [List of best-selling game consoles](https://en.wikipedia.org/wiki/List_of_best-selling_game_consoles) | Wikipedia | medium | S03 |
| cnn-ps3-price | [PlayStation 3 prices: $499 and $599](https://money.cnn.com/2006/05/08/technology/ps3_pricing/index.htm) | CNNMoney | high | S04 |
| ebsco-wii | [Nintendo Wii](https://ebsco.com/research-starters/sports-and-leisure/nintendo-wii) | EBSCO Research Starters | high | S04 |
| wiki-gen7 | [Seventh generation of video game consoles](https://en.wikipedia.com/wiki/Seventh_generation_console) | Wikipedia | medium | S04 |
| thr-wii | [Wii sneaks up on competitors](https://www.hollywoodreporter.com/business/business-news/wii-sneaks-up-competitors-133347/) | The Hollywood Reporter | high | S04 |
| wiki-wiiu | [Wii U](https://www.wikipedia.com/wiki/WiiU) | Wikipedia | medium | S05 |
| nlife-wiiu | [The Wii U's journey](https://www.Nintendolife.Com/news/2016/12/feature_the_wii_us_journey_-_four_years_of_excellence_failure_and_indifference) | Nintendo Life | medium | S05 |
| fortune-switch | [Nintendo Switch console](https://fortune.com/2017/02/18/nintendo-switch-console-video-games/) | Fortune | high | S05 |
| fortune-switch-launch | [Nintendo Switch sales](https://fortune.com/2017/03/03/nintendo-switch-sales-2/) | Fortune | high | S05 |
| wiki-gen8 | [Eighth generation of video game consoles](https://www.wikipedia.org/wiki/8th_gen) | Wikipedia | medium | S05 |

### BB006 Starbucks vs. Dunkin'
| ID | Source | Publisher | Confidence | Used in |
|---|---|---|---|---|
| qsr-runs | [Dunkin' Donuts launches new advertising campaign](https://www.qsrweb.com/news/dunkin-donuts-launches-new-advertising-campaign/) | QSRweb | high | S01 |
| foxbiz-dnkn | [Dunkin' Brands shares soar in debut](https://www.foxbusiness.com/markets/dunkin-brands-shares-soar-in-debut) | Fox Business (Reuters) | high | S01 |
| wikiwand-dunkin | [Dunkin' Donuts](https://www.wikiwand.com/en/Dunkin%27_Donuts) | Wikiwand (Wikipedia) | medium | S01 |
| hbs-schultz | [Starbucks: Howard Schultz's return](https://hbswk.hbs.edu/item/7593.html) | Harvard Business School Working Knowledge | high | S01 |
| business-wars | [Business Wars (podcast)](https://podcasts.apple.com/us/podcast/business-wars/id1335814741) | Wondery | low | S01, S02, S03, S04, S05 |
| npr-onward | [Excerpt: Onward](https://www.npr.org/2011/03/25/134857975/excerpt-onward) | NPR (book excerpt, Howard Schultz) | high | S02 |
| rce-7100 | [Starbucks closes 7,100 stores for training](https://www.retailcustomerexperience.com/news/starbucks-closes-7100-stores-for-training/) | Retail Customer Experience (WSJ) | high | S02 |
| tutor2u-7100 | [Starbucks closes 7,100 US outlets](https://tutor2u.net/business/blog/starbucks-closes-7100-us-outlets) | tutor2u | medium | S02 |
| slideshare-600 | [Starbucks back to basics](https://www.slideshare.net/slideshow/starbucks-back-to-basics-1116/10438002) | SlideShare (case presentation citing NYT, July 2, 2008) | low | S02 |
| franchising-taste | [Dunkin' Donuts beat Starbucks in independent taste test](https://www.franchising.com/news/20081020_winner_in_the_battle_of_the_brews_dunkin_donuts_be.html) | Franchising.com (Dunkin' press release) | medium | S02 |
| fortune-dnkn-file | [Dunkin' files for $400 million IPO](https://fortune.com/2011/05/04/drink-it-up-dunkin-files-for-400-million-ipo/) | Fortune | high | S03 |
| nrn-ipo | [Dunkin' begins trading, IPO nets $423M](https://nrn.com/restaurant-finance/dunkin-begins-trading-ipo-nets-423m) | Nation's Restaurant News | high | S03 |
| fhm-dunkin | [Financial History, Spring 2017](https://fhmagazine.org/financial-history-issue-121-spring-2017/0213067001495737251/p9) | Financial History magazine | medium | S03 |
| fortune-mop | [You can now order Starbucks before you get to the store](https://fortune.com/2015/09/22/starbucks-order-pay-app/) | Fortune | high | S04 |
| tc-rewards | [Starbucks rolls out a more personalized app and revamped rewards](https://techcrunch.com/2016/04/12/starbucks-rolls-out-a-more-personalized-mobile-app-along-with-a-revamped-rewards-program) | TechCrunch | high | S04 |
| fortune-ddperks | [Dunkin' Donuts takes aim at Starbucks' loyalty program](https://fortune.com/2016/04/12/dunkin-mobile-app/) | Fortune | high | S04 |
| fortune-ddorder | [Dunkin' mobile ordering nationwide](https://fortune.com/2016/06/13/dunkin-donuts-mobile-ordering-app/) | Fortune | high | S04 |
| mdive-rename | [Dunkin' drops Donuts from its name](https://marketingdive.com/news/dunkin-drops-donuts-from-its-name-in-new-branding/533243) | Marketing Dive | high | S05 |
| cnbc-inspire | [Inspire Brands to buy Dunkin' Brands for $11.3 billion](https://www.cnbc.com/2020/10/30/inspire-brands-to-buy-dunkin-brands-group-for-11point3-billion-including-debt.html) | CNBC | high | S05 |
| nrn-inspire | [Inspire Brands completes purchase of Dunkin' Brands](https://www.nrn.com/quick-service/inspire-brands-completes-purchase-of-dunkin-brands-group-for-11-3-billion) | Nation's Restaurant News | high | S05 |

### BB007 Apple vs. Microsoft
| ID | Source | Publisher | Confidence | Used in |
|---|---|---|---|---|
| chm-1984 | [Timeline of Computer History: 1984](https://www.computerhistory.org/timeline/1984/) | Computer History Museum | high | S01 |
| ai-mac40 | [Forty years of the Mac](https://appleinsider.com/articles/24/01/24/forty-years-of-the-mac-the-computer-for-the-rest-of-us) | AppleInsider | medium | S01 |
| macworld-30 | [30 moments that shaped Apple](https://www.macworld.com/article/1050112/macs/30moments.html) | Macworld | medium | S01, S02, S03 |
| lowend-gui | [The Apple vs. Microsoft GUI lawsuit](https://lowendmac.com/2006/the-apple-vs-microsoft-gui-lawsuit/) | Low End Mac | medium | S01, S02 |
| tr-1988 | [Today in 1988: Apple sues Microsoft](https://legal.thomsonreuters.com/blog/1988-apple-sues-microsoft/) | Thomson Reuters | high | S01 |
| chm-pc | [The personal computer revolution](https://www.computerhistory.org/revolution/personal-computers/17/303) | Computer History Museum | high | S01, S02, S03 |
| business-wars | [Business Wars (podcast)](https://podcasts.apple.com/us/podcast/business-wars/id1335814741) | Wondery | low | S01, S02, S03, S04, S05 |
| chm-0317 | [What happened on March 17th](https://www.computerhistory.org/tdih/March/17/) | Computer History Museum | high | S02 |
| com-1989 | [Today in Apple history: Windows scores legal victory](https://www.cultofmac.com/tag/tiah-1980s/page/2/) | Cult of Mac | medium | S02 |
| chm-0824 | [Microsoft ships Windows 95](https://www.computerhistory.org/tdih/august/24/) | Computer History Museum | high | S03 |
| iol-w95 | [How Windows 95 started a craze](https://www.iol.co.za/business-report/companies/how-windows-95-started-a-craze-1903736) | IOL Business Report (dpa) | medium | S03 |
| htg-w95 | [Windows 95 turns 25](https://www.howtogeek.com/685668/windows-95-turns-25-heres-how-it-transformed-pcs/amp/) | How-To Geek | medium | S03 |
| star-w95 | [Back to the Start: how Microsoft launched Windows 95](https://www.thestar.com.my/tech/tech-news/2026/08/24/back-to-the-start-how-microsoft-launched-windows-95-to-the-world) | The Star | medium | S03 |
| fortune-w30 | [Windows at 30: hits and misses](https://fortune.com/2015/11/21/windows-30-hits-and-misses/) | Fortune | high | S04 |
| vsm-w95 | [Windows 95 reaches its 15th birthday](https://visualstudiomagazine.com/articles/2010/08/24/windows-95-reaches-its-15th-birthday.aspx) | Visual Studio Magazine | medium | S04 |
| sciam-jobs | [Highlights and lowlights of Apple's Steve Jobs era](https://www.scientificamerican.com/blog/observations/the-highlights-and-lowlights-of-apples-steve-jobs-era/) | Scientific American | high | S04, S05 |
| tc-ipod | [10 years of the iPod](https://techcrunch.com/2011/10/23/10-years-of-the-ipod) | TechCrunch | high | S05 |
| macworld-ipod | [Timeline: iPodding through the years](https://www.macworld.com/article/1053499/ipodtimeline.html) | Macworld | medium | S05 |
| reg-xp | [Windows XP and iPod anniversary](https://www.theregister.com/2011/10/27/windows_xp_ipod_anniversary) | The Register | medium | S05 |
| time-zune | [Microsoft's Zune](https://content.time.com/time/specials/packages/article/0,28804,1898610_1898625_1898633,00.html) | Time (24/7 Wall St.) | medium | S05 |
| silicon-zune | [Tales in tech history: Microsoft Zune](https://www.silicon.co.uk/mobility/smartphones/tales-tech-history-microsoft-zune-210569) | Silicon UK | medium | S05 |
| fortune-ballmer | [Microsoft in the Steve Ballmer era](https://fortune.com/2010/05/27/microsoft-in-the-steve-ballmer-era/) | Fortune | high | S05 |

### BB008 Marvel vs. DC
| ID | Source | Publisher | Confidence | Used in |
|---|---|---|---|---|
| brit-marvel | [Marvel Comics](https://www.britannica.com/topic/Marvel-Comics) | Encyclopaedia Britannica | high | S01, S03 |
| history-ff | [Fantastic Four and the space race](https://www.history.com/articles/fantastic-four-marvel-stan-lee-space-race) | History.com | high | S01 |
| inkl-ff | [Sixty years of the Fantastic Four](https://inkl.com/news/sixty-years-of-the-fantastic-four-how-marvel-s-first-family-went-from-trailblazers-to-uncool) | ABC via inkl | medium | S01, S02 |
| lambiek-lee | [Stan Lee](https://www.lambiek.net/artists/l/lee_s.htm) | Lambiek Comiclopedia | medium | S01 |
| wiki-mca | [Marvel Comics](https://en.wikipedia.org/wiki/Marvel_Comics) | Wikipedia | medium | S01 |
| business-wars | [Business Wars (podcast)](https://podcasts.apple.com/us/podcast/business-wars/id1335814741) | Wondery | low | S01, S02, S03, S04, S05 |
| acca-mcu | [Marvel's stratospheric success](https://abmagazine.accaglobal.com/global/articles/2024/dec/business/marvel-s-stratospheric-success.html) | AB Magazine (ACCA) | medium | S02, S04 |
| wiki-collecting | [Comic book collecting](https://en.wikipedia.org/wiki/Comic_book_collecting) | Wikipedia | medium | S02, S03 |
| wiki-me | [Marvel Entertainment](https://en.wikipedia.org/wiki/Marvel_Entertainment) | Wikipedia | medium | S02, S03, S04 |
| bookriot-marvel | [What's the deal with Marvel movies?](https://bookriot.com/whats-the-deal-with-marvel-movies/) | Book Riot | medium | S03 |
| tcj-howe | [Marvel's bottom line (Sean Howe)](https://www.tcj.com/sean-howe/) | The Comics Journal | high | S03 |
| toledo-xmen | [35 years of X-Men #1](https://www.toledolibrary.org/?p=44796) | Toledo Lucas County Public Library | medium | S03 |
| fool-bubble | [With great sales comes great instability](https://www.fool.com/investing/2023/02/12/with-great-sales-comes-great-instability-can-super/) | The Motley Fool | medium | S03 |
| lepslair-marvel | [Marvel](https://lepslair.com/brands/marvel) | Lep's Lair | low | S03 |
| wtr-marvel | [Marvel always possessed the House of Ideas](https://www.worldtrademarkreview.com/brand-management/marvel-always-possessed-the-house-of-ideas-it-had-learn-how-unleash-its-ip) | World Trademark Review | high | S04 |
| screencrush-marvel | [Marvel from bankruptcy to billions](https://screencrush.com/marvel-bankruptcy-billions/) | ScreenCrush | medium | S04 |
| gamesradar-disney | [Disney buys Marvel](https://www.gamesradar.com/uk/disney-buys-marvel) | GamesRadar+ | high | S04 |
| mojo-jl | [Justice League (2017) and comparisons](https://www.boxofficemojo.com/title/tt0974015/similar) | Box Office Mojo | high | S05 |
| comicbook-jl | [Justice League officially lowest-grossing DCEU movie](https://comicbook.com/dc/news/justice-league-box-office-lowest-dc-movie/) | ComicBook.com | medium | S05 |
| numbers-jl | [The Avengers vs. Justice League](https://www.the-numbers.com/movies/custom-comparisons/Avengers-The-(2011)/Justice-League-(2017)) | The Numbers | high | S05 |

### BB009 Amazon vs. Walmart
| ID | Source | Publisher | Confidence | Used in |
|---|---|---|---|---|
| fortune-quidsi | [Amazon to buy Diapers.com for $540 million](https://fortune.com/2010/11/06/amazon-to-buy-diapers-com-for-540-million/) | Fortune | high | S01 |
| wiki-quidsi | [Quidsi](https://en.wikipedia.org/wiki/Quidsi) | Wikipedia | medium | S01 |
| fortune-lore | [Jet.com's founder has made a lot of money by annoying Amazon](https://fortune.com/2016/08/03/jet-com-founder-amazon) | Fortune | high | S01 |
| cnn-jet | [Meet the guy Walmart is betting $3.3 billion on](https://money.cnn.com/2016/08/08/technology/jet-walmart-marc-lore/index.html) | CNNMoney | high | S01, S02 |
| business-wars | [Business Wars (podcast)](https://podcasts.apple.com/us/podcast/business-wars/id1335814741) | Wondery | low | S01, S02, S03, S04, S05 |
| tc-jet | [Walmart buys Jet.com for $3B in cash to fight Amazon](https://techcrunch.com/2016/08/08/confirmed-walmart-buys-jet-com-for-3b-in-cash/) | TechCrunch | high | S02 |
| tc-wholefoods | [Amazon wants to become Walmart before Walmart can become Amazon](https://techcrunch.com/2017/06/16/amazon-wants-to-become-walmart-before-walmart-can-become-amazon/) | TechCrunch | high | S02, S03 |
| fortune-wf | [Amazon buying Whole Foods](https://fortune.com/2017/06/16/amazon-buying-whole-foods-future-grocery/) | Fortune | high | S03 |
| bnn-grocery | [Amazon lowers grocery delivery cost in effort to catch Walmart](https://www.bnnbloomberg.ca/amazon-lowers-grocery-delivery-cost-in-effort-to-catch-walmart-1.1339320) | BNN Bloomberg | high | S03 |
| yahoo-wf2h | [Amazon expands two-hour Whole Foods delivery to catch Walmart](https://au.finance.yahoo.com/news/amazon-expands-two-hour-whole-172317664.html) | Bloomberg via Yahoo Finance | high | S03 |
| fortune-oneday | [Free one-day delivery is the new normal](https://fortune.com/2019/04/30/walmart-target-and-amazon-prime-one-day-shipping/) | Fortune | high | S04 |
| tt-nextday | [Walmart matches Amazon with free one-day shipping](https://ttnews.com/articles/walmart-matches-amazon-free-one-day-shipping-many-items) | Transport Topics (Bloomberg) | high | S04 |
| fortune-wplus | [Walmart's Amazon Prime challenger is launching Sept. 15](https://fortune.com/2020/09/01/walmart-plus-amazon-prime-challenger-sept-15-launch-date/) | Fortune (Bloomberg) | high | S05 |
| walmart-plus | [Walmart+ is here](https://corporate.walmart.com/news/2020/09/15/walmart-is-here) | Walmart | high | S05 |
| foxbiz-wplus | [Walmart launches long-awaited subscription service](https://www.foxbusiness.com/lifestyle/walmart-launches-subscription-service) | Fox Business | medium | S05 |
| ap-wplus | [15 years later, Walmart launches its answer to Amazon Prime](https://www.washingtontimes.com/news/2020/sep/1/15-years-later-walmart-launches-its-answer-to-amaz/) | Associated Press | high | S05 |

### BB010 BlackBerry vs. iPhone
| ID | Source | Publisher | Confidence | Used in |
|---|---|---|---|---|
| cr-iphone10 | [iPhone turns 10](https://www.consumerreports.org/apple/iphone-turns-10-how-it-became-cultural-icon/) | Consumer Reports | high | S01, S02 |
| cw-iphone | [iPhone timeline](https://www.computerworld.com/article/1391416/iphone-timeline.html) | Computerworld | high | S01 |
| pa-iphone | [Apple launched the iPhone 12 years ago](https://phonearena.com/news/Apple-iPhone-was-launched-12-years-ago-today_id117164) | PhoneArena (Statista data) | medium | S01, S02 |
| techradar-bb | [The moments that defined BlackBerry's rise and fall](https://techradar.com/news/phone-and-communications/mobile-phones/the-10-moments-that-defined-blackberry-s-rise-and-fall-1175428/2) | TechRadar | medium | S01, S02, S05 |
| silicon-bb | [Tales in tech history: BlackBerry](https://silicon.co.uk/e-innovation/tales-tech-history-blackberry-223557) | Silicon UK | medium | S01, S04 |
| chm-iphone | [Happy birthday iPhone](https://computerhistory.org/blog/happy-birthday-iphone/) | Computer History Museum | high | S01, S05 |
| business-wars | [Business Wars (podcast)](https://podcasts.apple.com/us/podcast/business-wars/id1335814741) | Wondery | low | S01, S02, S03, S04, S05 |
| imore-appstore | [App Store year one](https://imore.com/history-app-store-year-one) | iMore | medium | S02 |
| cbc-rim | [Timeline: RIM](https://www.cbc.ca/news2/interactives/timeline-rim/timeline/timeline.html) | CBC News | high | S02, S03 |
| wiki-rim | [BlackBerry Limited](https://en.wikipedia.org/wiki/BlackBerry_Limited) | Wikipedia | medium | S03 |
| hbs-bb | [The rise and fall (and rise again?) of BlackBerry](https://d3.harvard.edu/platform-digit/?p=6186) | Harvard Business School Digital Initiative | medium | S03 |
| cw-playbook | [PlayBook sales decline; RIM takes $485M charge](https://www.computerworld.com/article/1475827/playbook-sales-decline-rim-takes-485m-charge.html) | Computerworld | high | S04 |
| phys-rim | [BlackBerry maker Research In Motion timeline](https://phys.org/news/2012-06-blackberry-maker-motion.pdf) | AP via Phys.org | high | S04 |
| wiki-bbphones | [BlackBerry](https://en.wikipedia.org/wiki/BlackBerry) | Wikipedia | medium | S04, S05 |

### Caveats shown to players or recorded here
- BB004: Happy Meal origin is disputed; the Gellar lawsuit story is often exaggerated (HuffPost); Arch Deluxe cost estimates range from $100 million to over $300 million.
- BB005: whether Sony knew the Saturn would be short of stock is unclear.
- BB006: Dunkin's 2008 taste test was commissioned by Dunkin'. No Starbucks logo file was supplied; the name is typeset.
- BB007: whether the 1985 license covered later Windows versions was disputed in court; reports of an extra settlement payment in 1997 are unconfirmed and not used as fact.
- BB008: creator credit for Marvel characters is shared and debated; some dispute that the 1990s market was a bubble.
- BB009: Quidsi price reported as $540 million and $545 million.
- BB010: the October 2011 outage is applied to BlackBerry whichever side the player runs.
- Rejected during research: a claim that Walmart's DVD-by-mail service closed within a year (BB003); BlackBerry Storm reception (no adequate source found, not used).

## Phase 2 campaigns BB011 to BB025: Battle for the Consumer (2026-12-09)

Each campaign is five 3-round scenarios. Every round's historical record cites sources listed in that scenario. Reliability is the builder's rating (high: primary filings, company records, major news; medium: reference works and trade press; low: secondary blogs and aggregators, used only for minor details). Business Wars is a discovery source only. Human fact-check is still pending for all fifteen.

### BB011 Pizza Hut vs. Domino's

| Source | Publisher | Reliability | Link |
|---|---|---|---|
| Pizza Hut Museum: Northeast Corner | Wichita State University |  | https://wichita.edu/museums/pizzahutmuseum/signs/pizza-hut-museum-northeast-corner.html |
| Pizza Hut (Encyclopedia of the Great Plains) | University of Nebraska-Lincoln |  | https://plainshumanities.unl.edu/encyclopedia/doc/egp.ind.049.html |
| Pizza Hut Inc. | Encyclopedia.com |  | https://www.encyclopedia.com/economics/economics-magazines/pizza-hut-inc |
| Domino's Pizza Inc. Form 10-K, fiscal 2019 | Domino's Pizza Inc. (SEC filing) |  | https://www.sec.gov/Archives/edgar/data/1286681/000119312520042675/d796357d10k.htm |
| The failure of the Domino's 30-minute delivery guarantee | The Hustle |  | https://thehustle.co/originals/the-failure-of-the-dominos-30-minute-delivery-guarantee |
| No guarantee in sight, but Domino's returns to 30-minute delivery | Nation's Restaurant News |  | https://www.nrn.com/delivery-takeout-solutions/no-guarantee-in-sight-but-new-domino-s-campaign-returns-the-chain-to-the-days-of-30-minute-delivery |
| Domino's scraps 30-minute guarantee | The Roanoke Times (AP) |  | https://scholar-dev.cloud.lib.vt.edu/VA-news/ROA-Times/issues/1993/rt9312/931222/12220134.htm |
| The storied history of Domino's | The Daily Meal |  | https://www.thedailymeal.com/1140755/the-storied-history-of-dominos |
| Business Wars (podcast) | Wondery |  | https://podcasts.apple.com/us/podcast/business-wars/id1335814741 |
| Domino's puts the brakes on 30-minute deliveries | Deseret News (AP) |  | https://www.deseret.com/1993/12/22/19083018/domino-s-puts-the-brakes-on-30-minute-deliveries/ |
| The rise and fall of the Noid | Tasting Table |  | https://www.tastingtable.com/1845302/dominos-noid-mascot-explained |
| Domino's, Inc. history | FundingUniverse (International Directory of Company Histories) |  | https://www.fundinguniverse.com/company-histories/domino-s-inc-history/ |
| Stuffed crust pizza | Wikipedia |  | https://en.wikipedia.org/wiki/Stuffed_crust_pizza |
| How a celebrity ad turned stuffed crust into a multibillion-dollar business | Business Insider |  | https://businessinsider.in/how-donald-trump-and-ivana-trump-transformed-pizza-huts-stuffed-crust-pizza-into-a-multibillion-dollar-business/amp_articleshow/65230091.cms |
| PepsiCo's restaurant history | Nation's Restaurant News |  | https://nrn.com/node/391702/gallery |
| Domino's Inc. Form S-4/A, 1999 | Domino's Inc. (SEC filing) |  | https://www.sec.gov/Archives/edgar/data/0001079458/000092701699001907/0000927016-99-001907.txt |
| With new fund, Cove Hill looks to find the next Domino's | Nation's Restaurant News |  | https://nrn.com/node/344513 |
| Domino's Inc. annual report, fiscal 2003 | Domino's Inc. (SEC filing) |  | https://ir.dominos.com/static-files/27a7a375-cade-44a5-83cb-ebdbfd3b6c65 |
| Domino's Pizza Inc. proxy statement, 2007 | Domino's Pizza Inc. (SEC filing) |  | https://www.sec.gov/Archives/edgar/data/0001286681/000119312507062708/ddef14a.htm |
| How Domino's became a tech company | Nation's Restaurant News |  | https://www.nrn.com/technology/how-domino-s-became-tech-company |
| Domino's launches Pizza Tracker | Domino's Pizza (PR Newswire) |  | https://www.franchising.com/news/20080130_dominos_launches_revolutionary_customer_tool_pizza.html |
| Domino's to deliver more than 19.1 million slices on New Year's | Domino's Pizza (press release) |  | https://ir.dominos.com/node/9831 |
| Patrick Doyle: pizza relaunch could have been the end of Domino's | AnnArbor.com |  | https://www.annarbor.com/business-review/patrick-doyle-pizza-relaunch-could-have-been-the-end-of-dominos/ |
| Domino's new pizza delivers sales surge | Nation's Restaurant News |  | https://www.nrn.com/restaurant-finance/domino-s-new-pizza-delivers-sales-surge-2010 |
| Ad campaign spurs Domino's sales growth | Pizza Marketplace |  | https://www.pizzamarketplace.com/news/ad-campaign-spurs-dominos-sales-growth |
| Domino's ranks No. 1 in online ordering | Domino's Pizza (press release) |  | https://ir.dominos.com/node/9691 |
| Domino's: writing the recipe for digital mastery | Capgemini |  | https://de.slideshare.net/capgemini/dominos-recipe-for-digital-mastery |
| Domino's now No. 1, it says | Detroit Free Press (via The Gazette) |  | https://www.thegazette.com/?p=182832 |
| Domino's Pizza Inc. Form 10-K, fiscal 2018 | Domino's Pizza Inc. (SEC filing) |  | https://www.sec.gov/Archives/edgar/data/1286681/000119312519046191/d696297d10k.htm |
| Battle for a piece of the food service pie intensifies | Food Business News |  | https://foodbusinessnews.net/articles/12148-battle-for-piece-of-the-food-service-pie-intensifies |

### BB012 Red Bull vs. Monster

| Source | Publisher | Reliability | Link |
|---|---|---|---|
| Red Bull | Wikipedia |  | https://en.wikipedia.org/wiki/Red_Bull |
| Red Bull GmbH history | FundingUniverse (International Directory of Company Histories) |  | https://www.fundinguniverse.com/company-histories/red-bull-gmbh-history/ |
| Red Bull at 20 | BevNET |  | https://www.bevnet.com/magazine/issue/2017/red-bull-20 |
| Monster Energy logo and can design history | History Oasis |  | https://www.historyoasis.com/post/monster-energy-can-design-history |
| 2011 Executive of the Year: Rodney Sacks | Beverage Industry |  | https://www.bevindustry.com/articles/85000-2011-executive-of-the-year-rodney-sacks |
| Monster Beverage's extensive line of energy drinks | Market Realist |  | https://marketrealist.com/2015/01/monster-beverages-extensive-line-energy-drinks |
| Business Wars (podcast) | Wondery |  | https://podcasts.apple.com/us/podcast/business-wars/id1335814741 |
| Monster Energy brand case study | McLean Design (case study) |  | https://www.designdirectory.com/user_files/company_files/related_documents/3260_e_lIH_7RqN8CAiR250MFz5edl.pdf |
| The 100m drop: how one big leap can launch a company's profits | The Scotsman |  | https://www.scotsman.com/news/ps100m-drop-how-one-big-leap-man-can-launch-companys-profits-stratosphere-1603129 |
| Hansen Natural Form 10-Q, first quarter 2006 | Hansen Natural Corp. (SEC filing) |  | https://www.sec.gov/Archives/edgar/data/0000865752/000086575206000117/q033106.htm |
| Hansen Natural Form 10-K, fiscal 2006 | Hansen Natural Corp. (SEC filing) |  | https://www.sec.gov/Archives/edgar/data/0000865752/000110465907045794/a07-15843_110k.htm |
| Hansen Natural Form 10-Q, third quarter 2008 | Hansen Natural Corp. (SEC filing) |  | https://www.sec.gov/Archives/edgar/data/0000865752/000110465908069824/a08-25817_110q.htm |
| Hansen Natural announces corporate name, ticker symbol change | Monster Beverage Corp. (press release) |  | https://investors.monsterbevcorp.com/node/8011 |
| Hansen gets green light to turn into a Monster | FoodNavigator-USA |  | https://www.foodnavigator-usa.com/Article/2012/01/06/Hansen-gets-green-light-to-turn-into-a-Monster |
| Red Bull Stratos | Wikipedia |  | https://en.wikipedia.org/wiki/Red_Bull_Stratos |
| Mission complete: Red Bull Stratos lands safely back on Earth | YouTube Official Blog |  | https://youtube.googleblog.com/search/label/red%20bull |
| Red Bull settles lawsuit over false advertising claims | SBS News |  | https://www.sbs.com.au/news/article/red-bull-does-not-give-you-wings-company-settles-us13mil-lawsuit-over-false-advertising-claims/8rsoh6zi2 |
| Red Bull settlement | Truth in Advertising |  | https://truthinadvertising.org/class-action/red-bull/ |
| Red Bull settles class-action suit over false advertising | The Washington Times |  | https://m.washingtontimes.com/news/2014/oct/9/red-bull-settles-class-action-suit-over-false-adve/ |
| The Coca-Cola Company and Monster Beverage enter into long-term strategic partnership | The Coca-Cola Company (press release) |  | https://investors.coca-colacompany.com/_assets/_58ca73310d2ced796ebc757917b74f04/cocacolacompany/news/2014-08-14_The_Coca_Cola_Company_and_Monster_Beverage_695.pdf |
| The Coca-Cola Company and Monster Beverage close on strategic partnership | The Coca-Cola Company (press release) |  | https://investors.coca-colacompany.com/news-events/press-releases/detail/766/the-coca-cola-company-and-monster-beverage-corporation-close-on-previously-announced-strategic-partnership |
| The Coca-Cola Company Form 10-K, fiscal 2015 | The Coca-Cola Company (SEC filing) |  | https://www.sec.gov/Archives/edgar/data/0000021344/000002134416000050/a2015123110-k.htm |

### BB013 Target vs. Walmart

| Source | Publisher | Reliability | Link |
|---|---|---|---|
| Cheers to 60 years: the opening of Target's first store | Target Corporation |  | https://corporate.target.com/article/2022/05/60th-anniversary |
| Fifty, fun and friendly: a look back at Target firsts | Target Corporation |  | https://corporate.target.com/article/2012/05/look-back-at-target-firsts-50-anniversary |
| The history of Walmart: company timeline and facts | Yahoo Finance |  | https://finance.yahoo.com/markets/stocks/articles/history-walmart-company-timeline-facts-163700296.html |
| Walmart history | Walmart Inc. |  | https://corporate.walmart.com/about/history |
| Wal-Mart's 50 years: from Rogers, Ark., to global behemoth | Supermarket News |  | https://www.supermarketnews.com/independents-regional-grocers/wal-mart-s-50-years-from-rogers-ark-to-global-behemoth |
| History of Target Corporation | Wikipedia |  | https://en.wikipedia.org/wiki/History_of_Target_Corporation |
| Business Wars (podcast) | Wondery |  | https://podcasts.apple.com/us/podcast/business-wars/id1335814741 |
| Dayton's | MNopedia (Minnesota Historical Society) |  | https://www.mnhs.org/mnopedia/search/index/place/dayton-s |
| Wal-Mart timeline | PBS NewsHour |  | https://www.pbs.org/newshour/updates/business-july-dec04-timeline_08-20/ |
| Sam Walton | Encyclopaedia Britannica |  | https://kids.britannica.com/students/article/Sam-Walton/314068 |
| Michael Graves Design: Target products | Michael Graves Design |  | https://michaelgraves.com/product/target-products/ |
| Target celebrating 20 years of design collaborations | Star Tribune |  | https://www.startribune.com/target-celebrating-20-years-of-design-collaborations-by-reissuing-some-favorites/513458062 |
| Target shutting Canada after two years | PBS NewsHour |  | https://www.pbs.org/newshour/economy/target-shutting-canada-two-years |
| Target Corporation announces plans to discontinue Canadian operations | Target Corporation (press release) |  | https://corporate.target.com/press/release/2015/01/target-corporation-announces-plans-to-discontinue-canadian-operations |
| Meet the guy Walmart is betting $3.3 billion on | CNNMoney |  | https://money.cnn.com/2016/08/08/technology/jet-walmart-marc-lore/index.html |
| Target to acquire same-day delivery platform Shipt | Target Corporation (press release) |  | https://corporate.target.com/press/release/2017/12/target-to-acquire-same-day-delivery-platform-shipt,-inc-to-bolster-fulfillment-capabilities |

### BB014 KFC vs. Chick-fil-A

| Source | Publisher | Reliability | Link |
|---|---|---|---|
| History of KFC | Wikipedia |  | https://en.wikipedia.org/wiki/History_of_KFC |
| Harland 'Colonel' Sanders | University of New Hampshire Paul College |  | https://paulcollege.unh.edu/rosenberg/pioneers/harland-colonel-sanders |
| Colonel Harland Sanders | Biography.com |  | https://www.biography.com/business-figure/colonel-harland-sanders |
| Chick-fil-A | Wikipedia |  | https://en.wikipedia.org/wiki/Chick-fil-A |
| Chick-fil-A | New Georgia Encyclopedia |  | https://www.georgiaencyclopedia.org/articles/business-economy/chick-fil |
| Business Wars (podcast) | Wondery |  | https://podcasts.apple.com/us/podcast/business-wars/id1335814741 |
| NRN 50: Poultry perseverance | Nation's Restaurant News |  | https://www.nrn.com/archive/nrn-50-poultry-perseverance |
| Chick-fil-A: a profile in Georgia's business history | Georgia Historical Society |  | https://www.georgiahistory.com/wp-content/uploads/2023/10/Chick-fil-A-Profile-Case-Study-6-29-23.pdf |
| Fast food: Pepsi bags Kentucky Fried | TIME |  | https://content.time.com/time/subscriber/article/0,33009,961900,00.html |
| Kentucky Fried Chicken | Encyclopedia.com |  | https://www.encyclopedia.com:443/media/encyclopedias-almanacs-transcripts-and-maps/kentucky-fried-chicken |
| PepsiCo's restaurant history | Nation's Restaurant News |  | https://nrn.com/node/391702/gallery |
| KFC stops honoring Oprah coupon, apologizes with rain checks | QSR Web |  | https://www.qsrweb.com/news/kfc-stops-honoring-oprah-coupon-apologizes-with-rain-checks/ |
| KFC apologizes over Oprah coupon | Nation's Restaurant News |  | https://nrn.com/node/2602 |
| Chick-fil-A again tops KFC as top chicken chain | CBS News (AP) |  | https://www.cbsnews.com/amp/news/chick-fil-a-again-tops-kfc-as-top-chicken-chain |
| KFC brings back Colonel Sanders | Fortune |  | https://fortune.com/2015/05/19/kfc-colonel-sanders-darrell-hammond/ |
| KFC launches brand overhaul | Nation's Restaurant News |  | https://www.nrn.com/marketing/kfc-launches-brand-overhaul |
| Popeyes has sold out of its chicken sandwich in less than a month | CNBC |  | https://www.cnbc.com/2019/08/27/popeyes-has-sold-out-of-its-chicken-sandwich-in-less-than-a-month.html |
| Popeyes runs out of new chicken sandwiches nationwide | FOX19 |  | https://www.fox19.com/2019/08/27/popeyes-runs-out-new-chicken-sandwiches-nationwide/ |

### BB015 Hershey vs. Mars

| Source | Publisher | Reliability | Link |
|---|---|---|---|
| A history of goodness | The Hershey Company |  | https://www.thehersheycompany.com/en_us/home/about-us/the-company/history.html |
| The Hershey Company | Wikipedia |  | https://en.wikipedia.org/wiki/The_Hershey_Company |
| Frank C. Mars | Wikipedia |  | https://en.wikipedia.org/wiki/Frank_C._Mars |
| The oldest candy bar by the Mars company | Tasting Table |  | https://www.tastingtable.com/2321003/oldest-candy-bar-mars-company-not-snickers-twix/ |
| Forrest Mars | Lemelson-MIT |  | https://lemelson.mit.edu/resources/forrest-mars |
| M&M's | Wikipedia |  | https://en.wikipedia.org/wiki/M%26M%27s |
| How WWII made Hershey and Mars Halloween candy kings | Popular Science |  | https://www.popsci.com/health/hershey-mars-wwii/ |
| Business Wars (podcast) | Wondery |  | https://podcasts.apple.com/us/podcast/business-wars/id1335814741 |
| The wartime origins of the M&M | History.com |  | https://www.history.com/news/the-wartime-origins-of-the-mm |
| There's more than one way to a consumer's heart | Hershey Community Archives |  | https://hersheyarchives.org/?p=7402 |
| Hershey's chocolate takes flight | The Hershey Story museum |  | https://hersheystory.org/?p=1 |
| The Hershey Company 2020 fact book | The Hershey Company |  | https://investors.thehersheycompany.com/content/dam/hershey-corporate/documents/investors/2020-factbook.pdf |
| The Hershey Company | Encyclopedia.com |  | https://www.encyclopedia.com/marketing/encyclopedias-almanacs-transcripts-and-maps/hershey-company |
| Reese's Pieces | Wikipedia |  | https://en.wikipedia.org/wiki/Reese%27s_Pieces |
| Dividends: How sweet it is | TIME |  | https://content.time.com/time/subscriber/article/0,33009,922960,00.html |
| Did M&Ms turn down 'E.T.'? | Snopes |  | https://www.snopes.com/fact-check/say-no-to-et/ |
| Hershey Foods Corporation history | FundingUniverse (International Directory of Company Histories) |  | https://www.fundinguniverse.com/company-histories/hershey-foods-corporation-history |
| Hershey kisses off deal | CBS News (AP) |  | https://www.cbsnews.com/news/hershey-kisses-off-deal |
| Mars' Wrigley purchase should reshape the candy industry | Food Processing |  | https://www.foodprocessing.com/industrynews/2008/037/ |
| Mars-Wrigley deal may force Hershey, Cadbury merger | Daily Herald (Bloomberg) |  | https://www.dailyherald.com/?p=984926 |
| Mondelez's bid may find gaps in Hershey's armor | Fortune (Reuters) |  | https://fortune.com/2016/07/03/mondelezs-bid-gaps-in-hershey/ |
| Hershey rejects Mondelez's $23 billion takeover bid | Fortune |  | https://fortune.com/2016/06/30/mondelez-hershey-deal-report/ |
| Hershey enters into agreement to acquire Amplify Snack Brands | The Hershey Company and Amplify (SEC filing) |  | https://www.sec.gov/Archives/edgar/data/0001640313/000119312517371246/d465455dex991.htm |
| Hershey to buy Amplify Snack in $1.6 billion bet on healthy snacks | Business Standard (Reuters) |  | https://www.business-standard.com/article/reuters/candy-maker-hershey-to-buy-amplify-snack-in-1-6-bn-bet-on-healthy-snacks-117121801119_1.html |

### BB016 Hasbro vs. Mattel

| Source | Publisher | Reliability | Link |
|---|---|---|---|
| How G.I. Joe jump-started the action figure craze | History.com |  | https://www.history.com/news/action-figures-g-i-joe-star-wars |
| Toy history: Barbie and G.I. Joe | Sideshow |  | https://www.sideshow.com/blog/toy-history-barbie-gi-joe |
| G.I. Joe | PBS American Experience |  | https://www.pbs.org/wgbh/americanexperience/features/gi-joe |
| Mattel (2013 archive) | Wikipedia (archived by UNT Libraries) |  | https://webarchive.library.unt.edu/web/20130115050003/http://en.wikipedia.org/wiki/Mattel |
| Business Wars (podcast) | Wondery |  | https://podcasts.apple.com/us/podcast/business-wars/id1335814741 |
| How Star Wars toys changed everything | Den of Geek |  | https://www.denofgeek.com/us/culture/shopping/285124/how-star-wars-toys-changed-everything |
| Action figures | PGPedia |  | https://pgpedia.com/a/action-figures |
| Mattel, Inc. | Encyclopaedia Britannica |  | https://www.britannica.com/money/Mattel-Inc |
| Milton Bradley purchase, hot toys put Pawtucket firm near industry's top | Providence Journal (via Seibertron) |  | https://www.seibertron.com/transformers/news/milton-bradley-purchase-hot-toys-put-pawtucket-firm-near-industrys-top/18243/ |
| Hasbro (2022 archive) | Wikipedia (archived) |  | https://webcf.waybackmachine.org/web/20221210171408/https://en.wikipedia.org/wiki/Hasbro |
| Hasbro rejects unsolicited proposal | Hasbro, Inc. (SEC filing) |  | https://www.sec.gov/Archives/edgar/data/0000046080/000004608096000001/0000046080-96-000001.txt/seq-2 |
| Mattel letter on proposed combination with Hasbro | Mattel, Inc. (SEC filing) |  | https://capedge.com/filing/s3-content/0000063276-96-000001/2 |
| Toy makers bicker over failed deal | The Spokesman-Review (AP) |  | https://www.spokesman.com/stories/1996/jan/27/toy-makers-bicker-over-failed-deal-mattel-hasbro |
| Mattel snaps up Tyco Toys for $775 million | NJBIZ |  | https://njbiz.com/mattel-snaps-up-tyco-toys-for-775-million/ |
| Deals from Hell: Mattel's acquisition of The Learning Company | Wiley (Deals from Hell) |  | https://oreilly.com/library/view/deals-from-hell/9780470452592/levi_9780470527740_oeb_c11_r1.html |
| Mattel restated financial statements, 2000 | Mattel, Inc. (SEC filing) |  | https://www.sec.gov/Archives/edgar/data/63276/000089843000001984/0000898430-00-001984.txt |
| Mattel litigation disclosure (MGA) | Mattel, Inc. (SEC filing) |  | https://www.sec.gov/Archives/edgar/data/63276/000162828019004744/R29.htm |
| Barbie's maker wins $100 million in Bratz lawsuit | NPR |  | https://www.npr.org/2008/08/27/94011845/barbies-maker-wins-100-m-in-bratz-lawsuit |
| Mattel weighing options after $309 million judgment | Fox News (AP) |  | https://www.foxnews.com/us/mattel-weighing-options-after-309m-judgment.amp |
| Hasbro and Mattel earnings: a tale of two toy companies | The Motley Fool |  | https://www.fool.com/investing/2017/02/21/hasbro-and-mattel-earnings-a-tale-of-two-toy-compa.aspx |
| Can Mattel fill the hole left by losing Disney Princesses? | Fortune |  | https://fortune.com/2016/02/02/mattel-disney-princesses-sales/ |
| Hasbro's girl power helped 2016 sales top US$5 billion | Kidscreen |  | https://kidscreen.com/?p=96338 |
| Hasbro reportedly offers to buy Mattel | Los Angeles Times (via inkl) |  | https://www.inkl.com/news/hasbro-reportedly-offers-to-buy-mattel |

### BB017 Taco Bell vs. Chipotle

| Source | Publisher | Reliability | Link |
|---|---|---|---|
| Yum! Brands, Inc. | Encyclopedia.com |  | https://encyclopedia.com/books/politics-and-business-magazines/yum-brands-inc |
| 15 facts you might not know about Taco Bell | Mental Floss |  | https://mentalfloss.com/article/74135/15-facts-you-might-not-know-about-taco-bell |
| Secrets Taco Bell doesn't want you to know | Mashed |  | https://mashed.com/40193/secrets-taco-bell-doesnt-want-know |
| Chipotle Mexican Grill | Wikipedia |  | https://en.wikipedia.org/wiki/Chipotle_Mexican_Grill |
| Chipotle company profile | Nation's Restaurant News |  | https://www.nrn.com/companies/chipotle |
| Business Wars (podcast) | Wondery |  | https://podcasts.apple.com/us/podcast/business-wars/id1335814741 |
| Taco Bell chihuahua | Wikipedia |  | https://en.wikipedia.org/wiki/Taco_Bell_chihuahua |
| Steve Ells on Chipotle's 20th anniversary | HuffPost |  | https://www.huffingtonpost.com/entry/steve-ells-chipotle-20th-anniversary_n_3583927.html |
| Chipotle Mexican Grill, Inc. history | FundingUniverse (International Directory of Company Histories) |  | https://www.fundinguniverse.com/company-histories/chipotle-mexican-grill-inc-history |
| Chipotle's ten most significant milestones | Westword |  | https://westword.com/restaurants/chipotles-ten-most-significant-milestones-as-the-company-prepares-for-new-leadership-9753129 |
| Chipotle Mexican Grill Form 10-K, fiscal 2005 | Chipotle Mexican Grill (SEC filing) |  | https://www.sec.gov/Archives/edgar/data/1058090/000104746906003640/a2168474z10-k.htm |
| Chipotle shares soar on first trading day | Fox News (AP) |  | https://www.foxnews.com/story/chipotle-shares-soar-on-first-trading-day.amp |
| McDonald's in $743.6 million tax-free split-off of Chipotle | Cleary Gottlieb |  | https://www.clearygottlieb.com/news-and-insights/news-listing/mcdonalds-in-%247436-million-tax-free-split-off-of-chipotle40 |
| Taco Bell bans green onions after E. coli outbreak | CIDRAP, University of Minnesota |  | https://www.cidrap.umn.edu/e-coli/taco-bell-bans-green-onions-after-e-coli-outbreak |
| Multi-state outbreak of E. coli O157 infections, November-December 2006 | Centers for Disease Control and Prevention |  | https://stacks.cdc.gov/view/cdc/25166/cdc_25166_DS1.pdf |
| MenuMasters 2013: Taco Bell | Nation's Restaurant News |  | https://www.nrn.com/food-trends/menumasters-2013-taco-bell |
| The taco that built 15,000 jobs | ABC News |  | https://abcnews.go.com/blogs/business/2013/03/the-taco-that-built-15000-jobs/ |
| Consumers to #WakeUpLiveMas as Taco Bell breakfast now available nationwide | Taco Bell (press release) |  | https://www.tacobell.com/news/consumers-to-wakeuplivemas-as-taco-bell-breakfast-now-available-nationwide |
| Chipotle turns to Taco Bell's 'Doritos Locos' chief as new CEO | Reuters (via Business Standard) |  | https://www.business-standard.com/article/reuters/chipotle-turns-to-taco-bell-s-doritos-locos-chief-as-new-ceo-118021400116_1.html |
| Chipotle looks to Taco Bell for next CEO | CBS News (AP) |  | https://www.cbsnews.com/colorado/news/chipotle-taco-bell-ceo |
| Chipotle poaches Taco Bell boss to be its new CEO | Fortune |  | https://fortune.com/2018/02/13/chipotle-ceo-taco-bell/ |

### BB018 Häagen-Dazs vs. Ben & Jerry's

| Source | Publisher | Reliability | Link |
|---|---|---|---|
| Häagen-Dazs | Wikipedia |  | https://en.wikipedia.org/wiki/H%C3%A4agen-Dazs |
| Reuben and Rose Mattus | Wikipedia |  | https://en.wikipedia.org/wiki/Reuben_and_Rose_Mattus |
| Häagen-Dazs doesn't come from where you think | HuffPost |  | https://www.huffpost.com/entry/haagen-dazs-comes-from_n_7266208 |
| Ben & Jerry's opens its first ice cream shop | History.com |  | https://www.history.com/this-day-in-history/may-5/ben-jerry-open-their-first-ice-cream-shop |
| Ben and Jerry's founders started out by taking a $5 ice cream class | CNBC |  | https://www.cnbc.com/2019/08/01/ben-and-jerrys-founders-started-out-by-taking-a-5-dollar-ice-cream-class.html |
| Business Wars (podcast) | Wondery |  | https://podcasts.apple.com/us/podcast/business-wars/id1335814741 |
| We all scream | Core77 (quoting The New York Times) |  | https://www.core77.com/posts/5097/We-All-Scream |
| Ben & Jerry's | Wikipedia |  | https://en.wikipedia.org/wiki/Ben_%26_Jerry%27s |
| 6 (almost) scandals from Ben & Jerry's history | Ben & Jerry's |  | https://www.benjerry.com/whats-new/2016/6-almost-scandals |
| How Ben & Jerry's iced an early rival to survive | Edward Lowe Foundation (citing Ben & Jerry's: The Inside Scoop) |  | https://edwardlowe.org/?p=10464 |
| Ben & Jerry's at 40 | TIME |  | https://time.com/5252406/ben-jerry-ice-cream-40/ |
| Ben & Jerry's board approves Unilever offer | Unilever PLC (regulatory announcement) |  | https://www.investegate.co.uk/announcement/rns/unilever--ulvr/offer-for-ben-jerry-s-/170607 |
| Unilever feasts on deals | CNNMoney |  | https://money.cnn.com/2000/04/12/europe/unilever/ |
| Häagen-Dazs sounds fancy; what does it really mean? | Mental Floss |  | https://www.mentalfloss.com/food/ice-cream/haagen-dazs-sounds-fancy-what-does-it-really-mean |
| It's Fairtrade Fortnight | Ben & Jerry's |  | https://www.benjerry.co.uk/whats-new/its-fairtrade-fortnight |
| Ben & Jerry's is going vegan | Fortune |  | https://fortune.com/2016/02/03/ben-jerrys-vegan/ |
| Halo Top Creamery is now the best-selling pint of ice cream in the U.S. | Dairy Foods |  | https://www.dairyfoods.com/articles/92387-halo-top-creamery-is-now-the-best-selling-pint-of-ice-cream-in-the-us |
| Nestlé sells U.S. ice cream business to joint venture in $4B deal | Food Dive |  | https://www.fooddive.com/news/nestle-sells-us-ice-cream-business-to-joint-venture-in-4b-deal/568904/ |

### BB019 The North Face vs. Patagonia

| Source | Publisher | Reliability | Link |
|---|---|---|---|
| The North Face | Wikipedia |  | https://en.wikipedia.org/wiki/The_North_Face |
| The North Face (history) | Wikiwand (Wikipedia) |  | https://www.wikiwand.com/en/articles/The_North_Face |
| The North Face, Inc. | Encyclopedia.com |  | https://www.encyclopedia.com/social-sciences-and-law/economics-business-and-labor/businesses-and-occupations/north-face-inc |
| Patagonia, Inc. | Wikipedia |  | https://en.wikipedia.org/wiki/Patagonia,_Inc. |
| Business Wars (podcast) | Wondery |  | https://podcasts.apple.com/us/podcast/business-wars/id1335814741 |
| A brief history of Patagonia | Grailed |  | https://www.grailed.com/drycleanonly/patagonia-history |
| Our history | Patagonia |  | https://www.patagonia.com.hk/pages/our-history |
| How we got here: organic cotton | Patagonia |  | https://www.patagonia.com/stories/planet/our-footprint/how-we-got-here-organic-cotton/story-97024.html |
| The North Face | Highsnobiety |  | https://highsnobiety.com/tag/the-north-face |
| The North Face Form S-1, 1996 | The North Face, Inc. (SEC filing) |  | https://www.sec.gov/Archives/edgar/data/0001013749/000091205796023876/0000912057-96-023876.txt |
| The North Face completes investigation by audit committee | The North Face, Inc. (SEC filing) |  | https://www.sec.gov/Archives/edgar/data/0001013749/000092962499000617/0000929624-99-000617.txt/seq-4 |
| VF completes acquisition of The North Face | VF Corporation (SEC filing) |  | https://www.sec.gov/Archives/edgar/data/0001013749/000095010300000651/0000950103-00-000651.txt/seq-2 |
| Scaling the peaks of profitability at The North Face | Marketplace |  | https://marketplace.org/2016/10/14/scaling-peaks-profitability-north-face |
| Don't Buy This Jacket, Black Friday and the New York Times | Patagonia |  | https://patagonia.com/stories/recycled-down/story-18615.html |
| Should you buy Patagonia's Black Friday ad? | Outside |  | https://www.outsideonline.com/outdoor-gear/gear-news/not-buyin-it/ |
| Patagonia's sustainability strategy: don't buy our products | IMD |  | https://www.imd.org/research-knowledge/sustainability/case-studies/patagonia-s-sustainability-strategy-don-t-buy-our-products/ |

### BB020 Kellogg's vs. General Mills vs. Post

| Source | Publisher | Reliability | Link |
|---|---|---|---|
| Post Cereal (The Early Years of American Ready to Eat Breakfast Cereal) | University of Southern California (Scalar project) |  | https://scalar.usc.edu/works/early-years-of-ready-to-eat-breakfast-cereal/post-cereal.11 |
| Grape-Nuts advertisement | University of Southern California (Scalar project) |  | https://scalar.usc.edu/works/early-years-of-ready-to-eat-breakfast-cereal/grape-nuts-advertisement |
| Kellogg's Granola and the Battle Creek Toasted Corn Flake Company | University of Southern California (Scalar project) |  | https://scalar.usc.edu/works/early-years-of-ready-to-eat-breakfast-cereal/media/kelloggs-granola |
| A better breakfast | National Geographic |  | https://www.nationalgeographic.com/culture/article/a-better-breakfast |
| Kellogg Company history | FundingUniverse (International Directory of Company Histories) |  | https://www.fundinguniverse.com/company-histories/kellogg-company-history/ |
| Business Wars (podcast) | Wondery |  | https://podcasts.apple.com/us/podcast/business-wars/id1335814741 |
| Wheaties | MNopedia (Minnesota Historical Society) |  | https://www.mnhs.org/mnopedia/search/index/thing/wheaties |
| 10 cereal facts that made breakfast history | General Mills |  | https://www.generalmills.com/news/stories/ten-cereal-facts-that-made-breakfast-history |
| General Mills | Wikipedia |  | https://en.wikipedia.org/wiki/General_Mills |
| General Mills, Inc. history | FundingUniverse (International Directory of Company Histories) |  | https://www.fundinguniverse.com/company-histories/general-mills-inc-history |
| Frosted Flakes | Wikipedia |  | https://en.wikipedia.org/wiki/Frosted_Flakes |
| Look who's turning the big 5-0 | Supermarket News |  | https://supermarketnews.com/grocery-operations/look-who-s-turning-the-big-5-0 |
| Cereal producers counterattack | The Christian Science Monitor |  | https://csmonitor.com/1980/0415/041506.html |
| Cereal companies move to kill 'shared monopoly' antitrust suit | Multinational Monitor |  | https://www.multinationalmonitor.org/hyper/issues/1981/08/cereal.html |
| US drops monopoly case against big cerealmakers | The Christian Science Monitor |  | https://m.csmonitor.com/1981/0911/091121.html |
| Cereal war escalates as General Mills trims prices | Associated Press (via The Spokesman-Review) |  | https://www.spokesman.com/stories/1996/jun/20/cereal-war-escalates-as-general-mills-trims/ |
| Honey, I cut the price | The Christian Science Monitor |  | https://csmonitor.com/1996/0418/18082.html |
| Kellogg follows Post with price cut | Associated Press (via The Spokesman-Review) |  | https://www.spokesman.com/stories/1996/jun/11/kellogg-follows-post-with-price-cut/ |
| Cereal siege | TIME |  | https://content.time.com/time/magazine/article/0,9171,984752,00.html |
| Box top bingo | Chief Marketer |  | https://www.chiefmarketer.com/box-top-bingo/ |
| Kellogg admitted second position on US cereal market behind General Mills | FoodNavigator |  | https://www.foodnavigator.com/Article/2001/02/22/Kellogg-admitted-second-position-on-US-cereal-market-behind-General-Mills |
| Kellogg Company Form 10-K for 2001 | Kellogg Company (SEC filing) |  | https://www.sec.gov/Archives/edgar/data/55067/000095012402000980/k67850e10-k.htm |
| Kellogg's turnaround | TIME |  | https://content.time.com/time/magazine/article/0,9171,1018099,00.html |

### BB021 Subway vs. Quiznos

| Source | Publisher | Reliability | Link |
|---|---|---|---|
| The Subway story | Subway |  | https://www.subway.com/en-gb/aboutus/history/ |
| Subway (restaurant chain) | Britannica Money |  | https://www.britannica.com/money/Subway-restaurant-chain |
| The Quiznos Master LLC (advertising history) | Encyclopedia.com (Encyclopedia of Major Marketing Campaigns) |  | https://encyclopedia.com/marketing/encyclopedias-almanacs-transcripts-and-maps/quiznos-master-llc |
| Business Wars (podcast) | Wondery |  | https://podcasts.apple.com/us/podcast/business-wars/id1335814741 |
| The Quizno's Corporation | Encyclopedia.com (International Directory of Company Histories) |  | https://www.encyclopedia.com/books/politics-and-business-magazines/quiznos-corporation |
| Some facts and figures about Quiznos chain | Deseret News |  | https://www.deseret.com/2007/7/29/20031902/some-facts-and-figures-about-quiznos-chain/ |
| Doctor's Associates Inc. (company history) | International Directory of Company Histories (via vLex) |  | https://law-journals-books.vlex.com/vid/doctor-s-associates-inc-51759425 |
| Subway restaurants now feature fresh toasted subs | Subway (press release) |  | https://www.pr.com/press-release/1118 |
| Sandwich market continues on hot roll | NBC News (Associated Press) |  | https://www.nbcnews.com/news/amp/wbna8789466 |
| Heat | Convenience Store News |  | https://csnews.com/heat |
| Subway history timeline | Subway |  | https://subway.com/en-ca/aboutus/history |
| Doctor's Associates Inc. v. QIP Holders LLC (ruling) | U.S. District Court, District of Connecticut |  | https://docs.justia.com/cases/federal/district-courts/connecticut/ctdce/3:2006cv01710/75766/271 |
| Parties settle Subway v. Quiznos litigation | Loeb & Loeb |  | https://www.loeb.com/en/insights/publications/2010/04/false-advertising-and-privacy-settlements |
| Quiznos aims 'Torpedo' ads at Subway market | Nation's Restaurant News |  | https://nrn.com/node/19200 |
| A brief history of Quiznos' collapse | Restaurant Business |  | https://www.restaurantbusinessonline.com/financing/brief-history-quiznos-collapse |
| Judge upholds settlement in Quiznos class action | Nation's Restaurant News |  | https://nrn.com/restaurant-franchising/judge-upholds-settlement-in-quiznos-class-action |
| Quiznos | Wikipedia |  | https://en.wikipedia.org/wiki/Quiznos |

### BB022 Levi's vs. Wrangler vs. Lee

| Source | Publisher | Reliability | Link |
|---|---|---|---|
| Levi's | Wikipedia |  | https://en.wikipedia.org/wiki/Levi%27s |
| Durable and enduring, blue jeans turn 150 | NPR |  | https://www.npr.org/2023/05/21/1177391804/blue-jeans-150-years-old |
| Levi Strauss & Co. | Encyclopedia.com (International Directory of Company Histories) |  | https://www.encyclopedia.com/books/politics-and-business-magazines/levi-strauss-co |
| Lee (brand) | Wikipedia |  | https://en.wikipedia.org/wiki/Lee_(jeans) |
| Harry David Lee | Wikipedia |  | https://en.wikipedia.org/wiki/Harry_David_Lee |
| Lee legendary fashion firsts | Lee |  | https://www.lee.com/legendary-firsts.html |
| Wrangler history timeline | Apparel Search |  | https://www.apparelsearch.com/names/w/wrangler/wrangler-history.html |
| Business Wars (podcast) | Wondery |  | https://podcasts.apple.com/us/podcast/business-wars/id1335814741 |
| Lee Apparel Company, Inc. history | FundingUniverse (International Directory of Company Histories) |  | https://www.fundinguniverse.com/company-histories/lee-apparel-company-inc-history/ |
| Lee celebrates 130 years | Textile World |  | https://www.textileworld.com/textile-world/knitting-apparel/2019/11/lee-celebrates-130-years/ |
| Our history | Wrangler |  | https://www.wrangler.com/history.html |
| Wrangler (brand) | Wikipedia |  | https://en.wikipedia.org/wiki/Wrangler_(brand) |
| From the archives: the story of Wrangler | Cowboys & Indians |  | https://www.cowboysindians.com/2022/09/from-the-archives-the-story-of-wrangler/ |
| Lee Apparel Company, Inc. | Encyclopedia.com (International Directory of Company Histories) |  | https://www.encyclopedia.com/books/politics-and-business-magazines/lee-apparel-company-inc |
| Lee Jeans history | Heddels |  | https://www.heddels.com/?p=7352 |
| 501 Blues: a look back at the Levi's ad campaign | Levi Strauss & Co. |  | https://www.levistrauss.com/2021/08/10/501-blues-a-look-back-at-the-levis-ad-campaign/ |
| History of Levi's 501 jeans | Levi Strauss & Co. |  | https://www.levistrauss.com/wp-content/uploads/2014/01/History-of-Levis-501-Jeans.pdf |
| The birth of Dockers khakis | Levi Strauss & Co. |  | https://www.levistrauss.com/2016/09/08/throwback-thursday-the-birth-of-dockers-khakis/ |
| Levi Strauss & Co. (marketing campaigns) | Encyclopedia.com (Encyclopedia of Major Marketing Campaigns) |  | https://encyclopedia.com/economics/economics-magazines/levi-strauss-co |
| Levi Strauss & Co. | The Motley Fool |  | https://g.foolcdn.com/specials/1999/sp990623ipo5.htm |
| Levi plants | NPR |  | https://www.npr.org/1997/11/03/1037631/levi-plants |
| News in brief | The Christian Science Monitor |  | https://csmonitor.com/1999/0223/p24s4.html |
| All in the jeans | Slate (The Motley Fool) |  | https://slate.com/business/1997/12/all-in-the-jeans.html |
| Buddy Lee | Wikipedia |  | https://en.wikipedia.org/wiki/Buddy_Lee |
| Looking back at Buddy Lee's 'Man of Action' campaign | Advertising Week 360 |  | https://advertisingweek.com/aw360/news/looking-back-at-buddy-lees-blockbuster-man-of-action-ad-campaign/20424/ |

### BB023 Estée Lauder vs. L'Oréal

| Source | Publisher | Reliability | Link |
|---|---|---|---|
| Our heritage | The Estée Lauder Companies |  | https://www.elcompanies.com/en/who-we-are/our-heritage |
| Estée Lauder (biography) | Britannica Money |  | https://www.britannica.com/money/Estee-Lauder |
| Estée Lauder | Biography.com |  | https://www.biography.com/business-figure/estee-lauder |
| 2024 universal registration document (history) | L'Oréal |  | https://www.loreal-finance.com/eng/2024-universal-registration-document/en/article/16/ |
| L'Oréal | Britannica Money |  | https://britannica.com/topic/LOreal |
| Business Wars (podcast) | Wondery |  | https://podcasts.apple.com/us/podcast/business-wars/id1335814741 |
| L'Oréal SA | Encyclopedia.com (International Directory of Company Histories) |  | https://encyclopedia.com/books/politics-and-business-magazines/loreal-sa |
| L'Oréal | Wikipedia |  | https://en.wikipedia.org/wiki/L%27Or%C3%A9al |
| Our history | L'Oréal Paris |  | https://www.loreal-paris.co.uk/our-history |
| The Estée Lauder Companies | Wikipedia |  | https://en.wikipedia.org/wiki/Est%C3%A9e_Lauder_Companies |
| Estée Lauder: a brand-building playbook | The Fashion Law |  | https://www.thefashionlaw.com/?p=104553 |
| L'Oréal's beauty secret: buying other brands | Fortune |  | https://fortune.com/2017/03/15/loreal-mergers-acquisitions/ |
| Active M&A in the beauty space | Coresight Research |  | https://research-stg.coresight.com/research/deep-dive-active-ma-in-the-beauty-space-fuels-future-growth |
| Estée Lauder vs. L'Oréal: who's winning beauty's arms race? | The Business of Fashion |  | https://www.businessoffashion.com/articles/beauty/estee-lauder-vs-loreal-whos-winning-beautys-arms-race |
| Why Estée Lauder is buying this cosmetics brand for $1.45 billion | Fortune (Reuters) |  | https://fortune.com/2016/11/15/estee-lauder-too-faced-deal/ |
| Estée Lauder Form 10-Q, quarter ended December 2016 | The Estée Lauder Companies (SEC filing) |  | https://www.sec.gov/Archives/edgar/data/0001001250/000110465917006054/Financial_Report.xlsx |

### BB024 Louis Vuitton vs. Gucci

| Source | Publisher | Reliability | Link |
|---|---|---|---|
| Louis Vuitton (biography) | Britannica |  | https://www.britannica.com/biography/Louis-Vuitton-designer |
| Louis Vuitton | Wikipedia |  | https://en.wikipedia.org/wiki/Louis_Vuitton |
| Louis Vuitton: brand history | Umbrex |  | https://umbrex.com/resources/fashion-brand-profiles/louis-vuitton/ |
| Gucci | Wikipedia |  | https://en.wikipedia.org/wiki/Gucci |
| Business Wars (podcast) | Wondery |  | https://podcasts.apple.com/us/podcast/business-wars/id1335814741 |
| Gucci | Britannica |  | https://www.britannica.com/topic/Gucci |
| What is the history of Gucci? | 1stDibs |  | https://www.1stdibs.com/answers/what-is-the-history-of-gucci |
| Gucci | The Museum at FIT |  | https://fashionmuseum.fitnyc.edu/people/3100/gucci |
| Louis Vuitton | Highsnobiety |  | https://www.highsnobiety.com/p/louis-vuitton-sneaker-trunk |
| The House of Gucci: a complete history and timeline | Yahoo News (W magazine) |  | https://news.yahoo.com/house-gucci-complete-history-timeline-153009308.html |
| The battle for Gucci: a corporate war like no other | The Fashion Law |  | https://www.thefashionlaw.com/case-study-the-battle-for-the-gucci-group-page/ |
| Kering's rise to power: the epic battle for Gucci | Quartr |  | https://quartr.com/insights/company-research/kerings-rise-to-power-the-epic-battle-for-gucci |
| The battle for the Gucci Group: a hostile takeover and a poison pill | The Fashion Law |  | https://www.thefashionlaw.com/the-battle-for-the-gucci-group-a-hostile-takeover-and-a-poison-pill/ |
| Gucci war comes to an end | CNNMoney |  | https://money.cnn.com/2001/09/10/europe/gucci/ |
| Court renews Gucci tussle | CNNMoney |  | https://money.cnn.com/2000/09/27/europe/gucci/ |
| LVMH settles bitter Gucci dispute with rival | The Irish Times |  | https://www.irishtimes.com/news/lvmh-settles-bitter-gucci-dispute-with-rival-1.396058 |

### BB025 Wingstop vs. Buffalo Wild Wings

| Source | Publisher | Reliability | Link |
|---|---|---|---|
| Buffalo Wild Wings | Wikipedia |  | https://en.wikipedia.org/wiki/Buffalo_Wild_Wings |
| Buffalo Wild Wings through the years | Star Tribune |  | https://www.startribune.com/buffalo-wild-wings-through-the-years/460690703 |
| Buffalo Wild Wings ends dramatic year with $2.9 billion sale to Arby's owner | Star Tribune |  | https://www.startribune.com/buffalo-wild-wings-ends-dramatic-year-with-2-9-billion-sale-to-arby-s-owner/460505133 |
| Wingstop | Wikipedia |  | https://en.wikipedia.org/wiki/Wingstop |
| Business Wars (podcast) | Wondery |  | https://podcasts.apple.com/us/podcast/business-wars/id1335814741 |
| Arby's to buy Buffalo Wild Wings in $2.9B deal | QSR Magazine |  | https://www.qsrmagazine.com/uncategorized/arbys-buy-buffalo-wild-wings-29b-deal/ |
| At 25, Wingstop has no plans to slow down | Nation's Restaurant News |  | https://www.nrn.com/fast-casual/at-25-wingstop-has-no-plans-to-slow-down |
| Arby's and Buffalo Wild Wings announce definitive merger agreement | Buffalo Wild Wings, Inc. (SEC filing) |  | https://www.sec.gov/Archives/edgar/data/0001062449/000119312517353676/d501057dex991.htm |
| Wingstop fiscal 2018 results | Nation's Restaurant News |  | https://nrn.com/node/387019 |
| Wing night specials scarce as restaurants face tight supply | Associated Press (via Yahoo News) |  | https://news.yahoo.com/wing-night-specials-scarce-restaurants-093000282.html |
| Wingstop, pressured by chicken crunch, starts Thighstop brand | Bloomberg (via WealthManagement.com) |  | https://www.wealthmanagement.com/real-estate/wingstop-pressured-by-chicken-crunch-starts-thighstop-brand |
| Wingstop says the cost of chicken wings soared 40% in the past year | Business Insider |  | https://businessinsider.nl/wingstop-says-the-cost-of-chicken-wings-soared-40-in-the-past-year/ |

### Phase 2 caveats

- Starting sizes are calibrated so both sides are playable; true relative sizes are in the round records and scenario notes.
- Founding-era scenarios (Wrangler before 1947, Gucci before 1921, Wingstop before 1994, Quiznos before 1981, Ben & Jerry's before 1978, Patagonia before 1973, General Mills before 1924, Estée Lauder before 1946) play the founders' plans or a parent company, labeled in each scenario.
- After 1986 Wrangler and Lee shared an owner (VF Corporation) but competed as separate brands; BB022 treats them as separate companies.
- In BB024-S05 the Louis Vuitton side plays its parent group, LVMH.
- Low-reliability sources are used only for minor details: Wrangler's 1904 roots (Apparel Search), James Dean and Lee Riders (Heddels), Gucci's New York opening (1stDibs), Vuitton's 1858 trunk date (Umbrex), Patagonia's 1985 fabrics and 1991 layoffs (Grailed, corroborated by Patagonia for the layoffs).
- Contested points are shown to players in each scenario: Halo Top's ranking was its own announcement; Quiznos denied franchisee claims; analysts disagreed on the 1996 cereal cuts; LVMH denied a creeping takeover of Gucci.

## Phase 3 campaigns BB026 to BB040: Disrupt or Be Disrupted (2026-12-09)

Each campaign is five 3-round scenarios. Every round's historical record cites sources listed in that scenario. Reliability is the builder's rating (high: primary filings, company records, major news; medium: reference works and trade press; low: secondary blogs and aggregators, used only for minor details). Business Wars is a discovery source only. BB029, BB035, BB037, BB038, BB039 and BB040 stop at the last sourced, dated event (between April and December 2025); anything later is labeled open. Human fact-check is still pending for all fifteen.

### BB026 Xbox vs. PlayStation

| Source | Publisher | Reliability | Link |
|---|---|---|---|
| Xbox (console) | Wikipedia | medium | https://en.wikipedia.org/wiki/Xbox_(console) |
| Sony Interactive Entertainment | Wikipedia | medium | https://en.wikipedia.org/wiki/Sony_Interactive_Entertainment |
| Sony sells 70 million PlayStation 3 consoles over six rollercoaster years | Network World (IDG News) | high | https://www.networkworld.com/article/666259/data-center-sony-sells-70-million-playstation-3-consoles-over-six-rollercoaster-years.html |
| Xbox at 25: how Microsoft muscled its way into console gaming | The National | high | https://www.thenationalnews.com/arts-culture/2026/08/16/xbox-at-25-how-microsoft-muscled-its-way-into-console-gaming-and-changed-the-industry/ |
| The making of the Xbox (part 2) | GamesBeat (VentureBeat) | high | https://gamesbeat.com/?p=18691 |
| Business Wars (podcast) | Wondery | low | https://podcasts.apple.com/us/podcast/business-wars/id1335814741 |
| 20 years of Xbox 360 | heise online | high | https://heise.de/-11088392 |
| The Red Ring of Death: how a billion-dollar reboot changed Xbox forever | Inverse | medium | https://inverse.com/gaming/red-ring-of-death-xbox-360-history |
| Wireless PlayStation 3 due in November with hefty price tag | Network World (IDG News) | high | https://www.networkworld.com/article/850317/wireless-playstation-3-due-in-november-with-hefty-price-tag.html |
| Why was the PS3 $599 at launch? | Obsolete Sony (citing iSuppli) | low | https://obsoletesony.substack.com/p/ps3-599-launch-price |
| Seventh generation of video game consoles | Wikipedia | medium | https://en.wikipedia.org/wiki/Seventh_generation_of_video_game_consoles |
| 2011 PlayStation Network outage | Wikipedia | medium | https://en.wikipedia.org/wiki/2011_PlayStation_Network_outage |
| Sony wins opening skirmish in new-gen console war | AFP (via Phys.org) | high | https://phys.org/news/2013-06-sony-skirmish-new-gen-console-war.pdf |
| How PlayStation won the console wars in 2013 | Inverse | medium | https://www.inverse.com/gaming/ps4-anniversary-10-years |
| 10 years ago, PlayStation's marketing team won two consecutive console generations | TweakTown | medium | https://www.tweaktown.com/news/91810/10-years-ago-playstations-marketing-team-won-two-consecutive-console-generations/index.html |
| Microsoft Gaming | Wikipedia | medium | https://en.wikipedia.org/wiki/Microsoft_Gaming |
| Acquisition of Activision Blizzard by Microsoft | Wikipedia | medium | https://en.wikipedia.org/wiki/Acquisition_of_Activision_Blizzard_by_Microsoft |
| Sony buys Halo-creator Bungie as video game wars go next level | Fortune | high | https://fortune.com/2022/01/31/bungie-studios-sony-playstation/ |
| Sony to buy Bungie, developer of the original Halo games, for $3.6 billion | The Week | medium | https://theweek.com/news/1009611/sony-to-buy-bungie-developer-of-the-original-halo-games-for-36-billion |

### BB027 Uber vs. Lyft

| Source | Publisher | Reliability | Link |
|---|---|---|---|
| Uber | Wikipedia | medium | https://en.wikipedia.org/wiki/Uber |
| Timeline of Uber | Wikipedia | medium | https://en.wikipedia.org/wiki/Timeline_of_Uber |
| Uber | Britannica | high | https://www.britannica.com/topic/Uber |
| Lyft | Wikipedia | medium | https://en.wikipedia.org/wiki/Lyft |
| Zimride's founders and the birth of Lyft | TechCrunch | high | https://techcrunch.com/?p=1016560 |
| Business Wars (podcast) | Wondery | low | https://podcasts.apple.com/us/podcast/business-wars/id1335814741 |
| Uber's scandals, blunders and PR disasters: the full list | The Irish Times | high | https://www.irishtimes.com/business/technology/uber-s-scandals-blunders-and-pr-disasters-the-full-list-1.3127676 |
| Collision course: Uber's terrible 2017 | Alternet (The Guardian) | medium | https://www.alternet.org/author/sam-morris- |
| Uber's terrible, horrible, no good, bad year | The Next Web | medium | https://thenextweb.com/news/ubers-terrible-horrible-no-good-bad-year |
| What Travis Kalanick's resignation means for Uber, Lyft and you | Fortune | high | https://fortune.com/2017/06/21/uber-ceo-travis-kalanick-resignation-meaning/ |
| Investors hitch a ride on Lyft's IPO at $72 a share | Associated Press | high | https://komonews.com/news/nation-world/investors-hitch-a-ride-on-lyfts-ipo-at-72-a-share |
| Lyft prices IPO at $72 a share, valuing company at $24 billion | Fortune | high | https://fortune.com/2019/03/28/lyft-ipo-price-valuation/ |
| Uber (company) | EBSCO Research Starters | medium | https://www.ebsco.com/research-starters/business-and-management/uber-company |
| Best stock to buy right now: Uber vs. Lyft | The Motley Fool | medium | https://www.fool.com/investing/2024/12/30/best-stock-to-buy-right-now-uber-vs-lyft |
| Uber, Lyft spend big, win in California vote about drivers | Associated Press (via PBS NewsHour) | high | https://www.pbs.org/newshour/politics/uber-lyft-spend-big-win-in-california-vote-about-drivers |
| Lyft takes a back seat to Uber | Voronoi | low | https://www.voronoiapp.com/markets/Lyft-Takes-a-Back-Seat-to-Uber--861 |

### BB028 Facebook vs. Snapchat

| Source | Publisher | Reliability | Link |
|---|---|---|---|
| Timeline of Snapchat | Wikipedia | medium | https://en.wikipedia.org/wiki/Timeline_of_Snapchat |
| Snapchat: an abridged history | Fortune | high | https://fortune.com/2017/02/04/snapchat-abridged-history |
| The history of Snap, Inc. | Market Realist | medium | https://marketrealist.com/p/snapchat-history-timeline |
| A decade of Snapchat | Social Samosa | low | https://www.socialsamosa.com/2019/12/decade-samosa-snapchat-history-updates-journey |
| Facebook's clones attack Snapchat | Bloomberg | high | https://www.bloomberg.com/graphics/2017-snapchats-copycats/ |
| Why would Facebook bid $3 billion on Snapchat? | TheJournal.ie | medium | https://thejournal.ie/snapchat-facebook-bid-explain-1174796-Nov2013 |
| Business Wars (podcast) | Wondery | low | https://podcasts.apple.com/us/podcast/business-wars/id1335814741 |
| Instagram Stories hits 200M users, surpassing Snapchat | TechCrunch | high | https://techcrunch.com/?p=1476471 |
| Snapchat survives | TechCrunch | high | https://techcrunch.com/2017/05/09/snapchat-survives/amp |
| Snap shares can't stand the pressure from Instagram Stories | Reuters (via Fortune) | high | https://fortune.com/2017/04/13/snap-shares-instagram-stories/ |
| Instagram Stories at one | TechCrunch | high | https://techcrunch.com/2017/08/02/instagram-stories-anniversary/amp |
| Snapchat's Kylie Jenner problem | CNN Money | high | https://money.cnn.com/2018/02/23/technology/snapchat-kylie-jenner/index.html |
| Why Snap shares got clobbered today | The Motley Fool (via Yahoo Finance) | medium | https://au.finance.yahoo.com/news/why-snap-shares-got-clobbered-202213327.html |
| Study: Snapchat sees precipitous drop in millennial user sentiment | Marketing Dive | medium | https://www.marketingdive.com/news/study-snapchat-sees-precipitous-drop-in-millennial-user-sentiment/523326/ |

### BB029 TikTok vs. Instagram

| Source | Publisher | Reliability | Link |
|---|---|---|---|
| Facebook to acquire Instagram | Facebook (press release) | high | https://about.fb.com/news/2012/04/facebook-to-acquire-instagram/ |
| Facebook bought Instagram because it was scared of Twitter and Google | CNBC | high | https://www.cnbc.com/2019/09/24/facebook-bought-instagram-because-it-was-scared-of-twitter-and-google.html |
| Musical.ly | Wikipedia | medium | https://en.wikipedia.org/wiki/Musical.ly |
| TikTok timeline | dot.la | medium | https://dot.la/tag/huawei |
| Douyin | Wikipedia | medium | https://en.wikipedia.org/wiki/Douyin |
| Business Wars (podcast) | Wondery | low | https://podcasts.apple.com/us/podcast/business-wars/id1335814741 |
| TikTok says 1 billion people use the app each month | CNBC | high | https://www.cnbc.com/2021/09/27/tiktok-reaches-1-billion-monthly-users.html |
| TikTok claims the app now tops 1 billion monthly active users | Variety (via Yahoo) | medium | https://www.yahoo.com/now/tiktok-claims-app-now-tops-143907229.html |
| Lasso (video sharing app) | Wikipedia | medium | https://en.wikipedia.org/wiki/Lasso_(video_sharing_app) |
| TikTok reached 1 billion monthly active users | TechCrunch | high | https://techcrunch.com/2021/09/27/tiktok-reached-1-billion-monthly-active-users |
| TikTok reaches 1 billion monthly users worldwide | GSMArena | medium | https://m.gsmarena.com/tiktok_reaches_1_billion_monthly_users_worldwide-news-51154.php |
| TikTok had an incredibly wild whirlwind of a weekend | CNN (via KVIA) | high | https://kvia.com/news/business-technology/cnn-business-consumer/2025/01/21/tiktok-had-an-incredibly-wild-whirlwind-of-a-weekend/ |
| Instagram | Britannica Money | high | https://www.britannica.com/money/Instagram |
| TikTok | Wikipedia | medium | https://en.wikipedia.org/wiki/TikTok |
| TikTok debate | Britannica ProCon | high | https://britannica.com/procon/TikTok-debate/Discussion-Questions |
| President Trump's executive order halts TikTok ban | Holland & Knight | high | https://www.hklaw.com/en/insights/publications/2025/01/president-trumps-executive-order-halts-tiktok-ban |

### BB030 Netscape vs. Microsoft

| Source | Publisher | Reliability | Link |
|---|---|---|---|
| Release of Netscape Navigator 1.0 | EBSCO Research Starters | medium | https://ebsco.com/research-starters/computer-science/release-netscape-navigator-10 |
| How Netscape Navigator won and then lost the World Wide Web | Popular Mechanics (via Yahoo) | medium | https://news.yahoo.com/netscape-navigator-won-then-lost-143000538.html |
| What the Internet was like in 1995 | Cybercultural | medium | https://cybercultural.com/p/internet-1995/ |
| How Netscape lit the web on fire | ZME Science | medium | https://www.zmescience.com/tech/how-netscape-lit-the-web-on-fire-and-then-watched-the-house-burn-down |
| Netscape: remembering the internet's Big Bang, 30 years later | The Hill (via AOL) | medium | https://www.aol.com/news/opinion-netscape-remembering-internet-big-140000148.html |
| Plaintiffs' proposed findings: the success of Microsoft's effort | U.S. Department of Justice (court filing) | high | https://www.justice.gov/sites/default/files/atr/legacy/2006/04/11/v-h.pdf |
| Browser wars | Computer History Museum | high | https://www.computerhistory.org/revolution/the-web/20/389 |
| Business Wars (podcast) | Wondery | low | https://podcasts.apple.com/us/podcast/business-wars/id1335814741 |
| The browser wars | TechSpot | medium | https://www.techspot.com/review/2077-best-video-converters/ |
| The history of the browser wars | The History of the Web | medium | https://thehistoryoftheweb.com/Browser-Wars/ |
| Microsoft, DOJ timeline | CNNMoney | high | https://money.cnn.com/1999/02/16/technology/microsoft_chronology/ |
| Key dates in Microsoft case | Associated Press (via Fox News) | high | https://www.foxnews.com/story/key-dates-in-microsoft-case.amp |
| 1998: the open web with Mozilla | Cybercultural | medium | https://cybercultural.com/p/1998-mozilla-w3c-dom-wasp/ |
| eWEEK 30: Netscape Navigator browser introduces millions to web surfing | eWEEK | high | https://www.eweek.com/enterprise-apps/eweek-30-netscape-navigator-browser-introduces-millions-to-web-surfing/ |
| Justice Department files antitrust suit against Microsoft | U.S. Department of Justice | high | https://www.justice.gov/archive/atr/public/press_releases/1998/1764.htm |
| Microsoft will vigorously defend principle of innovation | Microsoft (press release) | high | https://news.microsoft.com/1998/05/18/microsoft-will-vigorously-defend-principle-of-innovation/ |
| Microsoft antitrust case timeline | The Daily Herald (Everett) | high | https://heraldnet.com/business/microsoft-antitrust-case-timeline |
| Netscape takes aim at Microsoft | InternetNews | medium | https://www.internetnews.com/it-management/netscape-takes-aim-at-microsoft |

### BB031 eBay vs. PayPal

| Source | Publisher | Reliability | Link |
|---|---|---|---|
| eBay | EBSCO Research Starters | medium | https://www.ebsco.com/research-starters/business-and-management/ebay/ |
| eBay at 20 | eBay Inc. | high | https://www.ebayinc.com/ebay20/ |
| Timeline of PayPal | Wikipedia | medium | https://en.wikipedia.org/wiki/Timeline_of_PayPal |
| PayPal Inc. history | FundingUniverse (International Directory of Company Histories) | medium | https://www.fundinguniverse.com/company-histories/paypal-inc-history/ |
| The past, present and future of PayPal | Plaid | medium | https://fin.plaid.com/articles/the-past-present-and-future-of-paypal |
| Business Wars (podcast) | Wondery | low | https://podcasts.apple.com/us/podcast/business-wars/id1335814741 |
| PayPal | Britannica Money | high | https://www.britannica.com/money/PayPal |
| Throwback Thursday: PayPal's biggest days in history | PYMNTS | medium | https://www.pymnts.com/in-depth/2015/throwback-thursday-paypals-biggest-days-in-history/ |
| PayPal | Wikipedia | medium | https://en.wikipedia.org/wiki/PayPal |
| eBay to acquire PayPal (Form 8-K exhibit) | eBay Inc. (SEC filing) | high | https://www.sec.gov/Archives/edgar/data/0001065088/000089161802003151/f82834exv99w3.txt |
| PayPal makes big splash on first day of trading after eBay spinoff | Fortune | high | https://fortune.com/2015/07/20/paypal-ebay-split-valuation/ |
| The times PayPal and eBay disagreed | American Banker | high | https://www.americanbanker.com/payments/list/6-times-paypal-and-ebay-butted-heads |
| eBay-PayPal breakup set for July | AFP (via Phys.org) | high | https://phys.org/news/2015-06-ebay-paypal-breakup-july.pdf |
| eBay to intermediate payments on its marketplace platform | eBay Inc. | high | https://www.ebayinc.com/stories/news/13118 |
| eBay to replace PayPal with Adyen | MacRumors | medium | https://www.macrumors.com/2018/02/01/ebay-replace-paypal-with-adyen/ |
| eBay to replace PayPal with Adyen: what it means for you | Which? | high | https://www.which.co.uk/news/2018/02/ebay-to-replace-paypal-with-adyen-what-it-means-for-you/ |
| eBay dumps PayPal after 15 years together | IT Pro | medium | https://www.itpro.com/uk/business-strategy/30439/ebay-dumps-paypal-after-15-years-together |

### BB032 Napster vs. The Major Labels

| Source | Publisher | Reliability | Link |
|---|---|---|---|
| Napster is released | EBSCO Research Starters | medium | https://ebsco.com/research-starters/computer-science/napster-released |
| Napster | Wikipedia | medium | https://en.wikipedia.org/wiki/Napster |
| Napster facts | Mental Floss | medium | https://www.mentalfloss.com/culture/internet/napster-facts |
| It's been 25 years since Napster launched | Associated Press (via Yahoo) | high | https://ca.news.yahoo.com/25-years-since-napster-launched-100154339.html |
| Business Wars (podcast) | Wondery | low | https://podcasts.apple.com/us/podcast/business-wars/id1335814741 |
| Napster | Encyclopedia.com | medium | https://www.encyclopedia.com/economics/encyclopedias-almanacs-transcripts-and-maps/napster |
| Metallica v. Napster, Inc. | Wikipedia | medium | https://en.wikipedia.org/wiki/Metallica_v._Napster,_Inc. |
| The death spiral of Napster begins | History.com | medium | https://www.history.com/this-day-in-history/March-6/the-death-spiral-of-napster-begins |
| Napster (archived) | University of North Texas web archive (Wikipedia) | medium | https://webarchive.library.unt.edu/web/20160706103509/https://en.wikipedia.org/wiki/Napster |
| Napster was forced to shut down by court order 25 years ago | AOL | medium | https://www.aol.com/articles/napster-forced-shut-down-court-195007783.html |
| The rise and fall of Napster | Rochester Institute of Technology (student project) | low | https://www.csh.rit.edu/~emaxsaun/misc/finalproject/risefall.html |
| Napster at 25 | Associated Press (via The Spectrum) | high | https://pressreader.com/usa/the-spectrum-daily-news/20240605/281552296001332 |
| Napster (Wikipedia selection) | EPFL (Wikipedia for Schools archive) | medium | https://dlab.epfl.ch/wikispeedia/wpcd/wp/n/Napster.htm |
| Napster officially done | Rolling Stone | high | https://www.rollingstone.com/music/music-news/napster-officially-done-250572/ |
| Apple launches the iTunes Music Store | Apple (press release) | high | https://www.apple.com/au/newsroom/2003/04/28Apple-Launches-the-iTunes-Music-Store |
| iTunes' 10th anniversary | Rolling Stone | high | https://www.rollingstone.com/culture/culture-news/itunes-10th-anniversary-how-steve-jobs-turned-the-industry-upside-down-68985/ |
| Pay for play | University of Oregon (open textbook) | medium | https://opentext.uoregon.edu/payforplay/?p=52 |
| After Napster, the music industry winds up humming | CBS News | high | https://www.cbsnews.com/news/after-napster-the-music-industry-winds-up-humming |
| The U.S. music industry made more money from streaming than CD sales last year | The Week | medium | https://theweek.com/speedreads/545137/music-industry-made-more-money-from-online-streaming-than-cd-sales-last-year |

### BB033 IBM vs. UNIVAC

| Source | Publisher | Reliability | Link |
|---|---|---|---|
| UNIVAC I | Wikipedia | medium | https://en.wikipedia.org/wiki/UNIVAC_I |
| UNIVAC | Wikipedia | medium | https://en.wikipedia.org/wiki/UNIVAC |
| UNIVAC I becomes the first commercial electronic computer | EBSCO Research Starters | medium | https://www.ebsco.com/research-starters/history/univac-i-becomes-first-commercial-electronic-computer |
| Business Wars (podcast) | Wondery | low | https://podcasts.apple.com/us/podcast/business-wars/id1335814741 |
| Key events in the development of the UNIVAC | HistoryofInformation.com | medium | https://historyofinformation.com/detail.php?entryid=839 |
| The entrance of IBM, 1952 | History of Computer Communications | medium | https://historyofcomputercommunications.info/section/2.16/The-Entrance-of-IBM-1952/ |
| Post-war computing (lecture slides) | Carnegie Mellon University | medium | https://www.cs.cmu.edu/~15292/assets/slides/06-PostWarComputing.pdf |
| The IBM 650 | IBM | high | https://www.ibm.com/history/650 |
| Early popular computers, 1950-1970 | Engineering and Technology History Wiki (IEEE) | high | https://ethw.org/Early_Popular_Computers%2C_1950_-_1970 |
| IBM in the computer era | Minnesota Computing History | medium | https://mncomputinghistory.com/ibm-in-the-computer-era/ |
| IBM enters electronic computing (lecture notes) | Memorial University of Newfoundland | medium | https://www.cs.mun.ca/~harold/Courses/Old/CS1400.W16/Diary/part3.pdf |
| The IBM System/360 | IBM | high | https://www.ibm.com/history/system-360 |
| Building the System/360 mainframe nearly destroyed IBM | IEEE Spectrum | high | https://spectrum.ieee.org/building-the-system360-mainframe-nearly-destroyed-ibm |
| Fifty years on, a mainframer remembers | InfoWorld | high | https://www.infoworld.com/article/2610683/mainframes/fifty-years-on--mainframer-remembers--a-fantastic-time-to-be-an-engineer-.html |
| UNIVAC | University of Zagreb (course page) | low | https://web.math.pmf.unizg.hr/~nela/prteme/Univac |
| BUNCH | Wikipedia | medium | https://en.wikipedia.org/wiki/BUNCH |
| Unisys Corporation logo | Computer History Museum | high | https://www.computerhistory.org/revolution/early-computer-companies/5/106/458 |

### BB034 Tesla vs. Detroit

| Source | Publisher | Reliability | Link |
|---|---|---|---|
| Tesla's history | Quartz | medium | https://qz.com/tesla-elon-musk-ev-auto-industry-history-1851366760/slides/3 |
| History of Tesla, Inc. | Wikipedia | medium | https://en.wikipedia.org/wiki/History_of_Tesla,_Inc. |
| Tesla gets loan approval from US Department of Energy | Tesla (press release) | high | https://ir.tesla.com/press-release/tesla-gets-loan-approval-us-department-energy |
| Business Wars (podcast) | Wondery | low | https://podcasts.apple.com/us/podcast/business-wars/id1335814741 |
| Key events in the history of Tesla Motors | Associated Press (via Yahoo) | high | https://www.yahoo.com/news/key-events-history-tesla-motors-224901012.html |
| Tesla is a new kind of car company, sort of | Reuters (via NBC News) | high | https://www.nbcnews.com/id/wbna37983906 |
| Tesla, Inc. | Wikipedia | medium | https://en.wikipedia.org/wiki/Tesla,_Inc. |
| Tesla Model S | Wikipedia | medium | https://en.wikipedia.org/wiki/Tesla_Model_S |
| Tesla Model 3 reservations timeline | Electrek | medium | https://electrek.co/2016/04/03/tesla-model-3-reservations-timeline/ |
| GM delivers its first new electric cars in Tesla's backyard | CNNMoney | high | https://money.cnn.com/2016/12/13/technology/chevy-bolt-tesla-launch/ |
| GM's Chevy Bolt just officially beat Tesla to market | The Motley Fool | medium | https://www.fool.com/investing/2016/12/14/general-motors-chevy-bolt-just-officially-beat-tes.aspx |
| Riding hopes for Model 3, Tesla overtakes Ford in market value | NPR (via KCUR) | high | https://www.kcur.org/2017-04-04/riding-hopes-for-model-3-tesla-overtakes-ford-in-market-value |
| Tesla overtakes GM as America's most valuable automaker | Reuters (via Fortune) | high | https://fortune.com/2017/04/10/tesla-gm-market-value-stock/ |
| Tesla Model 3 | Wikipedia | medium | https://en.wikipedia.org/wiki/Tesla_Model_3 |
| Ford's Model e losses | Detroit Free Press (via ArcaMax) | medium | https://www.arcamax.com/homeandleisure/automotive/automotivenews/s-3188028-p3 |
| Inside America's electric vehicle whiplash | Axios | high | https://www.axios.com/2024/01/19/ev-cars-ford-lightning-gm-chevy-blazer-cuts |
| GM slow-rolls its all-EV aspirations | E&E News | high | https://www.eenews.net/articles/gm-slow-rolls-its-all-ev-aspirations/ |

### BB035 SpaceX vs. Blue Origin

| Source | Publisher | Reliability | Link |
|---|---|---|---|
| Blue Origin, NASA, and New Space (A) | Harvard Business School case | high | https://economicsofspace.hbs.harvard.edu/resource/view-blue-origin |
| What is Blue Origin? | TechTarget | medium | https://whatis.techtarget.com/definition/Blue-Origin |
| SpaceX | Wikipedia | medium | https://en.wikipedia.org/wiki/SpaceX |
| How SpaceX became NASA's go-to ride into orbit | National Geographic | high | https://www.nationalgeographic.com/science/article/how-spacex-became-nasas-go-to-ride-orbit |
| SpaceX and commercial resupply | University of Illinois Business Law Journal | medium | https://publish.illinois.edu/illinoisblj/?p=3381559 |
| Timeline: SpaceX's steps to human spaceflight | Aviation Week | high | https://aviationweek.com/space/timeline-spacexs-steps-human-spaceflight-0 |
| Business Wars (podcast) | Wondery | low | https://podcasts.apple.com/us/podcast/business-wars/id1335814741 |
| Blue Origin makes historic reusable rocket landing | Space.com | high | https://www.space.com/31202-blue-origin-historic-private-rocket-landing.html |
| Bezos's Blue Origin success | Fortune | high | https://fortune.com/2016/04/02/bezos-blue-origin-success/ |
| Bezos tweet to Musk over SpaceX landing | KitGuru | medium | https://www.kitguru.net/channel/generaltech/jon-martindale/amazons-bezos-sends-snarky-tweet-to-musk-over-space-x-landing/ |
| Bezos jabs SpaceX after landing | TechCrunch | high | https://techcrunch.com/?p=1254643 |
| Used SpaceX rocket launches satellite then lands in historic first reflight | Scientific American (Space.com) | high | https://www.scientificamerican.com/article/used-spacex-rocket-launches-satellite-then-lands-in-historic-1st-reflight/ |
| The 20 most memorable SpaceX missions | Space.com | high | https://www.space.com/spacex-most-memorable-missions-photos |
| Blue Origin protests NASA's Moon lander contract with SpaceX | Axios | high | https://www.axios.com/2021/04/27/blue-origin-nasa-spacex-moon-lander-contract |
| GAO denies Blue Origin's protest | GeekWire (via Yahoo) | high | https://news.yahoo.com/gao-denies-blue-origin-protest-185057866.html |
| Blue Origin Federation v. United States | Wikipedia | medium | https://en.wikipedia.org/wiki/Blue_Origin_v._United_States_%26_Space_Exploration_Technologies_Corp. |
| Blue Origin | Wikipedia | medium | https://en.wikipedia.org/wiki/Blue_Origin |
| NASA picks Blue Origin to build lunar landers | Associated Press (via PBS) | high | https://www.pbs.org/newshour/science/nasa-picks-bezos-blue-origin-to-build-lunar-landers-for-moonwalkers |
| NASA awards Blue Origin $3.4 billion Artemis moon lander contract | Spaceflight Now (CBS News) | high | https://spaceflightnow.com/2023/05/19/nasa-awards-blue-origin-3-4-billion-artemis-moon-lander-contract/ |
| Jeff Bezos' New Glenn rocket reaches orbit on first test flight | Associated Press (via NPR) | high | https://www.npr.org/2025/01/16/nx-s1-5262306/blue-origin-bezos-launch |
| New Glenn NG-1 mission | Blue Origin | high | https://www.blueorigin.com/news/new-glenn-ng-1-mission |
| Progress and pressure in reusable launch vehicles | Aerospace America (AIAA) | high | https://aerospaceamerica.aiaa.org/year-in-review/progress-and-pressure-in-reusable-launch-vehicles/ |

### BB036 DoorDash vs. Uber Eats vs. Grubhub

| Source | Publisher | Reliability | Link |
|---|---|---|---|
| DoorDash | Wikipedia | medium | https://en.wikipedia.org/wiki/DoorDash |
| Grubhub | Wikipedia | medium | https://en.wikipedia.org/wiki/Grubhub |
| GrubHub Inc. Form 10-K for 2015 | U.S. SEC | high | https://www.sec.gov/Archives/edgar/data/0001594109/000156459016013426/grub-10k_20151231.htm |
| GrubHub, Uber Eats will be the food delivery gatekeepers | Bloomberg | high | https://www.bloomberg.com/gadfly/articles/2018-02-09/grubhub-uber-eats-to-be-food-delivery-gatekeepers |
| Grubhub competitors | Productmint | low | https://productmint.com/?p=3998 |
| Business Wars (podcast) | Wondery | low | https://podcasts.apple.com/us/podcast/business-wars/id1335814741 |
| New services disrupt restaurant delivery landscape | Nation's Restaurant News | high | https://www.nrn.com/technology/new-services-disrupt-restaurant-delivery-landscape |
| Food delivery app report | Business of Apps | medium | https://businessofapps.com/?p=60833 |
| Yum! Brands Form 10-Q, Q3 2018 | U.S. SEC | high | https://www.sec.gov/Archives/edgar/data/0001041061/000104106118000052/yum-9302018x10q.htm |
| DoorDash signs definitive agreement to acquire Caviar | Square (press release) | high | https://squareup.com/us/en/press/doordash-acquires-caviar |
| DoorDash bulks up by buying rival Caviar | Fortune | high | https://fortune.com/2019/08/01/doordash-buys-caviar/ |
| CEO Tony Xu builds DoorDash into leading third-party delivery brand | Nation's Restaurant News | high | https://nrn.com/node/391931 |
| Grubhub to be acquired for $7.3 billion | Bloomberg (via Fortune) | high | https://fortune.com/2020/06/10/grubhub-acquired-just-eat-uber-food-delivery/ |
| Uber agrees to buy Postmates for $2.65 billion in stock | CNBC | high | https://www.cnbc.com/2020/07/06/uber-buys-postmates-food-delivery-service.html |
| Uber gobbles up Postmates in $2.65 billion bet on food delivery | NPR | high | https://www.npr.org/sections/coronavirus-live-updates/2020/07/06/887961123/uber-gobbles-up-postmates-in-2-65-billion-bet-on-food-delivery |
| Food delivery service industry | EBSCO Research Starters | medium | https://www.ebsco.com/research-starters/business-and-management/food-delivery-service-industry |
| Just Eat Takeaway finally offloads Grubhub, sells to Wonder for $650M | TechCrunch | high | https://techcrunch.com/2024/11/12/just-eat-takeaway-sells-grubhub-to-wonder-for-650-million |
| Wonder finalizes acquisition of Grubhub for $650 million | Nation's Restaurant News | high | https://nrn.com/node/438297 |

### BB037 Tinder vs. Bumble vs. Match

| Source | Publisher | Reliability | Link |
|---|---|---|---|
| How Match Group grew but let Bumble get away | Business Insider | high | https://businessinsider.in/tech/news/how-tinder-and-hinge-owner-match-group-grew-to-have-the-countryaposs-biggest-monopoly-on-online-dating-but-let-bumble-get-away/amp_slidelist/80672547.cms |
| Tinder (app) | Wikipedia | medium | https://en.wikipedia.org/wiki/Tinder_(app) |
| In Tinder vs. Bumble, a Texas showdown takes shape | D CEO Magazine | medium | https://www.dmagazine.com/publications/d-ceo/2018/july/in-tinder-vs-bumble-a-texas-showdown-takes-shape/ |
| Tinder and Bumble are seriously at war | New York Times (via WRAL) | high | https://www.wral.com/story/tinder-and-bumble-are-seriously-at-war/17465204/ |
| Business Wars (podcast) | Wondery | low | https://podcasts.apple.com/us/podcast/business-wars/id1335814741 |
| Bumble | Wikipedia | medium | https://en.wikipedia.org/wiki/Bumble |
| Two of the world's most popular dating apps are seriously at war | New York Times (via Boston.com) | high | https://www.boston.com/culture/business/2018/04/08/two-of-the-worlds-most-popular-dating-apps-are-seriously-at-war |
| Match Group | Wikipedia | medium | https://en.wikipedia.org/wiki/Match_Group |
| Battle of the dating apps: Tinder sues Bumble | Berkeley Law (The Network) | medium | https://sites.law.berkeley.edu/thenetwork/2018/04/17/battle-of-the-dating-apps-tinder-sues-bumble-in-federal-court |
| Match Group and Bumble settle litigation | Match Group (press release) | high | https://mtch.com/?p=2171 |
| Whitney Wolfe Herd | Wikipedia | medium | https://en.wikipedia.org/wiki/Whitney_Wolfe_Herd |
| Bumble's new CEO is already leaving | Fortune | high | https://fortune.com/2025/01/17/bumble-ceo-lidiane-jones-resignation-whitney-wolfe-herd/ |
| Bumble layoffs surprise analysts | Fortune | high | https://fortune.com/2025/06/25/bumble-layoffs-surprise-jpmorgan-analysts/ |
| The dating app wars: Hinge booms as Bumble users drop | The Independent (via AOL) | medium | https://www.aol.com/dating-app-wars-hinge-booms-193630207.html |
| Bumble lays off employees amid restructuring | Deseret News | medium | https://www.deseret.com/business/2025/06/27/bumble-lays-off-employees-amid-restructuring |

### BB038 OpenAI vs. Google

| Source | Publisher | Reliability | Link |
|---|---|---|---|
| OpenAI | Encyclopaedia Britannica | high | https://britannica.com/topic/OpenAI |
| Microsoft invests $1 billion in OpenAI in new multiyear partnership | TechCrunch | high | https://techcrunch.com/2019/07/22/microsoft-invests-1-billion-in-openai-in-new-multiyear-partnership/ |
| What is OpenAI? | TechTarget | medium | https://www.techtarget.com/news/What-is-OpenAI/834412/ |
| The Transformer paper and its startups | CB Insights | medium | https://www.cbinsights.com/research/google-transformer-startups-openai/ |
| Business Wars (podcast) | Wondery | low | https://podcasts.apple.com/us/podcast/business-wars/id1335814741 |
| Microsoft invests $1 billion in partnership with OpenAI | Bloomberg (via Fortune) | high | https://fortune.com/2019/07/22/microsoft-openai-partnership/ |
| A journey of OpenAI | Analytics India Magazine | medium | https://analyticsindiamag.com/global-tech/kiss-me-transformer-a-journey-of-openai |
| Microsoft officially throws down a $10 billion investment | Bloomberg (via Fortune) | high | https://fortune.com/2023/01/23/microsoft-investing-10-billion-open-ai-chatgpt/ |
| Google's Bard ad error | Quartz | high | https://qz.com/google-bard-rival-microsoft-chatgpt-ad-error-1850092796 |
| Google shares drop $100 billion after its new AI chatbot makes a mistake | NPR | high | https://www.npr.org/2023/02/09/1155650909/google-chatbot--error-bard-shares |
| Gemini (chatbot) | Wikipedia | medium | https://en.wikipedia.org/wiki/Gemini_(chatbot) |
| Google drops Bard for Gemini | Associated Press (via Fortune) | high | https://fortune.com/2024/02/08/google-bard-gemini-chatbot-ai-advanced/ |
| Google ditched Bard and launched Gemini | Laptop Mag | medium | https://www.laptopmag.com/ai/google-ditched-bard-and-launched-gemini-ai-this-year-but-can-it-beat-chatgpt |
| Google's AI Overview broke the internet this year | Laptop Mag | medium | https://www.laptopmag.com/ai/googles-ai-overview-broke-the-internet-this-year-is-ai-ready-to-replace-search |
| Google I/O 2024: AI Overviews | TechRepublic | medium | https://www.techrepublic.com/de/article/google-io-2024-highlights/ |
| AI platform updates | Momentic | low | https://momenticmarketing.com/ai-updates?before=2025-04 |
| OpenAI faces its toughest challenger yet | Axios | high | https://www.axios.com/2025/11/25/google-gemini-openai-chatgpt-anthropic-claude |
| Sam Altman declares 'Code Red' as Google's Gemini surges | Fortune | high | https://fortune.com/2025/12/02/sam-altman-declares-code-red-google-gemini-ceo-sundar-pichai/ |

### BB039 Warby Parker vs. Luxottica

| Source | Publisher | Reliability | Link |
|---|---|---|---|
| Warby Parker tries to re-focus eyeglass industry | Marketplace (APM) | high | https://www.marketplace.org/2013/01/15/business/warby-parker-tries-re-focus-eyeglass-industry |
| Warby Parker's prescription for disrupting four-eyed fashion | Harvard Business School Digital Initiative | low | https://d3.harvard.edu/platform-rctom/submission/warby-parkers-prescription-for-disrupting-four-eyed-fashion/ |
| Warby Parker | Wikipedia | medium | https://en.wikipedia.org/wiki/Warby_Parker |
| Dave Gilboa and Neil Blumenthal: a vision for business | CNBC | high | https://www.cnbc.com/warby-parkers-dave-gilboa-and-neil-blumenthal-a-vision-for-business/ |
| Business Wars (podcast) | Wondery | low | https://podcasts.apple.com/us/podcast/business-wars/id1335814741 |
| What eyewear startup Warby Parker sees that others don't | Knowledge at Wharton | high | https://knowledge.wharton.upenn.edu/article/what-eyewear-startup-warby-parker-sees-that-others-dont/ |
| Warby Parker founders | Fortune | high | https://dc.fortune.com/2019/05/30/warby-parker-founders |
| Warby Parker: disrupting the eyewear industry | Harvard Business School Digital Initiative | medium | https://d3.harvard.edu/platform-rctom/submission/warby-parker-disrupting-the-eyewear-industry/ |
| EssilorLuxottica | Wikipedia | medium | https://en.wikipedia.org/wiki/EssilorLuxottica |
| Warby Parker ends debut with US$6.1B market value | Bloomberg (via BNN Bloomberg) | high | https://www.bnnbloomberg.ca/warby-parker-ends-debut-with-us-6-1b-market-value-1.1659294 |
| Warby Parker opens at $54.05 per share in public debut | CNBC | high | https://www.cnbc.com/2021/09/29/warby-parker-direct-listing-wrby-starts-trading-on-the-nyse.html |
| How Ray-Ban maker EssilorLuxottica's empire dominated | Fortune | high | https://fortune.com/europe/2025/06/04/essilorluxottica-ray-ban-oakley-med-tech-vision/ |
| Warby Parker partners with Google to develop intelligent eyewear | Warby Parker (press release) | high | https://www.nasdaq.com/press-release/warby-parker-partners-google-develop-intelligent-eyewear-2025-05-20 |
| Google and Warby Parker glasses deal | The Register | high | https://theregister.com/2025/05/21/google_warby_parker_glass |
| Meta sold over 7 million smart glasses last year | Road to VR | medium | https://roadtovr.com/?p=223922 |

### BB040 Meta vs. Google

| Source | Publisher | Reliability | Link |
|---|---|---|---|
| Google Glass | Wikipedia | medium | https://en.wikipedia.org/wiki/Google_Glass |
| Google pulls sales of Glass | Dezeen | medium | https://www.dezeen.com/2015/01/16/google-ceases-glass-sales-reorganise-headset-development-augmented-reality/ |
| Google Glass Explorer program ends as Tony Fadell takes over | The Next Web | medium | https://thenextweb.com/news/bbc-google-abandon-glass-explorer-program-next-week |
| Google Glass halts sales as Tony Fadell takes over | Android Authority | medium | https://androidauthority.com/google-glass-halt-sales-tony-fadell-580826 |
| Facebook's Ray-Ban Stories: a solution in search of a problem | Modern Retail | high | https://www.modernretail.co/platforms/a-solution-in-search-of-a-problem-facebooks-ray-ban-stories-are-the-fashionable-smart-glasses-that-consumers-still-might-not-want/ |
| Business Wars (podcast) | Wondery | low | https://podcasts.apple.com/us/podcast/business-wars/id1335814741 |
| Ray-Ban Meta smart glasses | Wikipedia | medium | https://en.wikipedia.org/wiki/Ray-Ban_Stories |
| Meta expands AI glasses line in a bet on the future | AFP (via Inquirer) | high | https://business.inquirer.net/547708/meta-expands-ai-glasses-line-in-a-bet-on-the-future |
| Ray-Ban and Facebook introduce Ray-Ban Stories | Meta (company blog) | high | https://tech.facebook.com/ar-vr/2021/09/ray-ban-and-facebook-introduce-ray-ban-stories-first-generation-smart-glasses |
| Why Meta's Ray-Ban smart glasses haven't caught on | Quartz | medium | https://qz.com/why-meta-s-ray-ban-smart-glasses-haven-t-caught-on-a-ye-1849519087 |
| Ray-Ban Meta | VR AR Wiki | low | https://vrarwiki.com/wiki/Ray-Ban |
| Ray-Ban Meta glasses have sold 2 million units | UploadVR | medium | https://uploadvr.com/ray-ban-meta-glasses-sold-2-units-production-to-be-vastly-increased |
| Google is making AI glasses with Warby Parker | Entrepreneur | medium | https://www.entrepreneur.com/business-news/google-is-developing-ai-smart-glasses-with-warby-parker/492015 |
| Google shows off Android XR-based glasses | TechCrunch | high | https://techcrunch.com/2025/05/20/google-shows-off-android-xr-based-glasses-announces-warby-parker-team-up |
| Google commits $150M to develop AI glasses with Warby Parker | TechCrunch | high | https://techcrunch.com/2025/05/20/google-commits-150m-to-develop-ai-glasses-with-warby-parker/ |
| Meta Ray-Ban Display | Meta (company blog) | high | https://www.meta.com/blog/meta-ray-ban-display-ai-glasses-connect-2025/ |
| Meta unveils new Ray-Ban as part of expanded AI glasses line | AFP (via Philstar) | high | https://www.philstar.com/gadgets/2025/09/18/2473765/meta-unveils-new-ray-ban-part-expanded-ai-glasses-line/amp/ |
| Meta sold over 7 million smart glasses last year | Road to VR | medium | https://roadtovr.com/?p=223922 |

### Phase 3 caveats

- BB034 treats GM and Ford as one 'Detroit' side, and BB037 treats Tinder and the rest of Match Group as separate players although Match Group owns Tinder. Both are labeled simplifications in the campaign notes.
- BB036 market shares come from different research firms (Second Measure, Edison Trends) that disagree; the game uses its own abstraction.
- BB038 notes that Anthropic, maker of Claude (used to help build this game), also competes in the AI market but is not a side.
- Several sources are rated low (a course page on UNIVAC, Productmint, Momentic, VR AR Wiki) and back only minor dates or details; each has a higher-rated source alongside it in the same round or is flagged for the human fact-check.
- Road to VR reports EssilorLuxottica's 2025 smart-glasses total from its fourth-quarter 2025 results; the exact publication date was not captured in the source record.

## Phase 4 campaigns BB041 to BB055: Culture Controls Everything (2026-12-09)

Every round record cites sources stored in its own scenario. Sources are listed once per campaign. Reliability is Claude's rating; all are pending the human fact-check.

### BB041 Death Row Records vs. Bad Boy Records

| Source | Publisher | Reliability | Link |
|---|---|---|---|
| Death Row Records | Wikipedia | medium | https://en.wikipedia.org/wiki/Death_Row_Records |
| Death Row Records | International Directory of Company Histories (Encyclopedia.com) | medium | https://www.encyclopedia.com/books/politics-and-business-magazines/death-row-records |
| Hip Hop History Month: The House That Death Row Built | BlackAmericaWeb | medium | https://blackamericaweb.com/playlist/hip-hop-history-month-death-row/4/ |
| Snoop Dogg and Death Row | AfroTech | medium | https://afrotech.com/listicle/snoop-dogg-death-row/ |
| Bad Boy Records | Wikipedia | medium | https://en.wikipedia.org/wiki/Bad_Boy_Records |
| Bad Boy Worldwide Entertainment Group | International Directory of Company Histories (Encyclopedia.com) | medium | https://www.encyclopedia.com/books/politics-and-business-magazines/bad-boy-worldwide-entertainment-group |
| Business Wars (podcast) | Wondery | low | https://podcasts.apple.com/us/podcast/business-wars/id1335814741 |
| Interscope Records | Wikipedia | medium | https://en.wikipedia.org/wiki/Interscope_Records |
| Suge Knight | Wikipedia | medium | https://en.wikipedia.org/wiki/Suge_Knight |
| A short timeline in Death Row Records' history | BET | medium | https://www.bet.com/article/dkfycy/tbt-a-short-timeline-in-death-row-records-loaded-history |
| Rapper Notorious B.I.G. is killed in Los Angeles | HISTORY (A&E Networks) | high | https://www.history.com/this-day-in-history/March-9/rapper-notorious-b-i-g-is-killed-in-los-angeles |
| Bad Boy Records | Wikipedia (archived copy) | medium | https://en.wikipedia-on-ipfs.org/wiki/Bad_Boy_Records |
| WMG's Bad Boy | Pollstar | high | https://news.pollstar.com/2005/04/20/wmgs-bad-boy |
| P. Diddy, Warner Music ink joint venture | Associated Press (via Fox News) | high | https://www.foxnews.com/story/p-diddy-warner-music-ink-joint-venture |
| Death Row Records bankruptcy | Celebrity Net Worth | low | https://www.celebritynetworth.com/articles/music-news/death-row-records-bankruptcy/ |
| Snoop Dogg takes over Death Row Records brand as owner | Associated Press (via PBS NewsHour) | high | https://www.pbs.org/newshour/arts/snoop-dogg-takes-over-death-row-records-brand-as-owner |

### BB042 WWE vs. WCW

| Source | Publisher | Reliability | Link |
|---|---|---|---|
| History of World Championship Wrestling | Wikipedia | medium | https://en.wikipedia.org/wiki/History_of_World_Championship_Wrestling |
| The History of WCW | WWE | medium | https://www.wwe.com/classics/wcw/history-of-wcw |
| WWE Raw | Wikipedia | medium | https://en.wikipedia.org/wiki/WWE_Raw |
| History of WWE | Sportskeeda | low | https://www.sportskeeda.com/wwe/history-of-wwe |
| Business Wars (podcast) | Wondery | low | https://podcasts.apple.com/us/podcast/business-wars/id1335814741 |
| WCW Monday Nitro | Wikipedia | medium | https://en.wikipedia.org/wiki/WCW_Monday_Nitro |
| WCW Nitro's craziest moments | Complex | medium | https://www.complex.com/sports/a/thomas-golianopoulos/wcw-nitro-craziest-moments |
| List of WCW Monday Nitro episodes | Wikiwand (Wikipedia) | medium | https://wikiwand.com/en/articles/WCW_Monday_Nitro |
| WCW Monday Nitro | TVmaze | low | https://www.tvmaze.com/shows/9394/wcw-monday-nitro |
| 25 biggest moments in WWE's Wall Street history | Benzinga | medium | https://benzinga.com/z/11050875 |
| Five days that changed WWE forever | NewsBytes | low | https://www.newsbytesapp.com/news/sports/the-most-important-days-in-wwe-s-history/story |
| WWF buys WCW from Turner | CBC Sports | high | https://www.cbc.ca/sports/wwf-buys-wcw-from-turner-1.274108 |
| WWE Entertainment buys WCW | WWE (press release) | high | https://corporate.wwe.com/about/news/2001/03-23-2001 |
| WWF pinned WCW deal on the cheap | Broadcasting & Cable | high | https://www.nexttv.com/news/wwf-pinned-wcw-deal-cheap-142342 |
| WWF buys rival WCW | CNNfn | high | https://money.cnn.com/2001/03/23/deals/wwf/ |
| World Wrestling Federation | EBSCO Research Starters | medium | https://www.ebsco.com/research-starters/sports-and-leisure/world-wrestling-federation |
| This day in wrestling history: May 5 | Pro Wrestling Torch | medium | https://pwtorch.com/artman2/publish/Torch_Today_2/article_77752.shtml |

### BB043 NFL vs. USFL

| Source | Publisher | Reliability | Link |
|---|---|---|---|
| United States Football League on television | Wikipedia | medium | https://en.wikipedia.org/wiki/United_States_Football_League_on_television |
| The USFL history (1983-1985) | OurSports Central | medium | https://www.oursportscentral.com/guides/usfl-history/ |
| The fumbled story of the United States Football League | Mental Floss | medium | https://www.mentalfloss.com/sports/football/fumbled-story-united-states-football-league |
| Business Wars (podcast) | Wondery | low | https://podcasts.apple.com/us/podcast/business-wars/id1335814741 |
| United States Football League | Wikipedia | medium | https://en.wikipedia.org/wiki/United_States_Football_League |
| Donald Trump, the USFL fall guy? | Philadelphia Inquirer | high | https://www.inquirer.com/philly/sports/20160715_Donald_Trump__The_USFL_fall_guy_.html |
| How Donald Trump took on the NFL | ESPN | high | https://www.espn.com/nfl/columns/trump/1518592.html |
| Steve Young and the USFL | ESPN | high | https://www.espn.com/nfl/columns/young/1518433.html |
| How Donald Trump, with pizazz and bluster, took on the NFL | ESPN | high | https://www.espn.com/nfl/story?id=14739802 |
| USFL-NFL trial reaches showdown | UPI | high | https://www.upi.com/Archives/1986/07/23/USFL-NFL-trial-reaches-showdown/6729522475200/ |
| The $3.76 antitrust lawsuit | ESPN | high | https://www.espn.com/nfl/columns/lawsuit/1518733.html |
| 1986 USFL season | Wikipedia | medium | https://en.wikipedia.org/wiki/1986_USFL_season |
| Greed stopped the USFL's forward progress | The Good Men Project | low | https://goodmenproject.com/sports/greed-stopped-usfls-forward-progress/ |

### BB044 Disney-Pixar vs. DreamWorks

| Source | Publisher | Reliability | Link |
|---|---|---|---|
| Disney to acquire Pixar | The Walt Disney Company (press release) | high | https://thewaltdisneycompany.com/press-releases/disney-to-acquire-pixar/ |
| Toy Story at 20 | TIME | high | https://time.com/4118006/20-years-toy-story-pixar/ |
| Disney to buy Pixar for $7.4B | Associated Press (via Fox News) | high | https://www.foxnews.com/story/disney-to-buy-pixar-for-7-4b |
| DreamWorks Pictures | Wikipedia | medium | https://en.wikipedia.org/wiki/DreamWorks_Pictures |
| Business Wars (podcast) | Wondery | low | https://podcasts.apple.com/us/podcast/business-wars/id1335814741 |
| DreamWorks SKG | International Directory of Company Histories (Encyclopedia.com) | medium | https://www.encyclopedia.com/social-sciences-and-law/economics-business-and-labor/businesses-and-occupations/dreamworks-llc |
| DreamWorks Animation history: from Antz to Shrek to Comcast | TheWrap | high | https://www.thewrap.com/dreamworks-animation-history-from-antz-to-shrek-to-comcast |
| DreamWorks Animation | Wikipedia | medium | https://en.wikipedia.org/wiki/DreamWorks_Animation |
| Walt Disney announces $7.4 billion purchase of Pixar | HISTORY (A&E Networks) | high | https://www.history.com/this-day-in-history/january-24/walt-disney-announces-7-4-billion-purchase-of-pixar |
| DreamWorks Animation | Syracuse University (student course blog) | low | https://bejone03.expressions.syr.edu/trf235/2012/04/06/dreamworks-4/ |
| Jeffrey Katzenberg | Computer History Museum | high | https://computerhistory.org/?p=4491 |
| Toy Story turns 25 | Entrepreneur | medium | https://www.entrepreneur.com/article/360028 |

### BB045 Disney vs. Universal: Theme Parks

| Source | Publisher | Reliability | Link |
|---|---|---|---|
| Disney's Hollywood Studios | Google Arts & Culture (Wikipedia-sourced) | medium | https://artsandculture.google.com/entity/m02mv7g |
| Happy birthday to Disney's Hollywood Studios | Theme Park Insider | medium | https://themeparkinsider.com/flume/202305/9526 |
| Universal Orlando | Wikipedia | medium | https://en.wikipedia.org/wiki/Universal_Orlando |
| List of Universal Orlando Resort attractions | Wikipedia | medium | https://en.wikipedia.org/wiki/List_of_Universal_Orlando_Resort_attractions |
| Business Wars (podcast) | Wondery | low | https://podcasts.apple.com/us/podcast/business-wars/id1335814741 |
| Universal Islands of Adventure | Wikipedia | medium | https://en.wikipedia.org/wiki/Universal_Islands_of_Adventure |
| A short history of Universal's Islands of Adventure | Theme Park Insider | medium | https://www.themeparkinsider.com/flume/201308/3637/ |
| The Wizarding World of Harry Potter (Universal Orlando Resort) | Wikipedia | medium | https://en.wikipedia.org/wiki/The_Wizarding_World_of_Harry_Potter_(Universal_Orlando_Resort) |
| Theme park wizards | Florida Trend | medium | https://www.floridatrend.com/article/18045/theme-park-wizards?page=2 |
| Universal's new Epic Universe park challenges Disney in Florida | Reuters (via bdnews24) | high | https://bdnews24.com/lifestyle/be56350eb8ec |
| Orlando dateline | Frommer's | medium | https://www.frommers.com/destinations/orlando/in-depth/dateline |
| New attractions ramp up Central Florida's theme-park wars | Orlando Sentinel (via PressReader) | high | https://www.pressreader.com/usa/orlando-sentinel/20180505/281505046846399 |
| Disney doubles investments in its parks to $60 billion | Fortune | high | https://fortune.com/2023/09/19/disney-doubles-theme-park-investment-60-billion |
| Why the battle between Disney and Universal rages on | TheWrap | high | https://www.thewrap.com/disney-versus-universal-war-orlando-florida |
| Universal leans into theme parks with Epic Universe | CNBC (via NBC Washington) | high | https://www.nbcwashington.com/news/business/money-report/universal-leans-into-theme-parks-with-multibillion-dollar-epic-universe-even-as-economic-uncertainty-looms/3919823/ |

### BB046 Netflix vs. HBO

| Source | Publisher | Reliability | Link |
|---|---|---|---|
| Timeline of Netflix | Wikipedia | medium | https://en.wikipedia.org/wiki/Timeline_of_Netflix |
| HBO: content now or on the go | Harvard Business School Digital Initiative | medium | https://d3.harvard.edu/platform-digit/submission/hbo-content-now-or-on-the-go/ |
| Netflix in two acts | Saylor Academy (open textbook) | medium | https://saylordotorg.github.io/text_information-systems-a-managers-guide-to-harnessing-technology-v2.0/s08-netflix-in-two-acts-the-making.html |
| Netflix's House of Cards vs. HBO | TV Technology | medium | https://tvtechnology.com/be-blogs/2864 |
| Business Wars (podcast) | Wondery | low | https://podcasts.apple.com/us/podcast/business-wars/id1335814741 |
| HBO vs Netflix | AVC (Fred Wilson) | medium | https://avc.com/2013/02/hbo-vs-netflix/ |
| How Netflix came back from the dead and beat HBO | The Week | high | https://theweek.com/articles/465224/how-netflix-came-back-from-dead-beat-hbo |
| How Netflix could finally beat HBO | The Week | high | https://theweek.com/uk/articles/458396/how-netflix-could-finally-beat-hbo |
| HBO Now | Wikipedia | medium | https://en.wikipedia.org/wiki/HBO_Now |
| AT&T bets on HBO Max | Los Angeles Times (via TribLive) | high | https://naviga.triblive.com/?p=2430608 |
| Netflix ends HBO's 17-year streak with the most Emmy nominations | Fortune | high | https://fortune.com/2018/07/12/netflix-emmy-nominations-hbo/ |
| Netflix makes Emmy history | Benzinga | medium | https://feeds2.benzinga.com/news/18/07/12013500/netflix-makes-emmy-history |
| HBO Max launch | Fortune | high | https://fortune.com/2020/05/27/hbo-max-launch-warnermedia-streaming-future-bet/ |
| Netflix to buy Warner Bros' film and streaming businesses for $72 billion | AFP (via Times of Israel) | high | https://www.timesofisrael.com/netflix-to-buy-warner-bros-film-and-streaming-businesses-for-72-billion/ |
| How Netflix and Paramount sparked a $108 billion media war | Benzinga (via AOL) | medium | https://www.aol.com/articles/netflix-paramount-sparked-108-billion-003120583.html |
| Paramount to buy Warner Bros Discovery in $110bn deal | Reuters (via RTE) | high | https://www.rte.ie/news/business/2026/0228/1560892-paramount-warner-bros |
| Warner Bros. Discovery deems Paramount bid superior | Anime News Network | medium | https://www.animenewsnetwork.com/cms/.234644 |
| Paramount completes its takeover of Warner Bros | Associated Press (via ABC News) | high | https://abcnews.com/Business/wireStory/paramount-warner-bros-now-hollywood-giant-skydance-137031062 |

### BB047 ESPN vs. Fox Sports

| Source | Publisher | Reliability | Link |
|---|---|---|---|
| ESPN milestones | ESPN Press Room | high | https://espnpressroom.com/us/espn-milestones/ |
| NFL TV deal | Associated Press (via Roanoke Times) | high | https://scholar.lib.vt.edu/VA-news/ROA-Times/issues/1993/rt9312/931221/12210093.htm |
| How Fox's 25 seasons of covering the NFL changed the game | Associated Press (via Fox News) | medium | https://foxnews.com/entertainment/how-foxs-25-seasons-of-covering-the-nfl-changed-the-game.amp |
| Fox Sports (United States) | Wikipedia | medium | https://en.wikipedia.org/wiki/Fox_Sports_(United_States) |
| Business Wars (podcast) | Wondery | low | https://podcasts.apple.com/us/podcast/business-wars/id1335814741 |
| Fox Sports Networks | Wikipedia | medium | https://en.wikipedia.org/wiki/Fox_Sports_Networks |
| New Fox Sports network hopes to challenge ESPN's cable dominance | NPR | high | https://www.npr.org/2013/03/05/173559222/new-fox-sports-network-hopes-to-challenge-espns-cable-dominance |
| Fox Sports 1 | Wikipedia | medium | https://en.wikipedia.org/wiki/Fox_Sports_1 |
| Venu Sports will be discontinued | Warner Bros. Discovery (press release) | high | https://ir.corporate.discovery.com/news-and-events/financial-news/financial-news-details/2025/Venu-Sports-Will-Be-Discontinued-2025-n7vOOult0t/default.aspx |
| Venu Sports axed | Washington Times | medium | https://m.washingtontimes.com/news/2025/jan/10/venu-sports-streaming-venture-would-hosted-espn-fo/ |
| ESPN and Fox streaming bundle | Fortune | high | https://fortune.com/2025/08/11/espn-fox-sports-streaming-bundle-disney-price |

### BB048 Taylor Swift vs. Scooter Braun

| Source | Publisher | Reliability | Link |
|---|---|---|---|
| Scooter Braun sells Taylor Swift's Big Machine masters | Variety (via Yahoo) | high | https://news.yahoo.com/scooter-braun-sells-taylor-swift-200127092.html |
| Taylor Swift buys back her masters | New York Times (via Boston Globe) | high | https://www.bostonglobe.com/2025/05/30/business/taylor-swift-re-recording-taylors-version-letter/ |
| Big Machine Label Group | Music Business Worldwide | high | https://www.musicbusinessworldwide.com/companies/big-machine-label-group/ |
| Business Wars (podcast) | Wondery | low | https://podcasts.apple.com/us/podcast/business-wars/id1335814741 |
| Taylor Swift buys back her catalog: a timeline | The Hollywood Reporter | high | https://www.hollywoodreporter.com/news/music-news/taylor-swift-buys-back-her-catalog-explainer-1236233783/ |
| Scooter Braun sells Taylor Swift masters to Shamrock Capital | Axios | high | https://www.axios.com/2020/11/16/scooter-braun-sells-taylor-swift-masters-to-shamrock-capital |
| Taylor Swift compra sus masters | Billboard (Spanish edition) | high | https://www.billboard.com/espanol/negocios/taylor-swift-compra-sus-masters-recupera-primeros-6-albumes-1235986708 |
| Taylor Swift buys back her masters | MusicRow | medium | https://musicrow.com/2025/05/taylor-swift-buys-back-her-masters-reclaiming-first-six-albums/ |
| Taylor Swift's re-recorded albums are outstreaming the originals | The Fader | medium | https://www.thefader.com/2023/07/07/report-taylor-swift-re-recorded-albums-outstreaming-taylors-version-speak-now |
| 1989 (Taylor's Version) | Wikipedia | medium | https://en.wikipedia.org/wiki/1989_(Taylor%27s_Version) |
| 1989 (Taylor's Version) debut | Variety | high | https://variety.com/2023/music/news/taylor-swift-number-one-1989-taylors-version-her-best-first-week-ever-1235780769/ |
| Taylor Swift regains control of her music | Associated Press (via CBC) | high | https://www.cbc.ca/lite/story/1.7548304 |
| Taylor Swift reclaims her masters | ABC News (Good Morning America) | high | https://www.goodmorningamerica.com/culture/story/taylor-swift-reclaims-her-masters-shares-powerful-letter-my-greatest-dream-come-true-122348547 |
| How much Taylor Swift paid for her masters | Billboard report (via AOL) | medium | https://www.aol.com/youre-not-prepared-much-taylor-132400767.html |

### BB049 The Tonight Show vs. The Late Show

| Source | Publisher | Reliability | Link |
|---|---|---|---|
| The Tonight Show with Jay Leno | Wikipedia | medium | https://en.wikipedia.org/wiki/The_Tonight_Show_with_Jay_Leno |
| Late Show with David Letterman at 33 | TVLine | medium | https://tvline.com/2246748/late-night-show-with-david-letterman-33-year-anniversary/ |
| Late Show with David Letterman | Television Academy Foundation | high | https://interviews.televisionacademy.com/shows/late-night-with-david-letterman |
| Business Wars (podcast) | Wondery | low | https://podcasts.apple.com/us/podcast/business-wars/id1335814741 |
| Leno roars to first ratings victory | Dallas Morning News (via Spokesman-Review) | high | https://www.spokesman.com/stories/1995/jul/19/leno-roars-to-1st-ratings-victory-grant |
| The Tonight Show | Encyclopaedia Britannica | high | https://www.britannica.com/topic/The-Tonight-Show |
| 2010 Tonight Show conflict | Wikipedia | medium | https://en.wikipedia.org/wiki/2010_Tonight_Show_conflict |
| Conan O'Brien, NBC seal Tonight Show exit deal | Associated Press (via Fox News) | high | https://www.foxnews.com/entertainment/conan-obrien-nbc-seal-tonight-show-exit-deal.print |
| The Late Show with Stephen Colbert to end in May 2026 | CBS News | high | https://www.cbsnews.com/news/the-late-show-stephen-colbert-end-may-2026 |
| Stephen Colbert's Late Show ends | NPR | high | https://www.npr.org/2026/05/22/nx-s1-5815319/colbert-last-show |
| Stephen Colbert signs off The Late Show | CBS News | high | https://www.cbsnews.com/news/stephen-colbert-the-late-show-finale/ |

### BB050 Gibson vs. Fender

| Source | Publisher | Reliability | Link |
|---|---|---|---|
| Gibson Brands | Wikipedia | medium | https://en.wikipedia.org/wiki/Gibson_Brands |
| Fender Musical Instruments Corporation | Wikipedia | medium | https://en.wikipedia.org/wiki/Fender_Musical_Instruments_Corporation |
| Business Wars (podcast) | Wondery | low | https://podcasts.apple.com/us/podcast/business-wars/id1335814741 |
| Fender and the CBS takeover | Reverb | medium | https://reverb.com/news/fender-and-the-cbs-takeover |
| CBS era | Sweetwater | medium | https://www.sweetwater.com/insync/cbs-era/ |
| Fender timeline | Sound Unlimited (Medium) | low | https://medium.com/@soundunlimited/fender-timeline-aa4572d3ffb7 |
| Gibson files for Chapter 11 | iHeartRadio | medium | https://www.iheart.com/content/2018-05-01-gibson-guitars-files-for-chapter-11-bankruptcy-protection |
| Guitars are getting more popular | Rolling Stone | high | https://www.rollingstone.com/pro/news/guitars-are-getting-more-popular-so-why-do-we-think-theyre-dying-630446/ |
| Fender introduces Fender Play | Fender (press release) | high | https://www.fender.com/newsroom/271772-fender-introduces-digital-learning-platform-fender-play/ |
| Fender guitar apps | Fortune | high | https://fortune.com/2017/11/19/fender-guitar-apps/ |
| Gibson files for bankruptcy | MusicRadar | medium | https://musicradar.com/news/gibson-files-for-bankruptcy |
| Gibson files for bankruptcy, secures $135M | CE Pro | medium | https://www.cepro.com/news/gibson_files_for_bankruptcy/ |

### BB051 Hallmark vs. Lifetime

| Source | Publisher | Reliability | Link |
|---|---|---|---|
| Hallmark Channel | Wikipedia | medium | https://en.wikipedia.org/wiki/Hallmark_Channel |
| Lifetime (TV network) | Wikipedia | medium | https://en.wikipedia.org/wiki/Lifetime_(TV_network) |
| History of Hallmark movies | Fortune | high | https://fortune.com/2025/12/22/history-of-hallmark-movies-tv-opera-now-watched-by-millions/ |
| Business Wars (podcast) | Wondery | low | https://podcasts.apple.com/us/podcast/business-wars/id1335814741 |
| Holiday movies: Netflix, Hallmark, Lifetime | Fortune | high | https://fortune.com/2019/12/17/holiday-movies-netflix-hallmark-channel-lifetime-uptv |
| Lifetime announces 30 Christmas movies | USA Today (via Yahoo) | medium | https://news.yahoo.com/lifetime-announces-30-christmas-movies-192248415.html |
| Hallmark pulls Zola ads | WRAL (AP) | high | https://www.wral.com/archive/18903482/ |
| Hallmark Channel reinstates Zola ad | Associated Press (via Fortune) | high | https://fortune.com/2019/12/16/hallmark-channel-zola-two-women-kissing-commercial |
| Lifetime sets expanded holiday slate | Deadline (via IMDb) | medium | https://m.imdb.com/news/ni62974430 |
| Hallmark media CEO leaves | Associated Press (via Fortune) | high | https://fortune.com/2020/01/22/hallmark-crown-media-ceo-bill-abbott-leaves/ |
| Great American Family channel | Variety | high | https://variety.com/2022/tv/news/great-american-family-channel-gac-1235453329 |
| Hallmark harnesses the power of its brand with Hallmark+ | Hallmark (press release) | high | https://corporate.hallmark.com/news-article/hallmark-harnesses-the-power-of-its-brand-with-hallmark/ |
| Hallmark rebrands streamer | MediaPost | medium | https://www.mediapost.com/publications/article/397591/hallmark-rebrands-streamer-hallmark-to-debut.html |

### BB052 Hearst vs. Pulitzer

| Source | Publisher | Reliability | Link |
|---|---|---|---|
| Joseph Pulitzer | New World Encyclopedia | medium | https://www.newworldencyclopedia.org/entry/Joseph_Pulitzer |
| Hearst-Pulitzer circulation war | EBSCO Research Starters | high | https://www.ebsco.com/research-starters/history/hearst-pulitzer-circulation-war |
| Yellow journalism and the circulation war of 1896 | Encyclopedia.com | medium | https://www.encyclopedia.com/reference/encyclopedias-almanacs-transcripts-and-maps/yellow-journalism |
| William Randolph Hearst | Encyclopaedia Britannica | high | https://www.britannica.com/money/William-Randolph-Hearst |
| William Randolph Hearst | EBSCO Research Starters | high | https://www.ebsco.com/research-starters/history/william-randolph-hearst |
| Business Wars (podcast) | Wondery | low | https://podcasts.apple.com/us/podcast/business-wars/id1335814741 |
| U.S. diplomacy and yellow journalism | U.S. Department of State, Office of the Historian | high | https://history.state.gov/milestones/1866-1898/yellow-journalism |
| New York World | Encyclopaedia Britannica | high | https://www.britannica.com/topic/New-York-World |
| New York World | Wikipedia | medium | https://en.wikipedia.org/wiki/New_York_World |
| Joseph Pulitzer biography | The Pulitzer Prizes | high | https://www.pulitzer.org/page/biography-joseph-pulitzer |
| The newspaper wars: Pulitzer vs Hearst | Everything Everywhere | low | https://everything-everywhere.com/the-newspaper-wars-pulitzer-vs-hearst/ |
| New York Journal-American | Wikipedia | medium | https://en.wikipedia.org/wiki/New_York_Journal-American |

### BB053 Formula 1 vs. NASCAR

| Source | Publisher | Reliability | Link |
|---|---|---|---|
| Remembering the 2005 US Grand Prix | News24 | medium | https://www.news24.com/sport/motorsport/formula-one/this-is-crazy-remembering-the-2005-us-grand-prix-the-biggest-farce-in-f1-history-20221019 |
| A beginner's guide to Formula 1 in the USA | Williams Racing | medium | https://www.williamsf1.com/articles/c7c4107e-7c79-4faa-a0d5-d658f931bea3/a-beginners-guide-to-formula-1-in-the-usa |
| Business Wars (podcast) | Wondery | low | https://podcasts.apple.com/us/podcast/business-wars/id1335814741 |
| From ruin to revival: 20 years since F1's darkest day in America | Speedcafe | medium | https://speedcafe.com/f1-news-2025-twenty-years-on-usa-grand-prix-america-f1-recovery/ |
| Liberty completes F1 acquisition | Formula 1 (press release) | high | https://www.formula1.com/en/latest/article/liberty-completes-f1-acquisition.3zzGTfOwC4OkEc8EAKMKKw |
| Apple becomes exclusive broadcast partner for F1 in the United States | SportCal | medium | https://www.sportcal.com/analyst-comment/apple-becomes-exclusive-broadcast-partner-for-f1-in-the-united-states/ |
| How a Netflix show helped bring F1 back to Las Vegas | Las Vegas Review-Journal | high | https://www.reviewjournal.com/sports/how-a-netflix-show-helped-bring-formula-one-back-to-las-vegas-2651147 |
| Why Vegas is the ultimate differentiator for F1 in the US | Autosport | high | https://www.autosport.com/f1/news/why-vegas-is-the-ultimate-differentiator-for-f1-in-the-us/10447298/ |
| How Drive to Survive is helping F1 gain US fans | Euronews (via PressReader) | medium | https://www.pressreader.com/france/euronews-english-edition/20220518/282097755309687 |
| The biggest motorsport stories of 2023 | Jalopnik | medium | https://jalopnik.com/these-were-the-biggest-motorsport-stories-of-2023-1851103740 |
| NASCAR announces historic media rights agreements | NASCAR (press release) | high | https://www.nascar.com/news-media/2023/11/29/nascar-announces-historic-media-rights-agreements/ |
| NASCAR announces new media rights deal | CBS Sports | high | https://www.cbssports.com/nascar/news/nascar-announces-new-media-rights-deal-for-2025-and-beyond |
| F1 intends to see Apple deal through 2030 | Axios | high | https://axios.com/2026/10/27/f1-apple-deal-liberty-media-derek-chang |

### BB054 Toys R Us vs. KB Toys

| Source | Publisher | Reliability | Link |
|---|---|---|---|
| KB Toys | Encyclopedia.com | medium | https://encyclopedia.com/books/politics-and-business-magazines/kb-toys |
| KB Toys company history | Reference for Business | medium | https://www.referenceforbusiness.com/history2/43/KB-Toys.html |
| KB Toys | Wikipedia | medium | https://en.wikipedia.org/wiki/KB_Toys |
| Business Wars (podcast) | Wondery | low | https://podcasts.apple.com/us/podcast/business-wars/id1335814741 |
| KB Toys under Bain Capital | Cavacopedia (Wikipedia mirror) | low | https://cavac.at/cavacopedia/KB%20Toys |
| Toys R Us | Wikipedia | medium | https://en.wikipedia.org/wiki/Toys_%22R%22_Us |
| Toys R Us: what went wrong? | Retail Gazette | medium | https://www.retailgazette.co.uk/blog/2018/03/toys-r-us-went-wrong-part-1/ |
| Prentice-backed KB Toys files bankruptcy | Private Equity Real Estate News | medium | https://www.perenews.com/prentice-backed-kb-toys-files-bankruptcy/ |
| Whatever happened to Kay-Bee Toy and Hobby? | Remind Magazine | low | https://www.remindmagazine.com/article/38097/kb-toys-whatever-happened-mall-store/ |
| KB Toys fully liquidating its 431 stores | CoStar | high | https://costar.com/article/83815/kb-toys-fully-liquidating-its-431-stores-in-bankruptcy-again |
| Toys R Us has 15% of the toy market and is still going under | Fortune | high | https://fortune.com/2018/03/09/toys-r-us-bankruptcy-why/ |
| Who broke Toys R Us? | Reuters Breakingviews (via Zawya) | high | https://www.zawya.com/en/business/who-broke-toys-r-us-toys-r-us-did-fyzfxfne |

### BB055 Paramount Pictures: Battle for Control

| Source | Publisher | Reliability | Link |
|---|---|---|---|
| Paramount Communications Schedule 14D-9/A | Paramount Communications (SEC filing) | high | https://www.sec.gov/Archives/edgar/data/0000044482/000095011294000385/0000950112-94-000385.txt/seq-2 |
| QVC's bid for Paramount | Associated Press (via Roanoke Times) | high | https://scholar.lib.vt.edu/VA-news/ROA-Times/issues/1993/rt9312/931222/12220107.htm |
| Viacom wins Paramount | Associated Press (via Roanoke Times) | high | https://scholar.lib.vt.edu/VA-news/ROA-Times/issues/1994/rt9402/940216/02160147.htm |
| The deal that forced Diller to fold | TIME | high | https://content.time.com/time/subscriber/article/0,33009,980239-1,00.html |
| Business Wars (podcast) | Wondery | low | https://podcasts.apple.com/us/podcast/business-wars/id1335814741 |
| Split of CBS Corporation and Viacom | Wikipedia | medium | https://en.wikipedia.org/wiki/Split_of_CBS_Corporation_and_Viacom |
| 2019 merger of CBS and Viacom | Wikipedia | medium | https://en.wikipedia.org/wiki/2019_merger_of_CBS_and_Viacom |
| Paramount Global | Wikipedia | medium | https://en.wikipedia.org/wiki/Paramount_Global |
| The long road to the Paramount-Skydance merger | NewscastStudio | medium | https://www.newscaststudio.com/2025/08/07/paramount-skydance-merger-timeline/ |
| Skydance Media acquires Paramount Global | Canadian Lawyer | medium | https://www.canadianlawyermag.com/cl-plus/deals/1795 |
| Paramount and Skydance close their $8 billion merger | Associated Press (via Yahoo) | high | https://www.yahoo.com/entertainment/articles/paramount-skydance-close-8-billion-175433789.html |
| Netflix to buy Warner Bros' film and streaming businesses | AFP (via Times of Israel) | high | https://www.timesofisrael.com/netflix-to-buy-warner-bros-film-and-streaming-businesses-for-72-billion/ |
| How Netflix and Paramount sparked a $108 billion media war | Benzinga (via AOL) | medium | https://www.aol.com/articles/netflix-paramount-sparked-108-billion-003120583.html |
| Paramount to buy Warner Bros Discovery in $110bn deal | Reuters (via RTE) | high | https://www.rte.ie/news/business/2026/0228/1560892-paramount-warner-bros |
| Paramount closes Warner merger | Bloomberg Government | high | https://news.bgov.com/mergers-and-acquisitions/paramount-closes-warner-bros-merger-in-historic-hollywood-deal |

### Phase 4 caveats

- BB041 reports the killings of Tupac Shakur and the Notorious B.I.G. as sourced fixed events only; no option involves violence or crime, and every decision is a business decision.
- BB048, BB049, BB051 and BB055 touch public disputes (the masters sale, the Late Show cancellation, the 2019 Hallmark ad decision, the 2025 Paramount settlement). Records state sourced facts and both sides' public positions; the campaigns take no side.
- BB048 plays the catalog owner as one side across Big Machine, Ithaca Holdings and Shamrock Capital; BB055 plays 'The challengers' as one side across QVC, CBS's board, rival bidders and Netflix. Both are labeled simplifications.
- Sources disagree on some details, flagged as contested in the scenarios: the first year of Hallmark's Countdown to Christmas (2009 or 2010), stream comparisons between Swift's originals and re-recordings, and the reported price of her 2025 buyback.
- Several sources are rated low (a Medium Fender timeline, a Wikipedia mirror for the KB Toys dividend, Remind Magazine, Everything Everywhere); each is backed by a higher-rated source in the same campaign or flagged for the human fact-check.
- BB046 and BB055 include events through October 2026 (Paramount's purchase of Warner Bros. Discovery). Campaigns that end in 2025 or 2026 label what follows as open.

## Phase 5 campaigns BB056 to BB070: Corporate Empires (2026-12-09)

Every round record cites sources stored in its own scenario. Sources are listed once per campaign. Reliability is Claude's rating; all are pending the human fact-check.

### BB056 Ford vs. Chevrolet

| Source | Publisher | Reliability | Link |
|---|---|---|---|
| Ford Model T | Wikipedia | medium | https://en.wikipedia.org/wiki/Ford_Model_T |
| Last day of Model T production | History.com | medium | https://www.history.com/this-day-in-history/May-26/last-day-of-model-t-production-at-ford |
| Ford introduces the Mustang | EBSCO Research Starters | high | https://ebsco.com/research-starters/history/ford-introduces-mustang |
| Ford sparing itself from bankruptcy | Deadline Detroit | medium | https://cf-ez-middleton.deadlinedetroit.com/articles/33094/starkman_ford_repeats_storied_history_sparing_it_from_bankruptcy_while_gm_again_gambles_with_reckless_share_buybacks |
| GM sold more than twice as many EVs as Ford in 2025 | Electrek | medium | https://electrek.co/2026/01/06/gm-sold-twice-as-many-evs-as-ford-2025/ |

### BB057 Toyota vs. Honda

| Source | Publisher | Reliability | Link |
|---|---|---|---|
| Honda: corporate rap sheet | Corporate Research Project | medium | https://www.corp-research.org/honda |
| Honda commemorates 50 years in America | Honda (press release) | high | https://global.honda/en/newsroom/worldnews/2009/c09061150-Years-in-America.html |
| Toyota company history | Toyota (press room) | high | https://pressroom.toyota.com/corporate/company-history/ |
| Honda U.S. celebrates 50 years | NBC News | high | https://www.nbcnews.com/slideshow/amp/honda-u-s-celebrates-50-years-31213860 |
| Toyota's $1.2 billion mea culpa | UPI | high | https://www.upi.com/Business_News/2014/03/23/Auto-Outlook-Toyotas-12B-mea-culpa-GM-in-damage-control-mode/39861395567000/ |
| Honda and Nissan scrap merger talks | AFP (via Fortune) | high | https://fortune.com/asia/2025/02/13/honda-nissan-scrap-merger-talks-after-clash-over-control/ |

### BB058 Ferrari vs. Lamborghini

| Source | Publisher | Reliability | Link |
|---|---|---|---|
| The history of Lamborghini | Volkswagen Group | high | https://www.volkswagen-group.com/en/the-history-of-the-brands-17668/the-history-of-lamborghini-17676 |
| Lamborghini | Wikipedia | medium | https://en.wikipedia.org/wiki/Lamborghini |
| Ferrari stock information | Ferrari (investor relations) | high | https://ferrari.com/en-EN/corporate/stock-info |
| Ferrari 2024 results | Ferrari (press release) | high | https://ferrari.com/en-EN/corporate/articles/2024-full-year-and-fourth-quarter-financial-results |
| Lamborghini celebrates a record year with 10,687 cars delivered | Automobili Lamborghini | high | https://www.lamborghini.com/en-en/news/lamborghini-celebrates-a-record-year-with-10687-cars-delivered |

### BB059 Boeing vs. Airbus

| Source | Publisher | Reliability | Link |
|---|---|---|---|
| Boeing and McDonnell Douglas finalize merger | Airways Magazine | medium | https://airwaysmag.com/boeing-mcdonnell-douglas-merger |
| How Airbus became Boeing's greatest rival | Business Insider | medium | https://www.businessinsider.in/how-airbus-became-boeings-greatest-rival/articleshow/64004041.cms |
| Key events in the troubled history of the Boeing 737 Max | Associated Press (via ClickOrlando) | high | https://www.clickorlando.com/business/2025/09/03/timeline-key-events-in-the-troubled-history-of-the-boeing-737-max-jetliner/ |
| Boeing 737 MAX | Wikipedia | medium | https://en.wikipedia.org/wiki/Boeing_737_MAX |
| Boeing orders soar past Airbus | Euronews | high | https://www.euronews.com/2026/01/14/the-trump-bump-boeing-orders-soar-past-airbus-after-seven-sluggish-years |
| Airbus reports 793 commercial aircraft deliveries in 2025 | Airbus (press release) | high | https://www.airbus.com/en/newsroom/press-releases/2026-01-airbus-reports-793-commercial-aircraft-deliveries-in-2025 |

### BB060 Southwest vs. American Airlines

| Source | Publisher | Reliability | Link |
|---|---|---|---|
| The ultimate report card: the Southwest Effect | Southwest Airlines | high | https://southwest50.com/our-stories/the-ultimate-report-card-the-southwest-effect |
| New American Airlines emerges as deal closes | Associated Press (via Washington Times) | high | https://www.washingtontimes.com/news/2013/dec/9/new-american-airlines-emerges-deal-closes/ |
| More Dallas Love Field passengers since restrictions lifted | Associated Press (via AJC) | high | https://www.ajc.com/travel/more-dallas-love-field-passengers-since-restrictions-lifted/UAWilZ9wEuLKYMiVpzqxqI |
| Southwest meltdown came after years of tech failures | Dallas Morning News | high | https://dallasnews.com/business/airlines/2023/02/08/southwest-airlines-december-meltdown-came-after-years-of-tech-failures |
| Southwest Airlines | Wikipedia | medium | https://en.wikipedia.org/wiki/Southwest_Airlines |

### BB061 FedEx vs. UPS

| Source | Publisher | Reliability | Link |
|---|---|---|---|
| 7 things you didn't know about UPS and its browntail jets | UPS | high | https://about.ups.com/mx/en/our-stories/people-led/7-things-you-didnt-know-about-ups-and-its-browntail-jets.html |
| FedEx history | FedEx | high | https://fedex.com/en-us/about/history.html |
| 1997 United Parcel Service strike | Wikipedia | medium | https://en.wikipedia.org/wiki/1997_United_Parcel_Service_strike |
| United Parcel Service | Encyclopaedia Britannica | high | https://www.britannica.com/money/United-Parcel-Service |
| FedEx drives away from Amazon | Fortune | high | https://fortune.com/2019/08/07/fedex-amazon-deliveries/ |
| Will Amazon miss full access to UPS delivery? | RetailWire | medium | https://retailwire.com/discussion/will-amazon-miss-full-access-to-ups-delivery/ |

### BB062 Hilton vs. Marriott

| Source | Publisher | Reliability | Link |
|---|---|---|---|
| Marriott timeline | Marriott International | high | https://marriott.gcs-web.com/static-files/3b2157ac-3a64-4292-9e32-f058339d63eb |
| Marriott acquiring Starwood | Routledge (case study) | high | https://www.taylorfrancis.com/chapters/edit/10.4324/9781351188517-24/marriott-acquiring-starwood-heather-linton-fevzi-okumus-murat-kizildag |
| Steve Bollenbach's legacy | CoStar | high | https://www.costar.com/article/1158682855/steve-bollenbachs-legacy-lives-in-todays-hotel-deals |
| Hilton's massive IPO, 10 years later | Skift | high | https://skift.com/2023/12/11/hiltons-massive-ipo-10-years-later-top-takeaways |
| Marriott buys Starwood, becoming world's largest hotel chain | Associated Press (via The Daily Record) | high | https://thedailyrecord.com/2016/09/23/marriott-buys-starwood-becoming-worlds-largest-hotel-chain/ |
| Starwood acquisition ten years on | Everything PR | low | https://everything-pr.com/starwood-acquisition-marriott-big-dog |

### BB063 Airbnb vs. Traditional Hospitality

| Source | Publisher | Reliability | Link |
|---|---|---|---|
| Airbnb | Wikipedia | medium | https://en.wikipedia.org/wiki/Airbnb |
| How NYC hotels use regulations to block Airbnb competition | Washington Examiner | medium | https://www.washingtonexaminer.com/?p=3489916 |
| The most important story in hotels in 2019 | Skift | high | https://skift.com/2019/12/27/the-most-important-story-in-hotels-in-2019 |
| Airbnb share price more than doubles in first day | Skift | high | https://skift.com/2020/12/10/airbnb-share-price-more-than-doubles-in-first-day-of-historic-public-debut |
| New York's long battle against short-term rentals | Skift | high | https://skift.com/?p=704417 |

### BB064 CVS vs. Walgreens

| Source | Publisher | Reliability | Link |
|---|---|---|---|
| CVS acquisition of Aetna is a pivotal moment | CNBC | high | https://www.cnbc.com/2018/12/11/cvs-acquisition-of-aetna-is-a-pivotal-moment-in-its-history.html |
| CVS Health | Wikipedia | medium | https://en.wikipedia.org/wiki/CVS_Health |
| Walgreens Boots Alliance 2017 annual report | Walgreens Boots Alliance (SEC filing) | high | https://www.sec.gov/Archives/edgar/data/0001618921/000161892117000069/wba-2017831x10k.htm |
| Walgreens Boots Alliance secures clearance for Rite Aid stores | Walgreens Boots Alliance (SEC filing) | high | https://www.sec.gov/Archives/edgar/data/0001618921/000119312517287813/d451229dex991.htm |
| CVS Health completes acquisition of Aetna | CVS Health (press release) | high | https://investors.cvshealth.com/news/news-details/2018/CVS-Health-Completes-Acquisition-of-Aetna-Marking-the-Start-of-Transforming-the-Consumer-Health-Experience/default.aspx |
| Sycamore completes Walgreens acquisition, splits company | HLTH | medium | https://hlth.com/insights/news/sycamore-partners-completes-walgreens-acquisition-splits-company-into-five-entities-2025-08-29 |

### BB065 Macy's vs. Gimbels

| Source | Publisher | Reliability | Link |
|---|---|---|---|
| Yesterday's Milwaukee: Gimbels | Urban Milwaukee | medium | https://urbanmilwaukee.com/?p=160100 |
| The first Macy's Thanksgiving Day Parade | History.com (A&E) | high | https://history.com/news/the-first-macys-thanksgiving-day-parade |
| Iconic holiday department stores | AARP | medium | https://www.aarp.org/politics-society/history/info-2020/holiday-shopping-iconic-stores |
| Gimbels (closure) | WikiMili (Wikipedia mirror) | medium | https://wikimili.com/en/Gimbels |
| Macy's files for Chapter 11 | UPI | high | https://www.upi.com/Archives/1992/01/27/Macys-files-for-Chapter-11/2001696488400/ |
| Macy's | Encyclopaedia Britannica | high | https://www.britannica.com/money/Macys |

### BB066 Zara vs. H&M vs. Shein

| Source | Publisher | Reliability | Link |
|---|---|---|---|
| Zara at 50, milestone by milestone | FashionUnited | high | https://fashionunited.es/noticias/empresas/los-50-anos-de-zara-hito-a-hito/2025051645852 |
| Karl Lagerfeld once worked with H&M | Business Insider | high | https://businessinsider.in/karl-lagerfeld-once-worked-with-hm-to-make-fashion-more-approachable-but-he-said-he-was-ultimately-let-down-by-the-giant-retailer/amp_articleshow/68071585.cms |
| Unboxing Shein's Hong Kong IPO | The Wire China | high | https://www.thewirechina.com/2026/07/27/unboxing-sheins-hong-kong-ipo/ |
| Shein heads for Hong Kong IPO as growth slows | Caixin Global | high | https://www.caixinglobal.com/2026-08-21/in-depth-shein-heads-for-hong-kong-ipo-as-growth-slows-regulatory-pressure-mounts-102476516.html |
| Shein makes lackluster debut in Hong Kong | NPR | high | https://www.npr.org/2026/09/01/g-s1-141410/shein-ipo-hong-kong-stock-exchange |

### BB067 Budweiser vs. Miller

| Source | Publisher | Reliability | Link |
|---|---|---|---|
| Miller Lite | Wikipedia | medium | https://en.wikipedia.org/wiki/Miller_Lite |
| Hop Take: the light beer wars | VinePair | medium | https://vinepair.com/articles/hop-take-light-beer-wars-never-return |
| Mexico's Modelo dethrones Bud Light | Yahoo News | medium | https://ca.news.yahoo.com/mexicos-modelo-dethrones-bud-light-103739040.html |
| InBev completes acquisition of Anheuser-Busch | BevNET (company release) | high | https://www.bevnet.com/news/2008/11-19-2008-ab_inbev_complete_acquisition.asp |
| InBev | Wikipedia | medium | https://en.wikipedia.org/wiki/InBev |
| Modelo topples Bud Light for the year | Fox Business | medium | https://www.foxbusiness.com/markets/modelo-topples-bud-light-americas-best-selling-beer-year |

### BB068 Harley-Davidson vs. Indian Motorcycle

| Source | Publisher | Reliability | Link |
|---|---|---|---|
| The long, twisty ride of Indian Motorcycles | Hagerty | high | https://www.hagerty.co.uk/articles/the-long-twisty-ride-of-indian-motorcycles/ |
| Indian Motocycle history | New England Historical Society | medium | https://newenglandhistoricalsociety.com/tag/1930s/page/4/ |
| Harley-Davidson Inc. | Encyclopedia.com (International Directory of Company Histories) | high | https://www.encyclopedia.com/history/encyclopedias-almanacs-transcripts-and-maps/harley-davidson-inc |
| Indian Motorcycle | Wikipedia | medium | https://en.wikipedia.org/wiki/Indian_Motorcycle |
| Indian goes independent as Carolwood closes acquisition | Powersports Business | high | https://powersportsbusiness.com/top-stories/2026/02/03/indian-motorcycle-goes-independent-as-carolwood-lp-closes-acquisition/ |

### BB069 Carnival vs. Royal Caribbean

| Source | Publisher | Reliability | Link |
|---|---|---|---|
| Choppy start becomes profitable 50-year voyage | Miami Herald (via inkl) | high | https://www.inkl.com/news/choppy-start-becomes-profitable-50-year-voyage-for-carnival-cruise-line |
| P&O Princess agrees to Carnival's $5.3B offer | The Daily Record (AP) | high | https://thedailyrecord.com/2003/01/08/po-princess-cruises-agrees-to-carnival8217s-53b-takeover-offer/ |
| Coronavirus: a cruise timeline | Cruise.Blog | medium | https://cruise.blog/2021/02/these-cruise-lines-now-include-covid-19-terms-their-passenger-contracts |
| Carnival lost $10.2 billion last year | Fortune | high | https://fortune.com/tag/cruise-industry/page/4/ |
| Icon of the Seas | TIME | high | https://time.com/6992304/royal-caribbean-icon-of-the-seas/ |

### BB070 Moderna vs. Pfizer-BioNTech

| Source | Publisher | Reliability | Link |
|---|---|---|---|
| Moderna had the biggest biotech IPO ever | Fortune | high | https://fortune.com/2018/12/08/moderna-ipo-biotech-future/ |
| Pfizer and BioNTech announce agreement with U.S. government | Pfizer (press release) | high | https://www.pfizer.com/news/press-release/press-release-detail/pfizer-and-biontech-announce-agreement-us-government-600 |
| Are the two newly authorized COVID-19 vaccines safe and effective? | Massachusetts General Hospital | high | https://advances.massgeneral.org/pulmonary/article.aspx?id=1332 |
| Moderna sues Pfizer/BioNTech for patent infringement | Dawn (Reuters) | high | https://www.dawn.com/news/1706905/moderna-sues-pfizerbiontech-for-patent-infringement-over-covid-vaccine |
| HHS cancels mRNA vaccine projects worth about $500 million | Bloomberg Law | high | https://news.bloomberglaw.com/health-law-and-business/hhs-cancels-mrna-vaccine-projects-worth-about-500-million |
| Moderna to pay Roivant up to $2.25 billion to settle patent lawsuit | STAT (reprint) | high | https://law.illinois.edu/wp-content/uploads/2026/03/SherkowModernSTAT.pdf |
### Phase 5 caveats

- Deaths appear only as sourced fixed events with no gameplay effect: the Boeing 737 MAX crashes (BB059) and the Costa Concordia (BB069). No option involves harm.
- BB063 plays traditional hotels as one side; BB065's Gimbels side continues after its 1986 to 1987 closure only as labeled player-generated alternative history; BB068's Indian side is alternative history between 1953 and 1999.
- BB066 (Zara vs. H&M vs. Shein) is a three-way battle. Sources date Shein's founding to 2008 or 2012, flagged as contested; before then the Shein side is a labeled abstraction.
- BB067 reports the 2023 Bud Light boycott only by its sales effects; BB070 covers business strategy and gives no medical advice; U.S. health officials' 2025 mRNA decisions are reported, not judged.
- Low or medium sources (company-profile sites, Wikipedia mirrors) are each backed by a higher-rated source in the same campaign or flagged for the human fact-check.
- Several campaigns run to events in 2026 (Shein's Hong Kong listing, Indian's independence, the De Beers and Walgreens sales) and label what follows as open.

## Phase 6 campaigns BB071 to BB078: Modern Disruptors (2026-12-09)

Every round record cites sources stored in its own scenario. Sources are listed once per campaign. Reliability is Claude's rating; all are pending the human fact-check.

### BB071 Christie's vs. Sotheby's

| Source | Publisher | Reliability | Link |
|---|---|---|---|
| Sotheby's gets a new owner | Axios | high | https://www.axios.com/2019/06/17/sothebys-gets-a-new-owner |
| Former chairmen of Sotheby's and Christie's indicted | U.S. Department of Justice | high | https://www.justice.gov/archive/opa/pr/2001/May/199at.htm |
| Spotlight in auction price-fix scandal | The Irish Times | high | https://www.irishtimes.com/business/spotlight-in-auction-price-fix-scandal-now-on-christie-s-1.319921 |
| 25 years of art market scandals | Artnet News | high | https://news.artnet.com/art-world/collusion-evasion-and-theft-25-years-in-art-market-scandals-2674213 |
| Sotheby's to be taken private | NZ Herald (Washington Post) | high | https://nzherald.co.nz/business/sothebys-auction-house-to-be-taken-private-in-56-billion-sale/FUTBPCVO7GYQWISPSO45TC57SU |
| Sotheby's annual loss more than doubles | The Irish Times | high | https://www.irishtimes.com/business/2025/09/11/sothebys-annual-loss-more-than-doubles-to-248m |

### BB072 De Beers vs. the Diamond Market

| Source | Publisher | Reliability | Link |
|---|---|---|---|
| Supplier of Choice: ten years on | JCK | high | https://www.jckonline.com/?p=25256 |
| De Beers Centenary AG pleads guilty to price-fixing indictment | U.S. Department of Justice | high | https://www.justice.gov/archive/atr/public/press_releases/2004/204592.pdf |
| Anglo American mulling $1B De Beers sale | Rapaport | high | https://rapaport.com/news/anglo-american-mulling-1b-de-beers-sale-report/ |
| The future is mined: Lightbox to close | IDEX Online | high | https://www.idexonline.com/FullArticle?Id=50437 |

### BB073 Bacardi vs. Pernod Ricard

| Source | Publisher | Reliability | Link |
|---|---|---|---|
| Havana Club | Wikipedia | medium | https://en.wikipedia.org/wiki/Havana_Club |
| Cuban rum executive briefing | U.S. International Trade Commission | high | https://usitc.gov/sites/default/files/publications/332/executive_briefings/cuban_rum_ebot_final.pdf |
| Cuba's rum battle and the embargo | Quartz | high | https://qz.com/603330/cubas-rum-battle-is-a-reminder-that-the-embargo-is-still-quite-real |
| Pernod Ricard, Cubaexport granted U.S. trademark | Cigar Aficionado | medium | https://www.cigaraficionado.com/index.php/article/pernod-ricard-cubaexport-granted-us-trademark-for-havana-club-rum-18619 |
| Bacardi loses Fourth Circuit Havana Club appeal | Lawyer Monthly | high | https://www.lawyer-monthly.com/2026/06/bacardi-fourth-circuit-havana-club-trademark-appeal/ |

### BB074 Chobani vs. Dannon vs. Yoplait

| Source | Publisher | Reliability | Link |
|---|---|---|---|
| Chobani's Hamdi Ulukaya: dairy boy made good | Inc. | high | https://inc.com/kimberly-weisul/chobanis-hamdi-ulukaya-dairy-boy-made-good.html |
| The billionaire behind Chobani | Star Tribune (Bloomberg) | high | https://www.startribune.com/the-billionaire-behind-chobani/171264611 |
| Charting Greek yogurt's amazing rise | ABC News | high | https://abcnews.go.com/blogs/lifestyle/2014/01/charting-greek-yogurts-amazing-rise |
| Chobani CEO on TPG's mega-investment | Fortune | high | https://fortune.com/2014/04/25/exclusive-chobani-ceo-on-tpgs-mega-investment/ |
| General Mills finalizes sale to Lactalis | Star Tribune | high | https://www.startribune.com/general-mills-yogurt-yoplait-sale-lactalis-usa-minnetonka-office-gogurt-mountain-high/601384023 |

### BB075 WeWork vs. Traditional Office Space

| Source | Publisher | Reliability | Link |
|---|---|---|---|
| Former WeWork CEO aims to buy back company | Yahoo Finance | medium | https://au.finance.yahoo.com/video/former-wework-ceo-aims-buy-161237367.html |
| WeWork through the years | CoStar | high | https://costar.com/article/455728088 |
| WeWork emerges from bankruptcy: timeline | Reuters (via Yahoo) | high | https://ca.finance.yahoo.com/news/wework-emerges-bankruptcy-ceo-tolley-171957408.html |
| Office vacancies hit an all-time high | Fortune (Moody's) | high | https://fortune.com/2024/07/02/office-vacancies-all-time-high-moodys/ |

### BB076 Building Las Vegas

| Source | Publisher | Reliability | Link |
|---|---|---|---|
| Fifty years ago, Jay Sarno opened Caesars Palace | The Mob Museum | high | https://themobmuseum.org/blog/fifty-years-ago-jay-sarno-opened-caesars-palace-changed-face-las-vegas/ |
| MGM Grand fire | Wikipedia | medium | https://en.wikipedia.org/wiki/MGM_Grand_fire |
| MGM Grand to buy Mirage for $4.4 billion | CNNfn | high | https://money.cnn.com/2000/03/06/deals/mgm/ |
| Casino companies gear up for consolidation | Las Vegas Sun | high | https://m.lasvegassun.com/news/2004/dec/30/year-saw-casino-companies-gearing-up-for-consolida/ |
| A private equity gamble in Vegas gone wrong | Fortune | high | https://fortune.com/2015/06/05/caesars-losing-las-vegas/ |
| Eldorado completes Caesars deal | Bloomberg (via WealthManagement) | high | https://www.wealthmanagement.com/estate-planning/eldorado-completes-caesars-deal-becoming-new-casino-powerhouse |

### BB077 The Crypto Exchange Wars

| Source | Publisher | Reliability | Link |
|---|---|---|---|
| Coinbase direct listing steadies crypto industry | Global Finance | medium | https://gfmag.com/features/coinbase-direct-listing-steadies-crypto-industry/ |
| Nine things we know about Coinbase's debut | CoinMarketCap Academy | medium | https://coinmarketcap.com/academy/article/nine-things-we-know-about-coinbases-stock-market-debut |
| Binance pulls out of deal to rescue FTX | Fortune (AP) | high | https://fortune.com/crypto/2022/11/10/bitcoin-plunges-multi-year-low-cz-binance-pulls-out-deal-rescue-sam-bankman-fried-ftx-exchange/ |
| Binance timeline to settlement | Cointelegraph | medium | https://cointelegraph.com/news/binance-timeline-settlement-us-government |
| SEC v. Coinbase documents | NYU SEED | high | https://research.seed.law.nyu.edu/Search/DocumentDetail/6733/7834/12012 |
| Trump pardons Binance founder | Fortune | high | https://fortune.com/crypto/2025/10/23/binance-changpeng-zhao-cz-pardon-president-donald-trump/ |

### BB078 GoPro vs. the Action Camera Market

| Source | Publisher | Reliability | Link |
|---|---|---|---|
| The rise and fall of GoPro | Fstoppers | medium | https://fstoppers.com/originals/rise-and-fall-gopro-how-company-defined-action-camera-ran-out-road-902796 |
| GoPro announces preliminary fourth quarter 2017 results | GoPro (press release) | high | https://investor.gopro.com/press-releases/press-release-details/2018/GoPro-Announces-Preliminary-Fourth-Quarter-2017-Results/ |
| GoPro 2023 annual report | GoPro (SEC filing) | high | https://www.sec.gov/Archives/edgar/data/1500435/000150043524000021/gpro-20231231.htm |
| GoPro | Wikipedia | medium | https://en.wikipedia.org/wiki/GoPro |
| GoPro lost a legal battle to stop Insta360 | Tom's Guide | high | https://www.tomsguide.com/cameras-photography/gopro-action-cameras/gopro-just-lost-a-legal-battle-to-stop-insta360-selling-you-its-action-cameras-why-thats-a-win-for-the-industry |
### Phase 6 caveats

- Illegal conduct is never offered as a choice. BB071's commission conspiracy, BB072's 2004 guilty plea and BB077's 2023 settlement appear only in the record; options are lawful business moves.
- Two-sided framings chosen by Claude because the registry listed one side: BB076 plays MGM against Caesars; BB077 plays Coinbase against Binance; BB072 plays De Beers against 'The challengers' (independent miners, then lab-grown producers); BB078 plays GoPro against 'Action camera rivals' (DJI, Insta360). All are labeled in the campaigns.
- BB074 (Chobani vs. Dannon vs. Yoplait) is a three-way battle.
- BB073 reports court rulings in the Havana Club dispute as decided and takes no side on ownership; BB077 reports the 2025 dismissals and pardon without judgment.
- BB076 shows the 1980 MGM Grand fire only as a fixed historical event with no effect; the game does not simulate gambling.

## Fact-check of dated 2025-2026 claims (Claude, 2026-12-11)
All 27 dated 2025-2026 `factualClaims` in the 37 recent scenarios were checked by web search; 27 of 27 confirmed, no text changes. Details, verdicts and confirming URLs: `docs/FACT_CHECK_2025_2026.md`. Registry status is unchanged.
