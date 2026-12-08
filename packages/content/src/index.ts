import { parseScenario, type Scenario } from '@bb/schema';
import fizzFrontier from '../../../content/scenarios/fizz-frontier.json';

/** Published, schema-validated scenarios bundled with the app. Validation runs at import. */
export const SCENARIOS: Scenario[] = [parseScenario(fizzFrontier)];

export function getScenario(slug: string): Scenario | undefined {
  return SCENARIOS.find((s) => s.slug === slug && s.status === 'published');
}
export function publishedScenarios(): Scenario[] {
  return SCENARIOS.filter((s) => s.status === 'published');
}
