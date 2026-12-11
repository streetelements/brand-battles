import { describe, expect, it } from 'vitest';
import { applyTurn, createSession, type GameState, type SessionSetup } from '@bb/engine';
import { decodeChallenge, encodeChallenge, verifiedChallengeScore } from '../../apps/web/src/lib/challenge';
import { dailyStreak, longestDailyStreak } from '../../apps/web/src/lib/daily';
import { announcerCall, rivalTaunt } from '../../apps/web/src/lib/voices';
import { hypeLevel } from '../../apps/web/src/lib/hype';
import { computeProgress } from '../../apps/web/src/lib/progress';
import type { SavedSession } from '../../apps/web/src/lib/storage';
import { firstShownPolicy, fizz } from './helpers';

const s = fizz();
const setup: SessionSetup = { seed: 'challenge-test', side: s.companies.find((c) => c.playable)!.id, difficulty: 'competitor', format: 'quick' };
function play(): { choices: string[]; state: GameState } {
  let state = createSession(s, setup);
  const choices: string[] = [];
  while (state.status === 'active') { const id = firstShownPolicy(s, state); choices.push(id); state = applyTurn(s, state, id).state; }
  return { choices, state };
}

describe('challenge links', () => {
  const { choices } = play();
  const code = encodeChallenge({ slug: s.slug, ver: s.version, setup, choices, from: 'David <script>' });

  it('round-trips and strips markup from the sender name', () => {
    const c = decodeChallenge(code)!;
    expect(c.choices).toEqual(choices);
    expect(c.setup).toEqual(setup);
    expect(c.from).toBe('David script');
  });
  it('rejects garbage and malformed payloads', () => {
    expect(decodeChallenge('not-a-code')).toBeNull();
    const bad = btoa(JSON.stringify({ v: 1, slug: 'x', ver: 1, setup: { ...setup, difficulty: 'god' }, choices: [], from: 'x' }));
    expect(decodeChallenge(bad)).toBeNull();
  });
  it('scores by replay, never from the link', () => {
    const c = decodeChallenge(code)!;
    const v = verifiedChallengeScore(s, c)!;
    expect(v.score).toBeGreaterThanOrEqual(0);
    expect(verifiedChallengeScore(s, { ...c, choices: c.choices.slice(0, 1) })).toBeNull();
    expect(verifiedChallengeScore(s, { ...c, choices: ['bogus-option', ...c.choices.slice(1)] })).toBeNull();
    expect(verifiedChallengeScore(s, { ...c, ver: c.ver + 1 })).toBeNull();
  });
});

describe('daily streaks', () => {
  const run = (date: string, status: SavedSession['status'] = 'complete', id = date): SavedSession => ({
    id, scenarioId: 'x', scenarioVersion: 1, setup: { seed: 'd', side: 'a', difficulty: 'competitor', format: 'quick' }, choices: [],
    revision: 0, lastSubmissionId: null, stateHash: '', status, score: 1, dailyDate: date, createdAt: `${date}T01:00:00Z`, updatedAt: `${date}T01:00:00Z`,
  });
  it('counts back from today, or from yesterday while today is open', () => {
    const ss = [run('2026-12-07'), run('2026-12-08'), run('2026-12-09')];
    expect(dailyStreak(ss, '2026-12-09')).toBe(3);
    expect(dailyStreak(ss, '2026-12-10')).toBe(3);
    expect(dailyStreak(ss, '2026-12-11')).toBe(0);
  });
  it('ignores unfinished runs and finds the longest run', () => {
    const ss = [run('2026-12-01'), run('2026-12-02'), run('2026-12-03'), run('2026-12-05'), run('2026-12-06', 'active')];
    expect(dailyStreak(ss, '2026-12-06')).toBe(1);
    expect(longestDailyStreak(ss)).toBe(3);
  });
});

describe('voices and hype', () => {
  const st = createSession(s, setup);
  const names = { me: 'Us', rival: 'Them' };
  it('taunts are deterministic per session and round', () => {
    expect(rivalTaunt('abc', st, names)).toBe(rivalTaunt('abc', st, names));
    expect(rivalTaunt('abc', st, names).length).toBeGreaterThan(10);
  });
  it('announcer and hype react to real results', () => {
    const r = applyTurn(s, st, firstShownPolicy(s, st));
    const line = announcerCall('abc', r.result, setup.side, names);
    expect(line).toBe(announcerCall('abc', r.result, setup.side, names));
    const h = hypeLevel(r.state, r.result);
    expect(h).toBeGreaterThanOrEqual(0);
    expect(h).toBeLessThanOrEqual(100);
  });
});

describe('trophy room', () => {
  it('has 16 unique trophies across three tiers, none earned with no play', () => {
    const p = computeProgress([]);
    expect(p.achievements).toHaveLength(16);
    expect(new Set(p.achievements.map((a) => a.id)).size).toBe(16);
    expect(new Set(p.achievements.map((a) => a.tier))).toEqual(new Set(['bronze', 'silver', 'gold']));
    expect(p.achievements.some((a) => a.earned)).toBe(false);
  });
});

describe('skill tree', () => {
  it('starts untested and grows only from mastered objectives', () => {
    const p = computeProgress([]);
    expect(p.skills.map((k) => k.id)).toEqual(['finance', 'operations', 'marketing', 'innovation', 'leadership']);
    expect(p.skills.every((k) => k.mastered === 0 && k.level === 'Untested' && k.next === 1)).toBe(true);
  });
});
