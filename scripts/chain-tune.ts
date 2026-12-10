/**
 * Finds a first-stage Executive overhead multiplier for one company so that reckless play fails often over a
 * full campaign while careful play stays safe. Tries candidate values in memory only and prints results.
 * Usage: CAMPAIGN=BB041 SIDE=death-row VALUES=15000,18000,21000 SPEND=60 CARE=20 tsx scripts/chain-tune.ts
 */
import { getCampaignDetail, getScenario } from '@bb/content';
import { applyTurn, availableOptions, createSession, extractCarry, makeRng, planNextScenario, scoreSession, type CampaignCarry, type GameState } from '@bb/engine';
import type { Scenario } from '@bb/schema';
const detail = getCampaignDetail(process.env.CAMPAIGN!)!;
const side = process.env.SIDE!;
const values = (process.env.VALUES ?? '').split(',').filter(Boolean).map(Number);
const SPEND = Number(process.env.SPEND ?? 60), CARE = Number(process.env.CARE ?? 20);
type Pol = (s: Scenario, st: GameState, i: number) => string;
const aff = (s: Scenario, st: GameState) => availableOptions(s, st).filter((v) => v.affordable);
const random: Pol = (s, st, i) => { const o = aff(s, st); return o[makeRng(`c${i}`, 'seedgen', st.round + 1).nextInt(o.length)]!.option.id; };
const spender: Pol = (s, st) => aff(s, st).sort((a, b) => b.option.costCents - a.option.costCents || a.option.id.localeCompare(b.option.id))[0]!.option.id;
const careful: Pol = (s, st) => {
  let best = '', bs = -Infinity;
  for (const id of aff(s, st).map((x) => x.option.id).sort()) {
    let t = 0;
    for (let k = 0; k < 4; k++) {
      let sim: GameState = { ...JSON.parse(JSON.stringify(st)), seed: `cc-${k}` };
      sim = applyTurn(s, sim, id).state;
      while (sim.status === 'active') sim = applyTurn(s, sim, random(s, sim, k)).state;
      t += sim.status === 'insolvent' ? -1000 : scoreSession(s, sim).score;
    }
    if (t > bs) { bs = t; best = id; }
  }
  return best;
};
const first = getScenario(detail.scenarios.filter((x) => !x.branchOf).sort((a, b) => a.order - b.order)[0]!.slug)!;
const prof = first.difficultyProfiles.executive!;
const run = (pol: Pol, runs: number) => {
  let failed = 0;
  for (let i = 0; i < runs; i++) {
    let carry: CampaignCarry | null = null; const played: string[] = [];
    for (;;) {
      const next = planNextScenario(detail, getScenario, played, carry, side);
      if (!next) break;
      const s = getScenario(next.slug)!;
      let st = createSession(s, { seed: `${detail.id}-${i}-${next.scenarioId}`, side, difficulty: 'executive', format: 'quick' }, carry ?? undefined);
      while (st.status === 'active') st = applyTurn(s, st, pol(s, st, i)).state;
      if (st.status !== 'complete') { failed++; break; }
      played.push(next.scenarioId); carry = extractCarry(st, carry ?? undefined);
    }
  }
  return (100 * failed) / runs;
};
for (const v of values) {
  prof.sideFixedCostBp = { ...(prof.sideFixedCostBp ?? {}), [side]: v };
  const sp = run(spender, SPEND);
  const ca = sp > 0 ? run(careful, CARE) : 0;
  console.log(`${detail.id} ${side} ${v}: spender ${sp.toFixed(1)}% careful ${ca.toFixed(1)}%`);
  if (ca > 0) break;
  if (sp >= 60) break;
}
