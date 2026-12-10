import { getCampaignDetail, getScenario } from '@bb/content';
import { applyTurn, availableOptions, createSession, extractCarry, makeRng, planNextScenario, scoreSession, type CampaignCarry, type GameState } from '@bb/engine';
import type { Scenario } from '@bb/schema';
type Pol = (s: Scenario, st: GameState, i: number) => string;
const aff = (s: Scenario, st: GameState) => availableOptions(s, st).filter((v) => v.affordable);
const random: Pol = (s, st, i) => { const o = aff(s, st); return o[makeRng(`c${i}`, 'seedgen', st.round + 1).nextInt(o.length)]!.option.id; };
const spender: Pol = (s, st) => aff(s, st).sort((a, b) => b.option.costCents - a.option.costCents || a.option.id.localeCompare(b.option.id))[0]!.option.id;
const careful: Pol = (s, st) => { let best = '', bs = -Infinity;
  for (const id of aff(s, st).map((x) => x.option.id).sort()) { let t = 0;
    for (let k = 0; k < 4; k++) { let sim: GameState = { ...JSON.parse(JSON.stringify(st)), seed: `cc-${k}` }; sim = applyTurn(s, sim, id).state;
      while (sim.status === 'active') sim = applyTurn(s, sim, random(s, sim, k)).state; t += sim.status === 'insolvent' ? -1000 : scoreSession(s, sim).score; }
    if (t > bs) { bs = t; best = id; } } return best; };
const [cid, side] = process.argv.slice(2) as [string, string];
const detail = getCampaignDetail(cid)!;
for (const [name, pol, n] of [['spender', spender, 6], ['careful', careful, 6]] as const) {
  const rows: number[][] = [];
  for (let i = 0; i < n; i++) {
    let carry: CampaignCarry | null = null; const played: string[] = []; const row: number[] = [];
    for (;;) { const next = planNextScenario(detail, getScenario, played, carry, side); if (!next) break;
      const s = getScenario(next.slug)!;
      let st = createSession(s, { seed: `${cid}-${i}-${next.scenarioId}`, side, difficulty: 'executive', format: 'quick' }, carry ?? undefined);
      const c0 = st.companies.find((c) => c.id === side)!;
      row.push(Math.round(c0.cashCents / 1e5)); // cash at stage start, in $1000s
      while (st.status === 'active') st = applyTurn(s, st, pol(s, st, i)).state;
      if (st.status !== 'complete') { row.push(-1); break; }
      played.push(next.scenarioId); carry = extractCarry(st, carry ?? undefined); }
    rows.push(row); }
  const avg = rows[0]!.map((_, k) => Math.round(rows.reduce((a, r) => a + (r[k] ?? 0), 0) / rows.length));
  const fixed = 0;
  console.log(cid, side, name, 'start cash per stage ($k):', avg.join(' '), fixed ? '' : '');
}
