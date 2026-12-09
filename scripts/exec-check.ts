/** Play-style check for a difficulty: insolvency rate and mean score by policy. Usage: tsx scripts/exec-check.ts [difficulty] [seeds] */
import { getScenario } from '@bb/content';
import { applyTurn, availableOptions, createSession, scoreSession, makeRng, type GameState } from '@bb/engine';
import type { Difficulty, Scenario } from '@bb/schema';
const s = getScenario(process.env.SLUG ?? 'fizz-frontier')!;
const diff = (process.argv[2] ?? 'executive') as Difficulty;
const N = Number(process.argv[3] ?? 200);
const FORMAT = (process.env.FORMAT ?? 'quick') as 'quick' | 'campaign';
type P = (s: Scenario, st: GameState, i: number) => string;
const aff = (st: GameState) => availableOptions(s, st).filter((v) => v.affordable);
const random: P = (_s, st, i) => { const o = aff(st); return o[makeRng(`r${i}`, 'seedgen', st.round + 1).nextInt(o.length)]!.option.id; };
const spender: P = (_s, st) => aff(st).sort((a, b) => b.option.costCents - a.option.costCents || a.option.id.localeCompare(b.option.id))[0]!.option.id;
const informed: P = (_s, st) => {
  let best = '', bs = -1;
  for (const v of aff(st).map((x) => x.option.id).sort()) {
    let t = 0;
    for (let k = 0; k < 6; k++) {
      let sim: GameState = { ...JSON.parse(JSON.stringify(st)), seed: `im-${k}` };
      sim = applyTurn(s, sim, v).state;
      while (sim.status === 'active') sim = applyTurn(s, sim, random(s, sim, k)).state;
      t += scoreSession(s, sim).score;
    }
    if (t > bs) { bs = t; best = v; }
  }
  return best;
};
for (const [name, pol] of [['random', random], ['big spender', spender], ['informed', informed]] as const) {
  for (const side of s.companies.filter((c) => c.playable).map((c) => c.id)) {
    let ins = 0, tot = 0;
    for (let i = 0; i < N; i++) {
      let st = createSession(s, { seed: `ex-${i}`, side, difficulty: diff, format: FORMAT });
      while (st.status === 'active') st = applyTurn(s, st, pol(s, st, i)).state;
      if (st.status === 'insolvent') ins++;
      tot += scoreSession(s, st).score;
    }
    console.log(`${diff} ${side} ${name}: insolvent ${((ins * 100) / N).toFixed(1)}%, mean score ${Math.round(tot / N)}`);
  }
}
