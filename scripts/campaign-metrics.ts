/** Distribution of raw objective metrics for a format, to calibrate baselines and targets. Usage: SLUG=.. FORMAT=campaign tsx scripts/campaign-metrics.ts [seeds] */
import { getScenario } from '@bb/content';
import { applyTurn, availableOptions, createSession, forFormat, makeRng, metricValue, scoreSession, type GameState } from '@bb/engine';
const base = getScenario(process.env.SLUG ?? 'fizz-frontier')!;
const FORMAT = (process.env.FORMAT ?? 'campaign') as 'quick' | 'campaign';
const s = forFormat(base, FORMAT);
const N = Number(process.argv[2] ?? 300);
const pct = (a: number[], p: number) => [...a].sort((x, y) => x - y)[Math.floor((a.length - 1) * p)]!;
for (const diff of ['competitor', 'executive'] as const) {
  const vals: Record<string, number[]> = {}; const scores: number[] = []; let ins = 0;
  for (let i = 0; i < N; i++) {
    const pl = s.companies.filter((c) => c.playable); const side = pl[i % pl.length]!.id;
    let st: GameState = createSession(base, { seed: `cm-${i}`, side, difficulty: diff, format: FORMAT });
    while (st.status === 'active') { const o = availableOptions(base, st).filter((v) => v.affordable); st = applyTurn(base, st, o[makeRng(`p${i}`, 'seedgen', st.round + 1).nextInt(o.length)]!.option.id).state; }
    if (st.status === 'insolvent') ins++;
    for (const o of s.objectives) (vals[o.metric] ??= []).push(metricValue(st, o.metric));
    scores.push(scoreSession(base, st).score);
  }
  console.log(`== ${FORMAT} ${diff} random: insolvent ${ins}/${N}; score p10 ${pct(scores, 0.1)} p50 ${pct(scores, 0.5)} p90 ${pct(scores, 0.9)}`);
  for (const o of s.objectives) console.log(`  ${o.metric}: p10 ${pct(vals[o.metric]!, 0.1)} p50 ${pct(vals[o.metric]!, 0.5)} p90 ${pct(vals[o.metric]!, 0.9)}  (baseline ${o.baseline}, target ${o.target})`);
}
