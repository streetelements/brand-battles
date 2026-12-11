/**
 * Public leaderboard names are generated, never typed, so rankings carry no personal data
 * and need no moderation. Players can reroll a few times.
 */
const ADJECTIVES = [
  'Bold', 'Bright', 'Brisk', 'Calm', 'Clever', 'Crimson', 'Daring', 'Electric', 'Fearless', 'Fierce',
  'Golden', 'Grand', 'Keen', 'Lucky', 'Lunar', 'Mighty', 'Neon', 'Nimble', 'Noble', 'Quick',
  'Quiet', 'Rapid', 'Royal', 'Sharp', 'Silent', 'Sly', 'Solar', 'Steady', 'Swift', 'Velvet',
  'Violet', 'Wild', 'Wise', 'Cosmic', 'Magenta', 'Iron', 'Silver', 'Stellar', 'True', 'Prime',
];
const NOUNS = [
  'Analyst', 'Architect', 'Banker', 'Builder', 'Captain', 'Challenger', 'Closer', 'Comet', 'Founder', 'Falcon',
  'Fox', 'Hawk', 'Lion', 'Maverick', 'Merchant', 'Navigator', 'Operator', 'Owl', 'Panther', 'Pilot',
  'Rival', 'Rocket', 'Scout', 'Strategist', 'Tiger', 'Titan', 'Trader', 'Tycoon', 'Visionary', 'Wolf',
  'Dealmaker', 'Marketer', 'Brandsmith', 'Disruptor', 'Contender', 'Champion', 'Planner', 'Pioneer', 'Ranger', 'Sage',
];

/** A generated alias such as "Neon Strategist 42". `bytes` must hold at least 3 random bytes. */
export function makeAlias(bytes: Uint8Array): string {
  const a = ADJECTIVES[bytes[0]! % ADJECTIVES.length]!;
  const n = NOUNS[bytes[1]! % NOUNS.length]!;
  const d = (bytes[2]! % 90) + 10;
  return `${a} ${n} ${d}`;
}

export const ALIAS_PATTERN = /^[A-Z][a-z]+ [A-Z][a-z]+ \d{2}$/;
