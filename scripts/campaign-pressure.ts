/**
 * Tunes the Executive campaign bridge loan (sideCampaignLoanCents, stages after the first) per side so reckless
 * full-campaign play mostly fails while careful play stays safe. Values are multiples (in bp) of the campaign's
 * first-stage Executive loan. Works in memory, prints one JSON line per side with the principal in cents.
 * Usage: tsx scripts/campaign-pressure.ts BB001:coca-cola BB007:apple ...   (env SPEND=80 CARE=20 VERIFY=40 TARGET=60)
 */
import { getCampaignDetail, getScenario } from '@bb/content';
import { applyTurn, availableOptions, createSession, extractCarry, makeRng, planNextScenario, scoreSession, type CampaignCarry, type GameState } from '@bb/engine';
import type { CampaignDetail, Scenario } from '@bb/schema';

const SPEND = Number(process.env.SPEND ?? 80), CARE = Number(process.env.CARE ?? 20), VERIFY = Number(process.env.VERIFY ?? 40), TARGET = Number(process.env.TARGET ?? 60);
const VALUES = (process.env.VALUES ?? '2500,5000,7500,10000,15000,20000,30000,40000').split(',').map(Number);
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
function failRate(detail: CampaignDetail, side: string, pol: Pol, runs: number): number {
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
  return Math.round((1000 * failed) / runs) / 10;
}
let unit = 0; // first-stage Executive loan principal of the campaign being tuned
function setValue(detail: CampaignDetail, side: string, v: number | null) {
  for (const x of detail.scenarios) {
    const s = getScenario(x.slug)!;
    for (const d of ['executive', 'legend'] as const) {
      const p = s.difficultyProfiles[d]!;
      if (v === null) { if (p.sideCampaignLoanCents) delete p.sideCampaignLoanCents[side]; }
      else p.sideCampaignLoanCents = { ...(p.sideCampaignLoanCents ?? {}), [side]: principal(v) };
    }
  }
}
const principal = (v: number) => Math.round((unit * v) / 10000 / 100000) * 100000; // whole $1,000s
for (const arg of process.argv.slice(2)) {
  const [cid, side] = arg.split(':') as [string, string];
  const detail = getCampaignDetail(cid)!;
  const first = [...detail.scenarios].sort((a, b) => a.order - b.order)[0]!;
  unit = getScenario(first.slug)!.difficultyProfiles.executive!.loan?.principalCents ?? 5000000;
  setValue(detail, side, null);
  const base = failRate(detail, side, spender, SPEND);
  let chosen: number | null = null, sp = base, ca = 0; const tried: string[] = [];
  for (const v of VALUES) {
    setValue(detail, side, v);
    const s = failRate(detail, side, spender, SPEND);
    tried.push(`${v}:${s}`);
    if (s < TARGET && v !== VALUES[VALUES.length - 1]) continue;
    // Highest value at or below this one where careful play never fails.
    for (let j = VALUES.indexOf(v); j >= 0; j--) {
      const vj = VALUES[j]!;
      setValue(detail, side, vj);
      const c = failRate(detail, side, careful, CARE);
      tried.push(`${vj}:careful ${c}`);
      if (c === 0) { chosen = vj; sp = failRate(detail, side, spender, SPEND); break; }
    }
    break;
  }
  // Verify with more careful runs; back off while careful fails 5% or more.
  while (chosen !== null) {
    setValue(detail, side, chosen);
    ca = failRate(detail, side, careful, VERIFY);
    if (ca < 5) break;
    const j = VALUES.indexOf(chosen) - 1;
    chosen = j >= 0 ? VALUES[j]! : null;
    if (chosen !== null) { setValue(detail, side, chosen); sp = failRate(detail, side, spender, SPEND); }
  }
  // Keep a loan only when it really separates reckless from careful play.
  if (chosen !== null && sp < base + 10) chosen = null;
  if (chosen === null) { setValue(detail, side, null); sp = base; }
  console.log(JSON.stringify({ cid, side, value: chosen, principalCents: chosen === null ? null : principal(chosen), spenderBefore: base, spender: sp, careful: chosen === null ? null : ca, tried: tried.join(' ') }));
}
