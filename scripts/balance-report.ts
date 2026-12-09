/**
 * Balance harness: enumerates every legal path for many seeds, per side and difficulty,
 * and reports score distribution, metric ranges and per-option averages.
 * Usage: pnpm balance [seeds=40]
 */
import { getScenario } from '@bb/content';
import { createSession, availableOptions, applyTurn, scoreSession, metricValue, type GameState } from '@bb/engine';
import type { Difficulty } from '@bb/schema';

const s = getScenario(process.env.SLUG ?? 'fizz-frontier')!;
const N = Number(process.argv[2] ?? 40);
const pct = (a: number[], p: number) => { const b = a.slice().sort((x, y) => x - y); return b[Math.min(b.length - 1, Math.floor(p * b.length))]; };

for (const diff of ['explorer', 'competitor', 'executive'] as Difficulty[]) {
  for (const side of s.companies.filter((c) => c.playable).map((c) => c.id)) {
    const scores: number[] = [];
    const pathScores = new Map<string, number[]>();
    const metrics: Record<string, number[]> = {};
    let insolvent = 0;
    for (let i = 0; i < N; i++) {
      const rec = (st: GameState) => {
        if (st.status !== 'active') {
          const sc = scoreSession(s, st).score;
          scores.push(sc);
          if (st.status === 'insolvent') insolvent++;
          const k = st.choices.join('>');
          (pathScores.get(k) ?? pathScores.set(k, []).get(k)!).push(sc);
          for (const o of s.objectives) (metrics[o.metric] ??= []).push(metricValue(st, o.metric));
          return;
        }
        for (const v of availableOptions(s, st)) if (v.affordable) rec(applyTurn(s, st, v.option.id).state);
      };
      rec(createSession(s, { seed: `bal-${i}`, side, difficulty: diff, format: 'quick' }));
    }
    const avg = [...pathScores].map(([k, v]) => [k, Math.round(v.reduce((a, b) => a + b, 0) / v.length)] as const).sort((a, b) => b[1] - a[1]);
    console.log(`\n== ${diff} / ${side}: ${scores.length} runs, insolvent ${insolvent}`);
    console.log(`score p10 ${pct(scores, .1)} p50 ${pct(scores, .5)} p90 ${pct(scores, .9)} max ${Math.max(...scores)}`);
    for (const [m, v] of Object.entries(metrics)) console.log(`  ${m}: p10 ${pct(v, .1)} p50 ${pct(v, .5)} p90 ${pct(v, .9)}`);
    console.log('  top paths:', avg.slice(0, 6).map(([k, v]) => `${v} ${k}`).join(' | '));
    console.log('  bottom:', avg.slice(-3).map(([k, v]) => `${v} ${k}`).join(' | '));
  }
}
