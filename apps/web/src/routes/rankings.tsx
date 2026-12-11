/** Daily leaderboards for today (UTC). Shown only when the build has an API configured. */
import { useState } from 'react';
import { cohortKey } from '@bb/engine';
import { RankingsTable } from '../components/Online';
import { onlineEnabled } from '../lib/api';
import { publishedCatalog } from '../lib/content';
import { utcDate, timeLeft } from '../lib/daily';

const LEVELS = [['explorer', 'Explorer'], ['competitor', 'Competitor'], ['executive', 'Executive'], ['legend', 'Legend']] as const;

export function RankingsPage() {
  const daily = publishedCatalog().find((x) => x.formats.includes('daily'));
  const sides = daily?.companies.filter((c) => c.playable) ?? [];
  const [level, setLevel] = useState<(typeof LEVELS)[number][0]>('competitor');
  const [side, setSide] = useState(sides[0]?.id ?? '');
  const date = utcDate();
  if (!onlineEnabled() || !daily) {
    return (
      <div className="wrap page stack" style={{ maxWidth: 820 }}>
        <h1 className="display h1">Rankings</h1>
        <p className="lede">Public leaderboards are not switched on yet. Your scores and streaks are saved on this device in the meantime.</p>
      </div>
    );
  }
  const cohort = cohortKey(daily.slug, daily.version, { side, difficulty: level, format: 'daily' }, date);
  return (
    <div className="wrap page stack" style={{ ['--s' as string]: '20px', maxWidth: 820 }}>
      <h1 className="display h1">Rankings</h1>
      <p className="lede" style={{ margin: 0 }}>Today's daily challenge, {daily.title}. Resets in {timeLeft()} (midnight UTC). Only each player's first finished run counts.</p>
      <div className="row" style={{ gap: 16, flexWrap: 'wrap' }}>
        <label className="field">Difficulty{' '}
          <select value={level} onChange={(e) => setLevel(e.target.value as typeof level)}>{LEVELS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
        </label>
        <label className="field">Side{' '}
          <select value={side} onChange={(e) => setSide(e.target.value)}>{sides.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select>
        </label>
      </div>
      <section className="panel"><RankingsTable cohort={cohort} label={`Daily leaderboard, ${level}, ${side}`} /></section>
    </div>
  );
}
