import { CampaignRecord, parseScenario, type Scenario } from '@bb/schema';
import registry from '../../../content/registry/campaigns.json';
import fizzFrontier from '../../../content/scenarios/fizz-frontier.json';
import colaWars from '../../../content/scenarios/coca-cola-vs-pepsi.json';
import spinCycle from '../../../content/scenarios/spin-cycle.json';
import heatCheck from '../../../content/scenarios/heat-check.json';
import sneakerWars from '../../../content/scenarios/nike-vs-adidas.json';

/** Published, schema-validated scenarios bundled with the app. Validation runs at import. */
export const SCENARIOS: Scenario[] = [parseScenario(fizzFrontier), parseScenario(colaWars), parseScenario(sneakerWars), parseScenario(spinCycle), parseScenario(heatCheck)];

export function getScenario(slug: string): Scenario | undefined {
  return SCENARIOS.find((s) => s.slug === slug && s.status === 'published');
}
export function publishedScenarios(): Scenario[] {
  return SCENARIOS.filter((s) => s.status === 'published');
}

/** Master Campaign Library registry (BB001 to BB078). Validated at import. */
export const CAMPAIGNS: CampaignRecord[] = CampaignRecord.array().parse(registry);
