/** Writes apps/worker/src/manifest.json: version and SHA-256 of every published scenario file. Run after content changes. */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { publishedScenarios } from '@bb/content';

const dir = path.resolve(import.meta.dirname, '../content/scenarios');
const out = path.resolve(import.meta.dirname, '../apps/worker/src/manifest.json');
const scenarios: Record<string, { id: string; version: number; sha256: string; formats: string[]; fictional: boolean }> = {};
for (const s of publishedScenarios()) {
  const file = path.join(dir, `${s.slug}.json`);
  if (!fs.existsSync(file)) continue;
  scenarios[s.slug] = { id: s.id, version: s.version, sha256: crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex'), formats: s.formats, fictional: !!s.fictional };
}
const daily = publishedScenarios().find((s) => s.formats.includes('daily'));
const next = JSON.stringify({ dailySlug: daily?.slug ?? null, scenarios }, null, 1) + '\n';
if (process.argv.includes('--check')) {
  const cur = fs.existsSync(out) ? fs.readFileSync(out, 'utf8') : '';
  if (cur !== next) { console.error('apps/worker/src/manifest.json is stale: run npx tsx scripts/gen-worker-manifest.ts'); process.exit(1); }
  console.log('manifest up to date');
} else {
  fs.writeFileSync(out, next);
  console.log(`wrote ${Object.keys(scenarios).length} scenarios`);
}
