/**
 * Sets each objective's baseline and target from simulated play, so a new scenario scores sensibly.
 * baseline = 10th percentile of random play (both sides, Competitor); target = 97th percentile, rounded.
 * Usage: SLUG=<slug> npx tsx scripts/calibrate-objectives.ts [seeds] [--write]
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { getScenario } from '@bb/content';
import { applyTurn, availableOptions, createSession, makeRng, metricValue, type GameState } from '@bb/engine';
const slug = process.env.SLUG!;
const s = getScenario(slug)!;
const N = Number(process.argv[2] ?? 600);
const vals: Record<string, number[]> = {};
for (let i = 0; i < N; i++) {
  const pl = s.companies.filter((c) => c.playable); const side = pl[i % pl.length]!.id;
  let st: GameState = createSession(s, { seed: `cal-${i}`, side, difficulty: 'competitor', format: 'quick' });
  while (st.status === 'active') { const o = availableOptions(s, st).filter((v) => v.affordable); st = applyTurn(s, st, o[makeRng(`c${i}`, 'seedgen', st.round + 1).nextInt(o.length)]!.option.id).state; }
  for (const o of s.objectives) (vals[o.metric] ??= []).push(metricValue(st, o.metric));
}
const pct = (a: number[], p: number) => [...a].sort((x, y) => x - y)[Math.floor((a.length - 1) * p)]!;
const round = (v: number, metric: string) => metric.endsWith('Cents') ? Math.round(v / 100000) * 100000 : Math.round(v / 50) * 50;
const file = `content/scenarios/${slug}.json`;
const json = JSON.parse(readFileSync(file, 'utf8'));
for (const o of json.objectives) {
  const a = vals[o.metric]!;
  const lo = round(pct(a, 0.1), o.metric); let hi = round(pct(a, 0.97), o.metric);
  const minSpan = o.metric.endsWith('Cents') ? 1500000 : o.metric === 'cashRetainedBp' ? 1000 : o.metric === 'shareGainBp' ? 250 : 600;
  if (hi - lo < minSpan) hi = lo + minSpan;
  console.log(`${o.metric}: ${o.baseline} -> ${lo}, ${o.target} -> ${hi}`);
  o.baseline = lo; o.target = hi;
}
if (process.argv.includes('--write')) { writeFileSync(file, JSON.stringify(json, null, 2) + '\n'); console.log('written'); }
