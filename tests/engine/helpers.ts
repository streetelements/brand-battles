import { getScenario } from '@bb/content';
import { advisorBriefing, applyTurn, availableOptions, makeRng, scoreSession, type GameState } from '@bb/engine';
import type { Scenario } from '@bb/schema';

export const fizz = (): Scenario => getScenario('fizz-frontier')!;

/** Seeded random policy over affordable options. */
export function randomPolicy(seed: string) {
  return (s: Scenario, st: GameState) => {
    const opts = availableOptions(s, st).filter((v) => v.affordable);
    return opts[makeRng(`${seed}`, 'seedgen', st.round + 1).nextInt(opts.length)]!.option.id;
  };
}
/** Always takes whatever option is displayed first. */
export const firstShownPolicy = (s: Scenario, st: GameState) => availableOptions(s, st).filter((v) => v.affordable)[0]!.option.id;
/** Takes the option most advisors favor; ties go to the CFO's pick. A plausible "listens to the war room" player. */
export const advisorPolicy = (s: Scenario, st: GameState) => {
  const msgs = advisorBriefing(s, st);
  const affordable = new Set(availableOptions(s, st).filter((v) => v.affordable).map((v) => v.option.id));
  const votes = new Map<string, number>();
  for (const m of msgs) if (m.favorsOptionId && affordable.has(m.favorsOptionId)) votes.set(m.favorsOptionId, (votes.get(m.favorsOptionId) ?? 0) + 1);
  let best = msgs[0]?.favorsOptionId ?? null;
  let bestV = -1;
  for (const [id, v] of [...votes].sort((a, b) => a[0].localeCompare(b[0]))) if (v > bestV) { best = id; bestV = v; }
  return best && affordable.has(best) ? best : [...affordable][0]!;
};

/**
 * "Informed" player: does not know the hidden seed. For each option it imagines several
 * alternative futures (different seeds, random follow-ups) and picks the best average score.
 */
export const rolloutPolicy = (s: Scenario, st: GameState) => {
  const opts = availableOptions(s, st).filter((v) => v.affordable).map((v) => v.option.id).sort();
  let best = opts[0]!, bestScore = -1;
  for (const id of opts) {
    let total = 0;
    for (let k = 0; k < 6; k++) {
      let sim: GameState = { ...JSON.parse(JSON.stringify(st)), seed: `imagine-${k}` };
      sim = applyTurn(s, sim, id).state;
      const pol = randomPolicy(`imagine-pol-${k}`);
      while (sim.status === 'active') sim = applyTurn(s, sim, pol(s, sim)).state;
      total += scoreSession(s, sim).score;
    }
    if (total > bestScore) { bestScore = total; best = id; }
  }
  return best;
};
