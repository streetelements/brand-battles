/**
 * Game voices: the rival's war room (taunts) and the play-by-play announcer. Original lines written
 * for the game. For real companies the rival voice is a game character, never presented as a quote
 * from the real company or its people. Picks are deterministic per session and round, so revisiting
 * a screen shows the same line, and nothing here touches the simulation.
 */
import type { GameState, TurnResult } from '@bb/engine';

function pick<T>(list: T[], key: string): T {
  let h = 2166136261;
  for (let i = 0; i < key.length; i++) { h ^= key.charCodeAt(i); h = Math.imul(h, 16777619); }
  return list[(h >>> 0) % list.length]!;
}
const fill = (t: string, v: Record<string, string>) => t.replace(/\{(\w+)\}/g, (_, k: string) => v[k] ?? '');
const pts = (bp: number) => `${(Math.abs(bp) / 100).toFixed(1)}`;
const usd = (cents: number) => `$${Math.round(Math.abs(cents) / 100).toLocaleString('en-US')}`;

const TAUNTS = {
  opener: [
    '{rival} has entered the arena. Bring a plan, {me}.',
    "We've studied {me} for years. Show us something new.",
    "Welcome to the big leagues, {me}. Try to keep up.",
    'Shelf space is earned, {me}. We hope you brought receipts.',
  ],
  rivalAhead: [
    'Nice try, {me}. The shelf already picked a side.',
    'Keep spending, {me}. We will keep counting.',
    "You're {gap} points back. We can see you in the rearview.",
    'Cute strategy. Wake us when it works.',
  ],
  rivalBehind: [
    'Enjoy the lead, {me}. Leads are rented, not owned.',
    "One good round doesn't make a season.",
    "We've been here before. We know the way back.",
    "Up {gap} points? Write it down. It won't last.",
  ],
  close: [
    "Dead heat. Somebody's about to blink, and it won't be us.",
    'Every point matters now, {me}. Choose carefully.',
    'Too close to call. Our favorite kind of fight.',
  ],
  finalRound: [
    'Last round, {me}. History is watching.',
    'This is where legends get made. Or forgotten.',
    'Final round. No do-overs, {me}.',
  ],
};

/** The rival's line as a round opens, from where the race stands. */
export function rivalTaunt(sessionId: string, state: GameState, names: { me: string; rival: string }): string {
  const me = state.companies.find((c) => c.id === state.side)!;
  const rv = state.companies.find((c) => c.id === state.rivalId)!;
  const key = `${sessionId}:${state.round}`;
  const v = { me: names.me, rival: names.rival, gap: pts((me.shareBp ?? 0) - (rv.shareBp ?? 0)) };
  if (state.round === 0 || me.shareBp === null) return fill(pick(TAUNTS.opener, key), v);
  if (state.round === state.totalRounds - 1) return fill(pick(TAUNTS.finalRound, key), v);
  const lead = (me.shareBp ?? 0) - (rv.shareBp ?? 0);
  if (Math.abs(lead) < 150) return fill(pick(TAUNTS.close, key), v);
  return fill(pick(lead < 0 ? TAUNTS.rivalAhead : TAUNTS.rivalBehind, key), v);
}

/** Play-by-play for a resolved round: what moved, then money, then any curveball. */
export function announcerCall(sessionId: string, r: TurnResult, sideId: string, names: { me: string; rival: string }): string {
  const key = `${sessionId}:${r.round}`;
  const b = r.before.find((c) => c.id === sideId)!;
  const a = r.after.find((c) => c.id === sideId)!;
  const L = r.ledgers.find((l) => l.companyId === sideId)!;
  const v = { me: names.me, rival: names.rival, option: r.optionTitle, share: `${((a.shareBp ?? 0) / 100).toFixed(1)}%` };
  if (r.after.find((c) => c.id === sideId) && a.cashCents < 0) return fill('And that is the bell. {me} is out of cash. It is over.', v);
  const parts: string[] = [];
  if (b.shareBp === null) {
    parts.push(fill(pick(['{me} opens with {share} of the market. Let us see if it holds.', 'First numbers are in: {me} at {share}. The race is on.'], key), v));
  } else {
    const d = (a.shareBp ?? 0) - b.shareBp;
    const vd = { ...v, delta: pts(d) };
    if (d >= 200) parts.push(fill(pick(['{me} with the big move! "{option}" and the market answers: up {delta} points!', 'Huge round for {me}! Up {delta} points, and {rival} felt that one.'], key), vd));
    else if (d > 0) parts.push(fill(pick(['{me} inches forward, up {delta}. Grinding it out.', 'Small gain, real gain: {me} up {delta} points.'], key), vd));
    else if (d <= -200) parts.push(fill(pick(['Ooh, {rival} finds the gap. {me} drops {delta} points.', 'Rough round. {me} gives back {delta} points and {rival} smells blood.'], key), vd));
    else if (d < 0) parts.push(fill(pick(['{me} slips {delta}. Not fatal, but the clock is ticking.', 'A little bleed for {me}: down {delta} points.'], key), vd));
    else parts.push(fill('Stalemate. Nobody moves an inch.', v));
  }
  if (L.operatingProfitCents < 0) parts.push(`It cost ${usd(L.operatingProfitCents)} in operating losses. The CFO is not smiling.`);
  else if (L.operatingProfitCents > 0) parts.push(pick([`And they banked ${usd(L.operatingProfitCents)} in operating profit.`, `${usd(L.operatingProfitCents)} to the good. That is how you fund a war.`], key + 'p'));
  if (r.event) parts.push(`Curveball from the market: ${r.event.headline}.`);
  return parts.join(' ');
}
