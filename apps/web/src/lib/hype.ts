/**
 * Crowd hype, 0 to 100, read straight off the game state: your share lead over the rival,
 * last round's momentum and whether you made money. Presentation only.
 */
import type { GameState, TurnResult } from '@bb/engine';

export function hypeLevel(state: GameState, last: TurnResult | undefined): number {
  const me = state.companies.find((c) => c.id === state.side)!;
  const rv = state.companies.find((c) => c.id === state.rivalId)!;
  if (me.shareBp === null || !last) return 50;
  const lead = ((me.shareBp ?? 0) - (rv.shareBp ?? 0)) / 100;
  const b = last.before.find((c) => c.id === state.side)!;
  const momentum = b.shareBp === null ? 0 : ((me.shareBp ?? 0) - b.shareBp) / 100;
  const profit = last.ledgers.find((l) => l.companyId === state.side)!.operatingProfitCents;
  const h = 50 + lead * 2 + momentum * 4 + (profit > 0 ? 6 : profit < 0 ? -6 : 0) - (state.status === 'insolvent' ? 60 : 0);
  return Math.max(0, Math.min(100, Math.round(h)));
}

export function hypeWord(h: number): string {
  return h >= 85 ? 'On their feet' : h >= 65 ? 'Roaring' : h >= 45 ? 'Buzzing' : h >= 25 ? 'Restless' : 'Silent';
}
