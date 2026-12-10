import { CampaignDetail, CampaignRecord, Collection, parseScenario, type Scenario } from '@bb/schema';
import registry from '../../../content/registry/campaigns.json';
import collections from '../../../content/registry/collections.json';
import logoManifest from '../../../content/logos.json';
// <generated: scripts/gen-content-index.py>
import s_fizz_frontier from '../../../content/scenarios/fizz-frontier.json';
import s_coca_cola_vs_pepsi from '../../../content/scenarios/coca-cola-vs-pepsi.json';
import s_nike_vs_adidas from '../../../content/scenarios/nike-vs-adidas.json';
import s_spin_cycle from '../../../content/scenarios/spin-cycle.json';
import s_heat_check from '../../../content/scenarios/heat-check.json';
import s_bb001_s01_pepsi_challenge from '../../../content/scenarios/bb001-s01-pepsi-challenge.json';
import s_bb001_s02_diet_cola_battle from '../../../content/scenarios/bb001-s02-diet-cola-battle.json';
import s_bb001_s03_celebrity_advantage from '../../../content/scenarios/bb001-s03-celebrity-advantage.json';
import s_bb001_s04_new_coke_decision from '../../../content/scenarios/bb001-s04-new-coke-decision.json';
import s_bb001_s05_global_domination from '../../../content/scenarios/bb001-s05-global-domination.json';
import s_bb002_s01_the_rookie from '../../../content/scenarios/bb002-s01-the-rookie.json';
import s_bb002_s02_aerobics_and_air from '../../../content/scenarios/bb002-s02-aerobics-and-air.json';
import s_bb002_s03_just_do_it from '../../../content/scenarios/bb002-s03-just-do-it.json';
import s_bb002_s04_the_turnaround from '../../../content/scenarios/bb002-s04-the-turnaround.json';
import s_bb002_s05_the_world_game from '../../../content/scenarios/bb002-s05-the-world-game.json';
import s_bb003_s01_subscription_bet from '../../../content/scenarios/bb003-s01-subscription-bet.json';
import s_bb003_s02_mailbox_vs_megastore from '../../../content/scenarios/bb003-s02-mailbox-vs-megastore.json';
import s_bb003_s03_late_fee_war from '../../../content/scenarios/bb003-s03-late-fee-war.json';
import s_bb003_s04_total_access from '../../../content/scenarios/bb003-s04-total-access.json';
import s_bb003_s05_streams_and_kiosks from '../../../content/scenarios/bb003-s05-streams-and-kiosks.json';
import s_bb004_s01_have_it_your_way from '../../../content/scenarios/bb004-s01-have-it-your-way.json';
import s_bb004_s02_battle_of_the_burgers from '../../../content/scenarios/bb004-s02-battle-of-the-burgers.json';
import s_bb004_s03_wheres_herb from '../../../content/scenarios/bb004-s03-wheres-herb.json';
import s_bb004_s04_new_owners from '../../../content/scenarios/bb004-s04-new-owners.json';
import s_bb004_s05_grown_up_burgers from '../../../content/scenarios/bb004-s05-grown-up-burgers.json';
import s_bb005_s01_two_ninety_nine from '../../../content/scenarios/bb005-s01-two-ninety-nine.json';
import s_bb005_s02_final_fantasy_moves from '../../../content/scenarios/bb005-s02-final-fantasy-moves.json';
import s_bb005_s03_the_dvd_player from '../../../content/scenarios/bb005-s03-the-dvd-player.json';
import s_bb005_s04_motion_vs_power from '../../../content/scenarios/bb005-s04-motion-vs-power.json';
import s_bb005_s05_the_switch from '../../../content/scenarios/bb005-s05-the-switch.json';
import s_bb006_s01_america_runs_on_dunkin from '../../../content/scenarios/bb006-s01-america-runs-on-dunkin.json';
import s_bb006_s02_back_to_basics from '../../../content/scenarios/bb006-s02-back-to-basics.json';
import s_bb006_s03_going_public from '../../../content/scenarios/bb006-s03-going-public.json';
import s_bb006_s04_the_app from '../../../content/scenarios/bb006-s04-the-app.json';
import s_bb006_s05_dropping_the_donuts from '../../../content/scenarios/bb006-s05-dropping-the-donuts.json';
import s_bb007_s01_nineteen_eighty_four from '../../../content/scenarios/bb007-s01-nineteen-eighty-four.json';
import s_bb007_s02_look_and_feel from '../../../content/scenarios/bb007-s02-look-and-feel.json';
import s_bb007_s03_windows_95 from '../../../content/scenarios/bb007-s03-windows-95.json';
import s_bb007_s04_the_investment from '../../../content/scenarios/bb007-s04-the-investment.json';
import s_bb007_s05_pockets from '../../../content/scenarios/bb007-s05-pockets.json';
import s_bb008_s01_the_marvel_age from '../../../content/scenarios/bb008-s01-the-marvel-age.json';
import s_bb008_s02_hollywood_calling from '../../../content/scenarios/bb008-s02-hollywood-calling.json';
import s_bb008_s03_boom_and_bust from '../../../content/scenarios/bb008-s03-boom-and-bust.json';
import s_bb008_s04_betting_the_characters from '../../../content/scenarios/bb008-s04-betting-the-characters.json';
import s_bb008_s05_shared_universes from '../../../content/scenarios/bb008-s05-shared-universes.json';
import s_bb009_s01_the_diaper_war from '../../../content/scenarios/bb009-s01-the-diaper-war.json';
import s_bb009_s02_buying_jet from '../../../content/scenarios/bb009-s02-buying-jet.json';
import s_bb009_s03_whole_foods from '../../../content/scenarios/bb009-s03-whole-foods.json';
import s_bb009_s04_one_day from '../../../content/scenarios/bb009-s04-one-day.json';
import s_bb009_s05_walmart_plus from '../../../content/scenarios/bb009-s05-walmart-plus.json';
import s_bb010_s01_the_touchscreen from '../../../content/scenarios/bb010-s01-the-touchscreen.json';
import s_bb010_s02_the_app_store from '../../../content/scenarios/bb010-s02-the-app-store.json';
import s_bb010_s03_the_peak from '../../../content/scenarios/bb010-s03-the-peak.json';
import s_bb010_s04_the_outage from '../../../content/scenarios/bb010-s04-the-outage.json';
import s_bb010_s05_blackberry_10 from '../../../content/scenarios/bb010-s05-blackberry-10.json';
import s_bb011_s01_thirty_minutes from '../../../content/scenarios/bb011-s01-thirty-minutes.json';
import s_bb011_s02_pizza_wars from '../../../content/scenarios/bb011-s02-pizza-wars.json';
import s_bb011_s03_stuffed_crust from '../../../content/scenarios/bb011-s03-stuffed-crust.json';
import s_bb011_s04_oh_yes_we_did from '../../../content/scenarios/bb011-s04-oh-yes-we-did.json';
import s_bb011_s05_pizza_tech from '../../../content/scenarios/bb011-s05-pizza-tech.json';
import s_bb012_s01_gives_you_wings from '../../../content/scenarios/bb012-s01-gives-you-wings.json';
import s_bb012_s02_unleash_the_beast from '../../../content/scenarios/bb012-s02-unleash-the-beast.json';
import s_bb012_s03_distribution_wars from '../../../content/scenarios/bb012-s03-distribution-wars.json';
import s_bb012_s04_edge_of_space from '../../../content/scenarios/bb012-s04-edge-of-space.json';
import s_bb012_s05_the_coca_cola_deal from '../../../content/scenarios/bb012-s05-the-coca-cola-deal.json';
import s_bb013_s01_opening_day from '../../../content/scenarios/bb013-s01-opening-day.json';
import s_bb013_s02_billion_dollar_discounters from '../../../content/scenarios/bb013-s02-billion-dollar-discounters.json';
import s_bb013_s03_supercenters from '../../../content/scenarios/bb013-s03-supercenters.json';
import s_bb013_s04_expect_more from '../../../content/scenarios/bb013-s04-expect-more.json';
import s_bb013_s05_same_day from '../../../content/scenarios/bb013-s05-same-day.json';
import s_bb014_s01_the_colonels_recipe from '../../../content/scenarios/bb014-s01-the-colonels-recipe.json';
import s_bb014_s02_conglomerate_chicken from '../../../content/scenarios/bb014-s02-conglomerate-chicken.json';
import s_bb014_s03_out_of_the_mall from '../../../content/scenarios/bb014-s03-out-of-the-mall.json';
import s_bb014_s04_eat_mor_chikin from '../../../content/scenarios/bb014-s04-eat-mor-chikin.json';
import s_bb014_s05_the_colonel_returns from '../../../content/scenarios/bb014-s05-the-colonel-returns.json';
import s_bb015_s01_milky_way_to_mms from '../../../content/scenarios/bb015-s01-milky-way-to-mms.json';
import s_bb015_s02_the_brand_that_didnt_advertise from '../../../content/scenarios/bb015-s02-the-brand-that-didnt-advertise.json';
import s_bb015_s03_ets_favorite_candy from '../../../content/scenarios/bb015-s03-ets-favorite-candy.json';
import s_bb015_s04_not_for_sale from '../../../content/scenarios/bb015-s04-not-for-sale.json';
import s_bb015_s05_snacking_powerhouse from '../../../content/scenarios/bb015-s05-snacking-powerhouse.json';
import s_bb016_s01_dolls_and_soldiers from '../../../content/scenarios/bb016-s01-dolls-and-soldiers.json';
import s_bb016_s02_small_figures from '../../../content/scenarios/bb016-s02-small-figures.json';
import s_bb016_s03_the_merger_that_wasnt from '../../../content/scenarios/bb016-s03-the-merger-that-wasnt.json';
import s_bb016_s04_deals_from_hell from '../../../content/scenarios/bb016-s04-deals-from-hell.json';
import s_bb016_s05_princesses from '../../../content/scenarios/bb016-s05-princesses.json';
import s_bb017_s01_fifty_nine_cents from '../../../content/scenarios/bb017-s01-fifty-nine-cents.json';
import s_bb017_s02_the_mcdonalds_money from '../../../content/scenarios/bb017-s02-the-mcdonalds-money.json';
import s_bb017_s03_going_public from '../../../content/scenarios/bb017-s03-going-public.json';
import s_bb017_s04_doritos_locos from '../../../content/scenarios/bb017-s04-doritos-locos.json';
import s_bb017_s05_the_ceo_switch from '../../../content/scenarios/bb017-s05-the-ceo-switch.json';
import s_bb018_s01_made_up_names from '../../../content/scenarios/bb018-s01-made-up-names.json';
import s_bb018_s02_the_doughboy from '../../../content/scenarios/bb018-s02-the-doughboy.json';
import s_bb018_s03_growing_pains from '../../../content/scenarios/bb018-s03-growing-pains.json';
import s_bb018_s04_sold from '../../../content/scenarios/bb018-s04-sold.json';
import s_bb018_s05_pints_under_pressure from '../../../content/scenarios/bb018-s05-pints-under-pressure.json';
import s_bb019_s01_two_shops from '../../../content/scenarios/bb019-s01-two-shops.json';
import s_bb019_s02_fleece from '../../../content/scenarios/bb019-s02-fleece.json';
import s_bb019_s03_street_and_organic from '../../../content/scenarios/bb019-s03-street-and-organic.json';
import s_bb019_s04_restated from '../../../content/scenarios/bb019-s04-restated.json';
import s_bb019_s05_dont_buy_this_jacket from '../../../content/scenarios/bb019-s05-dont-buy-this-jacket.json';
import s_bb020_s01_battle_creek from '../../../content/scenarios/bb020-s01-battle-creek.json';
import s_bb020_s02_breakfast_of_champions from '../../../content/scenarios/bb020-s02-breakfast-of-champions.json';
import s_bb020_s03_theyre_great from '../../../content/scenarios/bb020-s03-theyre-great.json';
import s_bb020_s04_shared_monopoly from '../../../content/scenarios/bb020-s04-shared-monopoly.json';
import s_bb020_s05_price_war from '../../../content/scenarios/bb020-s05-price-war.json';
import s_bb021_s01_pizza_marines from '../../../content/scenarios/bb021-s01-pizza-marines.json';
import s_bb021_s02_toasty from '../../../content/scenarios/bb021-s02-toasty.json';
import s_bb021_s03_the_ovens from '../../../content/scenarios/bb021-s03-the-ovens.json';
import s_bb021_s04_meat_no_meat from '../../../content/scenarios/bb021-s04-meat-no-meat.json';
import s_bb021_s05_franchisees from '../../../content/scenarios/bb021-s05-franchisees.json';
import s_bb022_s01_rivets from '../../../content/scenarios/bb022-s01-rivets.json';
import s_bb022_s02_zippers_and_cowboys from '../../../content/scenarios/bb022-s02-zippers-and-cowboys.json';
import s_bb022_s03_blue_jean_nation from '../../../content/scenarios/bb022-s03-blue-jean-nation.json';
import s_bb022_s04_501_blues from '../../../content/scenarios/bb022-s04-501-blues.json';
import s_bb022_s05_squeezed from '../../../content/scenarios/bb022-s05-squeezed.json';
import s_bb023_s01_salon_to_saks from '../../../content/scenarios/bb023-s01-salon-to-saks.json';
import s_bb023_s02_science_of_beauty from '../../../content/scenarios/bb023-s02-science-of-beauty.json';
import s_bb023_s03_worth_it from '../../../content/scenarios/bb023-s03-worth-it.json';
import s_bb023_s04_buying_brands from '../../../content/scenarios/bb023-s04-buying-brands.json';
import s_bb023_s05_arms_race from '../../../content/scenarios/bb023-s05-arms-race.json';
import s_bb024_s01_trunks from '../../../content/scenarios/bb024-s01-trunks.json';
import s_bb024_s02_bamboo from '../../../content/scenarios/bb024-s02-bamboo.json';
import s_bb024_s03_family_feuds from '../../../content/scenarios/bb024-s03-family-feuds.json';
import s_bb024_s04_runways from '../../../content/scenarios/bb024-s04-runways.json';
import s_bb024_s05_handbag_war from '../../../content/scenarios/bb024-s05-handbag-war.json';
import s_bb025_s01_wings_and_weck from '../../../content/scenarios/bb025-s01-wings-and-weck.json';
import s_bb025_s02_new_names from '../../../content/scenarios/bb025-s02-new-names.json';
import s_bb025_s03_boneless from '../../../content/scenarios/bb025-s03-boneless.json';
import s_bb025_s04_activists from '../../../content/scenarios/bb025-s04-activists.json';
import s_bb025_s05_wing_prices from '../../../content/scenarios/bb025-s05-wing-prices.json';
import s_bb026_s01_the_black_box from '../../../content/scenarios/bb026-s01-the-black-box.json';
import s_bb026_s02_head_start from '../../../content/scenarios/bb026-s02-head-start.json';
import s_bb026_s03_motion_and_outage from '../../../content/scenarios/bb026-s03-motion-and-outage.json';
import s_bb026_s04_e3_2013 from '../../../content/scenarios/bb026-s04-e3-2013.json';
import s_bb026_s05_buying_the_library from '../../../content/scenarios/bb026-s05-buying-the-library.json';
import s_bb027_s01_black_cars from '../../../content/scenarios/bb027-s01-black-cars.json';
import s_bb027_s02_dirty_tricks from '../../../content/scenarios/bb027-s02-dirty-tricks.json';
import s_bb027_s03_deleteuber from '../../../content/scenarios/bb027-s03-deleteuber.json';
import s_bb027_s04_going_public from '../../../content/scenarios/bb027-s04-going-public.json';
import s_bb027_s05_contractors from '../../../content/scenarios/bb027-s05-contractors.json';
import s_bb028_s01_disappearing from '../../../content/scenarios/bb028-s01-disappearing.json';
import s_bb028_s02_three_billion from '../../../content/scenarios/bb028-s02-three-billion.json';
import s_bb028_s03_clones from '../../../content/scenarios/bb028-s03-clones.json';
import s_bb028_s04_ipo from '../../../content/scenarios/bb028-s04-ipo.json';
import s_bb028_s05_redesign from '../../../content/scenarios/bb028-s05-redesign.json';
import s_bb029_s01_lip_sync from '../../../content/scenarios/bb029-s01-lip-sync.json';
import s_bb029_s02_the_merger from '../../../content/scenarios/bb029-s02-the-merger.json';
import s_bb029_s03_reels from '../../../content/scenarios/bb029-s03-reels.json';
import s_bb029_s04_a_billion_each from '../../../content/scenarios/bb029-s04-a-billion-each.json';
import s_bb029_s05_sell_or_ban from '../../../content/scenarios/bb029-s05-sell-or-ban.json';
import s_bb030_s01_tidal_wave from '../../../content/scenarios/bb030-s01-tidal-wave.json';
import s_bb030_s02_catching_up from '../../../content/scenarios/bb030-s02-catching-up.json';
import s_bb030_s03_free from '../../../content/scenarios/bb030-s03-free.json';
import s_bb030_s04_the_trial from '../../../content/scenarios/bb030-s04-the-trial.json';
import s_bb030_s05_remedies from '../../../content/scenarios/bb030-s05-remedies.json';
import s_bb031_s01_auctionweb from '../../../content/scenarios/bb031-s01-auctionweb.json';
import s_bb031_s02_billpoint from '../../../content/scenarios/bb031-s02-billpoint.json';
import s_bb031_s03_buy_the_rival from '../../../content/scenarios/bb031-s03-buy-the-rival.json';
import s_bb031_s04_parent_and_child from '../../../content/scenarios/bb031-s04-parent-and-child.json';
import s_bb031_s05_the_divorce from '../../../content/scenarios/bb031-s05-the-divorce.json';
import s_bb032_s01_dorm_room from '../../../content/scenarios/bb032-s01-dorm-room.json';
import s_bb032_s02_metallica from '../../../content/scenarios/bb032-s02-metallica.json';
import s_bb032_s03_the_ruling from '../../../content/scenarios/bb032-s03-the-ruling.json';
import s_bb032_s04_ninety_nine_cents from '../../../content/scenarios/bb032-s04-ninety-nine-cents.json';
import s_bb032_s05_suing_fans from '../../../content/scenarios/bb032-s05-suing-fans.json';
import s_bb033_s01_after_eniac from '../../../content/scenarios/bb033-s01-after-eniac.json';
import s_bb033_s02_election_night from '../../../content/scenarios/bb033-s02-election-night.json';
import s_bb033_s03_the_workhorse from '../../../content/scenarios/bb033-s03-the-workhorse.json';
import s_bb033_s04_five_billion from '../../../content/scenarios/bb033-s04-five-billion.json';
import s_bb033_s05_the_bunch from '../../../content/scenarios/bb033-s05-the-bunch.json';
import s_bb034_s01_roadster from '../../../content/scenarios/bb034-s01-roadster.json';
import s_bb034_s02_silicon_valley from '../../../content/scenarios/bb034-s02-silicon-valley.json';
import s_bb034_s03_model_s from '../../../content/scenarios/bb034-s03-model-s.json';
import s_bb034_s04_model_3_and_bolt from '../../../content/scenarios/bb034-s04-model-3-and-bolt.json';
import s_bb034_s05_price_war from '../../../content/scenarios/bb034-s05-price-war.json';
import s_bb035_s01_three_failures from '../../../content/scenarios/bb035-s01-three-failures.json';
import s_bb035_s02_welcome_to_the_club from '../../../content/scenarios/bb035-s02-welcome-to-the-club.json';
import s_bb035_s03_fly_it_again from '../../../content/scenarios/bb035-s03-fly-it-again.json';
import s_bb035_s04_the_moon_contract from '../../../content/scenarios/bb035-s04-the-moon-contract.json';
import s_bb035_s05_new_glenn from '../../../content/scenarios/bb035-s05-new-glenn.json';
import d_BB001 from '../../../content/campaigns/BB001.json';
import d_BB002 from '../../../content/campaigns/BB002.json';
import d_BB003 from '../../../content/campaigns/BB003.json';
import d_BB004 from '../../../content/campaigns/BB004.json';
import d_BB005 from '../../../content/campaigns/BB005.json';
import d_BB006 from '../../../content/campaigns/BB006.json';
import d_BB007 from '../../../content/campaigns/BB007.json';
import d_BB008 from '../../../content/campaigns/BB008.json';
import d_BB009 from '../../../content/campaigns/BB009.json';
import d_BB010 from '../../../content/campaigns/BB010.json';
import d_BB011 from '../../../content/campaigns/BB011.json';
import d_BB012 from '../../../content/campaigns/BB012.json';
import d_BB013 from '../../../content/campaigns/BB013.json';
import d_BB014 from '../../../content/campaigns/BB014.json';
import d_BB015 from '../../../content/campaigns/BB015.json';
import d_BB016 from '../../../content/campaigns/BB016.json';
import d_BB017 from '../../../content/campaigns/BB017.json';
import d_BB018 from '../../../content/campaigns/BB018.json';
import d_BB019 from '../../../content/campaigns/BB019.json';
import d_BB020 from '../../../content/campaigns/BB020.json';
import d_BB021 from '../../../content/campaigns/BB021.json';
import d_BB022 from '../../../content/campaigns/BB022.json';
import d_BB023 from '../../../content/campaigns/BB023.json';
import d_BB024 from '../../../content/campaigns/BB024.json';
import d_BB025 from '../../../content/campaigns/BB025.json';
import d_BB026 from '../../../content/campaigns/BB026.json';
import d_BB027 from '../../../content/campaigns/BB027.json';
import d_BB028 from '../../../content/campaigns/BB028.json';
import d_BB029 from '../../../content/campaigns/BB029.json';
import d_BB030 from '../../../content/campaigns/BB030.json';
import d_BB031 from '../../../content/campaigns/BB031.json';
import d_BB032 from '../../../content/campaigns/BB032.json';
import d_BB033 from '../../../content/campaigns/BB033.json';
import d_BB034 from '../../../content/campaigns/BB034.json';
import d_BB035 from '../../../content/campaigns/BB035.json';
const SCENARIO_FILES: unknown[] = [s_fizz_frontier, s_coca_cola_vs_pepsi, s_nike_vs_adidas, s_spin_cycle, s_heat_check, s_bb001_s01_pepsi_challenge, s_bb001_s02_diet_cola_battle, s_bb001_s03_celebrity_advantage, s_bb001_s04_new_coke_decision, s_bb001_s05_global_domination, s_bb002_s01_the_rookie, s_bb002_s02_aerobics_and_air, s_bb002_s03_just_do_it, s_bb002_s04_the_turnaround, s_bb002_s05_the_world_game, s_bb003_s01_subscription_bet, s_bb003_s02_mailbox_vs_megastore, s_bb003_s03_late_fee_war, s_bb003_s04_total_access, s_bb003_s05_streams_and_kiosks, s_bb004_s01_have_it_your_way, s_bb004_s02_battle_of_the_burgers, s_bb004_s03_wheres_herb, s_bb004_s04_new_owners, s_bb004_s05_grown_up_burgers, s_bb005_s01_two_ninety_nine, s_bb005_s02_final_fantasy_moves, s_bb005_s03_the_dvd_player, s_bb005_s04_motion_vs_power, s_bb005_s05_the_switch, s_bb006_s01_america_runs_on_dunkin, s_bb006_s02_back_to_basics, s_bb006_s03_going_public, s_bb006_s04_the_app, s_bb006_s05_dropping_the_donuts, s_bb007_s01_nineteen_eighty_four, s_bb007_s02_look_and_feel, s_bb007_s03_windows_95, s_bb007_s04_the_investment, s_bb007_s05_pockets, s_bb008_s01_the_marvel_age, s_bb008_s02_hollywood_calling, s_bb008_s03_boom_and_bust, s_bb008_s04_betting_the_characters, s_bb008_s05_shared_universes, s_bb009_s01_the_diaper_war, s_bb009_s02_buying_jet, s_bb009_s03_whole_foods, s_bb009_s04_one_day, s_bb009_s05_walmart_plus, s_bb010_s01_the_touchscreen, s_bb010_s02_the_app_store, s_bb010_s03_the_peak, s_bb010_s04_the_outage, s_bb010_s05_blackberry_10, s_bb011_s01_thirty_minutes, s_bb011_s02_pizza_wars, s_bb011_s03_stuffed_crust, s_bb011_s04_oh_yes_we_did, s_bb011_s05_pizza_tech, s_bb012_s01_gives_you_wings, s_bb012_s02_unleash_the_beast, s_bb012_s03_distribution_wars, s_bb012_s04_edge_of_space, s_bb012_s05_the_coca_cola_deal, s_bb013_s01_opening_day, s_bb013_s02_billion_dollar_discounters, s_bb013_s03_supercenters, s_bb013_s04_expect_more, s_bb013_s05_same_day, s_bb014_s01_the_colonels_recipe, s_bb014_s02_conglomerate_chicken, s_bb014_s03_out_of_the_mall, s_bb014_s04_eat_mor_chikin, s_bb014_s05_the_colonel_returns, s_bb015_s01_milky_way_to_mms, s_bb015_s02_the_brand_that_didnt_advertise, s_bb015_s03_ets_favorite_candy, s_bb015_s04_not_for_sale, s_bb015_s05_snacking_powerhouse, s_bb016_s01_dolls_and_soldiers, s_bb016_s02_small_figures, s_bb016_s03_the_merger_that_wasnt, s_bb016_s04_deals_from_hell, s_bb016_s05_princesses, s_bb017_s01_fifty_nine_cents, s_bb017_s02_the_mcdonalds_money, s_bb017_s03_going_public, s_bb017_s04_doritos_locos, s_bb017_s05_the_ceo_switch, s_bb018_s01_made_up_names, s_bb018_s02_the_doughboy, s_bb018_s03_growing_pains, s_bb018_s04_sold, s_bb018_s05_pints_under_pressure, s_bb019_s01_two_shops, s_bb019_s02_fleece, s_bb019_s03_street_and_organic, s_bb019_s04_restated, s_bb019_s05_dont_buy_this_jacket, s_bb020_s01_battle_creek, s_bb020_s02_breakfast_of_champions, s_bb020_s03_theyre_great, s_bb020_s04_shared_monopoly, s_bb020_s05_price_war, s_bb021_s01_pizza_marines, s_bb021_s02_toasty, s_bb021_s03_the_ovens, s_bb021_s04_meat_no_meat, s_bb021_s05_franchisees, s_bb022_s01_rivets, s_bb022_s02_zippers_and_cowboys, s_bb022_s03_blue_jean_nation, s_bb022_s04_501_blues, s_bb022_s05_squeezed, s_bb023_s01_salon_to_saks, s_bb023_s02_science_of_beauty, s_bb023_s03_worth_it, s_bb023_s04_buying_brands, s_bb023_s05_arms_race, s_bb024_s01_trunks, s_bb024_s02_bamboo, s_bb024_s03_family_feuds, s_bb024_s04_runways, s_bb024_s05_handbag_war, s_bb025_s01_wings_and_weck, s_bb025_s02_new_names, s_bb025_s03_boneless, s_bb025_s04_activists, s_bb025_s05_wing_prices, s_bb026_s01_the_black_box, s_bb026_s02_head_start, s_bb026_s03_motion_and_outage, s_bb026_s04_e3_2013, s_bb026_s05_buying_the_library, s_bb027_s01_black_cars, s_bb027_s02_dirty_tricks, s_bb027_s03_deleteuber, s_bb027_s04_going_public, s_bb027_s05_contractors, s_bb028_s01_disappearing, s_bb028_s02_three_billion, s_bb028_s03_clones, s_bb028_s04_ipo, s_bb028_s05_redesign, s_bb029_s01_lip_sync, s_bb029_s02_the_merger, s_bb029_s03_reels, s_bb029_s04_a_billion_each, s_bb029_s05_sell_or_ban, s_bb030_s01_tidal_wave, s_bb030_s02_catching_up, s_bb030_s03_free, s_bb030_s04_the_trial, s_bb030_s05_remedies, s_bb031_s01_auctionweb, s_bb031_s02_billpoint, s_bb031_s03_buy_the_rival, s_bb031_s04_parent_and_child, s_bb031_s05_the_divorce, s_bb032_s01_dorm_room, s_bb032_s02_metallica, s_bb032_s03_the_ruling, s_bb032_s04_ninety_nine_cents, s_bb032_s05_suing_fans, s_bb033_s01_after_eniac, s_bb033_s02_election_night, s_bb033_s03_the_workhorse, s_bb033_s04_five_billion, s_bb033_s05_the_bunch, s_bb034_s01_roadster, s_bb034_s02_silicon_valley, s_bb034_s03_model_s, s_bb034_s04_model_3_and_bolt, s_bb034_s05_price_war, s_bb035_s01_three_failures, s_bb035_s02_welcome_to_the_club, s_bb035_s03_fly_it_again, s_bb035_s04_the_moon_contract, s_bb035_s05_new_glenn];
const DETAIL_FILES: unknown[] = [d_BB001, d_BB002, d_BB003, d_BB004, d_BB005, d_BB006, d_BB007, d_BB008, d_BB009, d_BB010, d_BB011, d_BB012, d_BB013, d_BB014, d_BB015, d_BB016, d_BB017, d_BB018, d_BB019, d_BB020, d_BB021, d_BB022, d_BB023, d_BB024, d_BB025, d_BB026, d_BB027, d_BB028, d_BB029, d_BB030, d_BB031, d_BB032, d_BB033, d_BB034, d_BB035];
// </generated>

/** Published, schema-validated scenarios bundled with the app. Validation runs at import. */
export const SCENARIOS: Scenario[] = SCENARIO_FILES.map((x) => parseScenario(x));

export function getScenario(slug: string): Scenario | undefined {
  return SCENARIOS.find((s) => s.slug === slug && s.status === 'published');
}
export function getScenarioByScenarioId(scenarioId: string): Scenario | undefined {
  return SCENARIOS.find((s) => s.scenarioId === scenarioId && s.status === 'published');
}
export function publishedScenarios(): Scenario[] {
  return SCENARIOS.filter((s) => s.status === 'published');
}

/** The six production collections, in phase order. */
export const COLLECTIONS: Collection[] = Collection.array().parse(collections);
/** Master Campaign Library registry (BB001 to BB078). Validated at import. */
export const CAMPAIGNS: CampaignRecord[] = CampaignRecord.array().parse(registry);
/** Campaign details (scenario graph, overview, timeline) for campaigns that have playable scenarios. */
export const CAMPAIGN_DETAILS: CampaignDetail[] = DETAIL_FILES.map((d) => CampaignDetail.parse(d));

export function getCampaign(id: string): CampaignRecord | undefined {
  return CAMPAIGNS.find((c) => c.id === id);
}
export function getCampaignDetail(id: string): CampaignDetail | undefined {
  return CAMPAIGN_DETAILS.find((c) => c.id === id);
}
/** Scenarios of a campaign in play order, each resolved to its bundled file. */
export function campaignScenarios(id: string): { entry: CampaignDetail['scenarios'][number]; scenario: Scenario }[] {
  const d = getCampaignDetail(id);
  if (!d) return [];
  return [...d.scenarios].sort((a, b) => a.order - b.order)
    .map((entry) => ({ entry, scenario: getScenario(entry.slug)! }))
    .filter((x) => x.scenario);
}

export interface LogoRecord { name: string; files: { original?: string; light?: string; dark?: string }; source: string | null; licence: string; note: string }
/** Logo files supplied by the product owner (apps/web/public/logos), with source and licence. */
export const LOGOS: Record<string, LogoRecord> = logoManifest as Record<string, LogoRecord>;
