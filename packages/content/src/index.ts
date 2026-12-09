import { CampaignDetail, CampaignRecord, Collection, parseScenario, type Scenario } from '@bb/schema';
import registry from '../../../content/registry/campaigns.json';
import collections from '../../../content/registry/collections.json';
import logoManifest from '../../../content/logos.json';
import bb001Detail from '../../../content/campaigns/BB001.json';
import bb002Detail from '../../../content/campaigns/BB002.json';
import bb003Detail from '../../../content/campaigns/BB003.json';
import fizzFrontier from '../../../content/scenarios/fizz-frontier.json';
import colaWars from '../../../content/scenarios/coca-cola-vs-pepsi.json';
import spinCycle from '../../../content/scenarios/spin-cycle.json';
import heatCheck from '../../../content/scenarios/heat-check.json';
import sneakerWars from '../../../content/scenarios/nike-vs-adidas.json';
import bb001s01 from '../../../content/scenarios/bb001-s01-pepsi-challenge.json';
import bb001s02 from '../../../content/scenarios/bb001-s02-diet-cola-battle.json';
import bb001s03 from '../../../content/scenarios/bb001-s03-celebrity-advantage.json';
import bb001s04 from '../../../content/scenarios/bb001-s04-new-coke-decision.json';
import bb001s05 from '../../../content/scenarios/bb001-s05-global-domination.json';
import bb002s01 from '../../../content/scenarios/bb002-s01-the-rookie.json';
import bb002s02 from '../../../content/scenarios/bb002-s02-aerobics-and-air.json';
import bb002s03 from '../../../content/scenarios/bb002-s03-just-do-it.json';
import bb002s04 from '../../../content/scenarios/bb002-s04-the-turnaround.json';
import bb002s05 from '../../../content/scenarios/bb002-s05-the-world-game.json';
import bb003s01 from '../../../content/scenarios/bb003-s01-subscription-bet.json';
import bb003s02 from '../../../content/scenarios/bb003-s02-mailbox-vs-megastore.json';
import bb003s03 from '../../../content/scenarios/bb003-s03-late-fee-war.json';
import bb003s04 from '../../../content/scenarios/bb003-s04-total-access.json';
import bb003s05 from '../../../content/scenarios/bb003-s05-streams-and-kiosks.json';

/** Published, schema-validated scenarios bundled with the app. Validation runs at import. */
export const SCENARIOS: Scenario[] = [
  parseScenario(fizzFrontier), parseScenario(colaWars), parseScenario(sneakerWars), parseScenario(spinCycle), parseScenario(heatCheck),
  parseScenario(bb001s01), parseScenario(bb001s02), parseScenario(bb001s03), parseScenario(bb001s04), parseScenario(bb001s05),
  parseScenario(bb002s01), parseScenario(bb002s02), parseScenario(bb002s03), parseScenario(bb002s04), parseScenario(bb002s05), parseScenario(bb003s01), parseScenario(bb003s02), parseScenario(bb003s03), parseScenario(bb003s04), parseScenario(bb003s05),
];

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
export const CAMPAIGN_DETAILS: CampaignDetail[] = [bb001Detail, bb002Detail, bb003Detail].map((d) => CampaignDetail.parse(d));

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
