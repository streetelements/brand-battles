/** Executive full-campaign big-spender insolvency for every side of every campaign. Usage: tsx scripts/spender-survey.ts [runs] [BB001,BB002] */
import { CAMPAIGN_DETAILS, getScenario } from '@bb/content';
import { applyTurn, availableOptions, createSession, extractCarry, planNextScenario, type CampaignCarry, type GameState } from '@bb/engine';
import type { Scenario } from '@bb/schema';
const N = Number(process.argv[2] ?? 80);
const only = process.argv[3]?.split(',');
const spender = (s: Scenario, st: GameState) => availableOptions(s, st).filter((v) => v.affordable)
  .sort((a, b) => b.option.costCents - a.option.costCents || a.option.id.localeCompare(b.option.id))[0]!.option.id;
for (const detail of CAMPAIGN_DETAILS) {
  if (only && !only.includes(detail.id)) continue;
  for (const side of detail.companies.map((c) => c.id)) {
    let failed = 0; const failAt: Record<string, number> = {};
    for (let i = 0; i < N; i++) {
      let carry: CampaignCarry | null = null; const played: string[] = [];
      for (;;) {
        const next = planNextScenario(detail, getScenario, played, carry, side);
        if (!next) break;
        const s = getScenario(next.slug)!;
        let st = createSession(s, { seed: `${detail.id}-${i}-${next.scenarioId}`, side, difficulty: 'executive', format: 'quick' }, carry ?? undefined);
        while (st.status === 'active') st = applyTurn(s, st, spender(s, st)).state;
        if (st.status !== 'complete') { failed++; failAt[next.scenarioId.slice(-3)] = (failAt[next.scenarioId.slice(-3)] ?? 0) + 1; break; }
        played.push(next.scenarioId); carry = extractCarry(st, carry ?? undefined);
      }
    }
    console.log(`${detail.id} ${side} spender ${(100 * failed / N).toFixed(1)}% ${JSON.stringify(failAt)}`);
  }
}
