/** Writes content/catalog.json: one ScenarioSummary per scenario, in bundle order. Run after adding or editing scenarios. */
import { writeFileSync } from 'node:fs';
import { SCENARIOS, summarize } from '@bb/content';
writeFileSync('content/catalog.json', JSON.stringify(SCENARIOS.map(summarize)) + '\n');
console.log(`catalog: ${SCENARIOS.length} scenarios`);
