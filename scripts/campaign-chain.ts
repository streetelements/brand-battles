/** Plays whole campaigns stage by stage with carried state. Usage: CAMPAIGN=BB002 tsx scripts/campaign-chain.ts [seeds] */
import { getCampaignDetail, getScenario } from '@bb/content';
import { applyTurn, availableOptions, createSession, extractCarry, makeRng, planNextScenario, scoreSession, type CampaignCarry, type GameState } from '@bb/engine';
import type { Difficulty, Scenario } from '@bb/schema';
const detail = getCampaignDetail(process.env.CAMPAIGN ?? 'BB001')!;
const N = Number(process.argv[2] ?? 40);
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
for (const diff of ['competitor', 'executive'] as Difficulty[]) {
  for (const [name, pol] of [['random', random], ['big spender', spender], ['careful', careful]] as const) {
    for (const side of detail.companies.map((c) => c.id)) {
      let finished = 0, failed = 0; const scores: number[] = []; const failAt: Record<string, number> = {};
      const runs = name === 'careful' ? Math.max(8, Math.floor(N / 4)) : N;
      for (let i = 0; i < runs; i++) {
        let carry: CampaignCarry | null = null; const played: string[] = []; let total = 0; let ok = true;
        for (;;) {
          const next = planNextScenario(detail, getScenario, played, carry, side);
          if (!next) break;
          const s = getScenario(next.slug)!;
          let st = createSession(s, { seed: `${detail.id}-${i}-${next.scenarioId}`, side, difficulty: diff, format: 'quick' }, carry ?? undefined);
          while (st.status === 'active') st = applyTurn(s, st, pol(s, st, i)).state;
          if (st.status !== 'complete') { ok = false; failAt[next.scenarioId] = (failAt[next.scenarioId] ?? 0) + 1; break; }
          total += scoreSession(s, st).score; played.push(next.scenarioId); carry = extractCarry(st, carry ?? undefined);
        }
        if (ok) { finished++; scores.push(Math.round(total / played.length)); } else failed++;
      }
      const mean = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;
      console.log(`${detail.id} ${diff} ${side} ${name}: finished ${finished}/${runs}, failed ${(100 * failed / runs).toFixed(1)}%, mean stage score ${mean}${failed ? ' failAt ' + JSON.stringify(failAt) : ''}`);
    }
  }
}
