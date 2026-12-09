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
