import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { publishedScenarios, getScenario } from '@bb/content';
import type { Difficulty } from '@bb/schema';
import { Can } from '../components/Art';
import { startSession, companyName, scenarioById } from '../lib/game';
import { getProfile, listSessions, type SavedSession } from '../lib/storage';
import { money } from '../lib/format';

function useSessions(): SavedSession[] {
  const [list, setList] = useState(listSessions);
  useEffect(() => {
    const f = () => setList(listSessions());
    window.addEventListener('bb-store', f);
    window.addEventListener('storage', f);
    return () => { window.removeEventListener('bb-store', f); window.removeEventListener('storage', f); };
  }, []);
  return list;
}
export { useSessions };

export function Home() {
  const featured = publishedScenarios();
  const [i, setI] = useState(0);
  const s = featured[i % featured.length]!;
  const [a, b] = s.companies.filter((c) => c.playable);
  const sessions = useSessions();
  const active = sessions.find((x) => x.status === 'active');
  useEffect(() => {
    if (featured.length < 2) return;
    const t = setInterval(() => setI((n) => n + 1), 8000);
    return () => clearInterval(t);
  }, [featured.length]);
  return (
    <>
      <section className="arena" aria-labelledby="hero-title">
        <div className="arena-bg" /><div className="arena-floor" />
        <div className="wrap">
          <div className="arena-copy">
            <h1 id="hero-title" className="display h1"><span>Outthink</span><span>the rival.</span><span>Own the shelf.</span></h1>
            <p className="lede">Step into the corner office of a challenger brand. Read the market, argue with your advisors, commit real budget and live with what happens next.</p>
            <div className="row">
              <Link className="btn btn-primary" to={`/battles/${s.slug}/setup`}>Play free</Link>
              {active ? <Link className="btn btn-secondary" to={`/session/${active.id}/war-room`}>Resume your battle</Link>
                : <Link className="btn btn-secondary" to="/help">How it works</Link>}
            </div>
            <p className="small muted" style={{ marginTop: 18 }}>No account needed. Core play is free with no energy limits and no paid advantages.</p>
          </div>
          <div aria-label={`Featured rivalry: ${s.title}`} role="group">
            <div className="faceoff">
              <Can className="can can-left reveal-l" color={a!.color} name={a!.name} />
              <span className="vs reveal-vs" aria-hidden="true">VS</span>
              <Can className="can can-right reveal-r" color={b!.color} name={b!.name} />
            </div>
            <div className="faceoff-names">
              <span><span className="chip-dot" style={{ background: a!.color }} />{a!.name}</span>
              <span>{b!.name}<span className="chip-dot" style={{ background: b!.color }} /></span>
            </div>
            <p className="small muted" style={{ marginTop: 8, textAlign: 'center' }}>Featured: {s.title}. A fictional rivalry.</p>
          </div>
        </div>
      </section>

      <section className="wrap page">
        <div className="grid-3">
          <div className="stack">
            <h2 className="title">Real decisions, real tradeoffs</h2>
            <p className="muted">Every move costs something. Price cuts thin your margin, campaigns cost cash now and pay later, and your rival reacts to what you do.</p>
          </div>
          <div className="stack">
            <h2 className="title">Same choices, same result</h2>
            <p className="muted">Outcomes come from a deterministic simulation. Replay with the same seed and choices and you get the same ledger, to the cent.</p>
          </div>
          <div className="stack">
            <h2 className="title">Learn from the ledger</h2>
            <p className="muted">After each round you see revenue, costs, profit and share side by side, with plain explanations of why they moved.</p>
          </div>
        </div>
        <hr className="divider" />
        <h2 className="display h3">Your recent battles</h2>
        {sessions.length === 0
          ? <p className="muted" style={{ marginTop: 12 }}>Nothing yet. Your battles appear here once you play, saved in this browser.</p>
          : <RunList sessions={sessions.slice(0, 4)} />}
      </section>
    </>
  );
}

export function RunList({ sessions }: { sessions: SavedSession[] }) {
  return (
    <ul className="stack" style={{ listStyle: 'none', padding: 0, marginTop: 16 }}>
      {sessions.map((x) => {
        const sc = scenarioById(x.scenarioId);
        const href = x.status === 'active' ? `/session/${x.id}/${x.choices.length ? 'war-room' : 'brief'}` : `/session/${x.id}/final`;
        return (
          <li key={x.id} className="panel-quiet row" style={{ justifyContent: 'space-between' }}>
            <span>
              <strong>{sc?.title ?? x.scenarioId}</strong> as {sc ? companyName(sc, x.setup.side) : x.setup.side} · {x.setup.difficulty}
              <span className="muted small"> · {x.status === 'active' ? `round ${x.choices.length + 1} of ${sc?.rounds.length ?? '?'}` : x.status === 'insolvent' ? 'ran out of cash' : `score ${x.score}`}</span>
            </span>
            <Link to={href}>{x.status === 'active' ? 'Resume' : 'View report'}</Link>
          </li>
        );
      })}
    </ul>
  );
}

export function Play() {
  const s = publishedScenarios();
  return (
    <div className="wrap page stack" style={{ ['--s' as string]: '24px' }}>
      <h1 className="display h1">Choose how to play</h1>
      <div className="grid-3">
        <section className="panel stack" aria-labelledby="m-imagined">
          <span className="tag">Available</span>
          <h2 id="m-imagined" className="title">Imagined</h2>
          <p className="muted">Fictional companies in a believable market. Learn the levers without needing to know anyone's history.</p>
          <Link className="btn btn-primary" to="/battles?mode=imagined">Browse imagined battles</Link>
        </section>
        <section className="panel stack" aria-labelledby="m-historic">
          <span className="tag tag-fiction">In research</span>
          <h2 id="m-historic" className="title">Historic</h2>
          <p className="muted">Real rivalries at documented decision points. None are published yet: each needs sourced facts and editorial review before it ships, so you will not see invented history here.</p>
        </section>
        <section className="panel stack" aria-labelledby="m-personal">
          <span className="tag tag-fiction">Planned</span>
          <h2 id="m-personal" className="title">Personal</h2>
          <p className="muted">Model your own business with your own numbers, kept private by default. Arrives with the scenario creator.</p>
        </section>
      </div>
      <h2 className="display h3">Session formats</h2>
      <p className="muted">Quick battles run 3 to 5 rounds in about 10 minutes. Campaigns and the daily challenge are in development. {s.length} published battle{s.length === 1 ? '' : 's'} today.</p>
    </div>
  );
}

export function Battles() {
  const all = publishedScenarios();
  const [q, setQ] = useState('');
  const [industry, setIndustry] = useState('all');
  const industries = [...new Set(all.map((s) => s.industry))];
  const list = all.filter((s) => (industry === 'all' || s.industry === industry)
    && (q.trim() === '' || `${s.title} ${s.subtitle} ${s.companies.map((c) => c.name).join(' ')}`.toLowerCase().includes(q.toLowerCase())));
  return (
    <div className="wrap page stack" style={{ ['--s' as string]: '24px' }}>
      <h1 className="display h1">Battles</h1>
      <form className="row" role="search" onSubmit={(e) => e.preventDefault()}>
        <div className="field" style={{ flex: '1 1 260px' }}>
          <label htmlFor="q">Search battles</label>
          <input id="q" className="input" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Company, industry or title" />
        </div>
        <div className="field" style={{ flex: '0 1 220px' }}>
          <label htmlFor="ind">Industry</label>
          <select id="ind" className="input" value={industry} onChange={(e) => setIndustry(e.target.value)}>
            <option value="all">All industries</option>
            {industries.map((x) => <option key={x}>{x}</option>)}
          </select>
        </div>
      </form>
      <p className="small muted" aria-live="polite">{list.length} battle{list.length === 1 ? '' : 's'} published</p>
      {list.length === 0 && <p>No published battles match that search. Clear the search to see everything available.</p>}
      {list.map((s) => {
        const [a, b] = s.companies.filter((c) => c.playable);
        return (
          <Link key={s.id} to={`/battles/${s.slug}/setup`} className="panel battle-card" aria-label={`${s.title}: ${a!.name} versus ${b!.name}. Set up battle.`}>
            <div className="battle-art" aria-hidden="true">
              <Can color={a!.color} name={a!.name} /><Can color={b!.color} name={b!.name} />
            </div>
            <div className="battle-body stack">
              <div className="row"><span className="tag tag-fiction">Fictional</span><span className="tag">{s.mode === 'imagined' ? 'Imagined' : s.mode}</span></div>
              <h2 className="display h3">{s.title}</h2>
              <p className="muted" style={{ margin: 0 }}>{s.subtitle}</p>
              <ul className="meta-list">
                <li><strong>{a!.name}</strong> vs <strong>{b!.name}</strong></li>
                <li>{s.industry}</li>
                <li>{s.rounds.length} rounds</li>
                <li>About {s.estimatedMinutes} min</li>
                <li>3 difficulty levels</li>
              </ul>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

export function Setup() {
  const { slug } = useParams();
  const s = getScenario(slug ?? '');
  const nav = useNavigate();
  const profile = getProfile();
  const playable = s?.companies.filter((c) => c.playable) ?? [];
  const [side, setSide] = useState(playable[0]?.id ?? '');
  const [difficulty, setDifficulty] = useState<Difficulty>(profile?.defaultDifficulty ?? 'competitor');
  const [error, setError] = useState<string | null>(null);
  if (!s) return <div className="wrap page"><h1 className="display h2">Battle not found</h1><p>This battle is not published. <Link to="/battles">See all battles</Link>.</p></div>;
  const launch = () => {
    const created = startSession(s, { side, difficulty, format: 'quick' });
    if (!created) { setError('Your browser blocked saving. Free up storage or leave private browsing, then try again.'); return; }
    nav(`/session/${created.id}/brief`);
  };
  return (
    <div className="wrap page stack" style={{ ['--s' as string]: '28px' }}>
      <div className="stack">
        <span className="tag tag-fiction">Fictional scenario · {s.rounds.length} rounds · about {s.estimatedMinutes} minutes</span>
        <h1 className="display h1">{s.title}</h1>
        <p className="lede">{s.subtitle}</p>
      </div>
      <fieldset>
        <legend>Choose your side</legend>
        <div className="choice-grid">
          {playable.map((c) => (
            <label key={c.id} className="choice">
              <input type="radio" name="side" value={c.id} checked={side === c.id} onChange={() => setSide(c.id)} />
              <span className="choice-body">
                <span className="choice-title"><span className="chip-dot" style={{ background: c.color }} />{c.name}</span>
                <span className="small muted">{c.tagline}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend>Difficulty</legend>
        <div className="choice-grid">
          {(['explorer', 'competitor', 'executive'] as const).map((d) => {
            const p = s.difficultyProfiles[d]!;
            return (
              <label key={d} className="choice">
                <input type="radio" name="difficulty" value={d} checked={difficulty === d} onChange={() => setDifficulty(d)} />
                <span className="choice-body">
                  <span className="choice-title">{p.label}</span>
                  <span className="small muted">{p.description} Starting cash {money(Math.floor(playable[0]!.initial.cashCents * p.startingCashBp / 10000))}.</span>
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>
      <section className="panel-quiet stack" aria-labelledby="obj">
        <h2 id="obj" className="title">How you are scored</h2>
        <ul style={{ margin: 0, paddingLeft: 20 }}>
          {s.objectives.map((o) => <li key={o.metric}>{o.label}: {o.weight}%</li>)}
        </ul>
        <p className="small muted" style={{ margin: 0 }}>Source status: fully fictional, no historical claims. Your session is pinned to scenario version {s.version}.</p>
      </section>
      {error && <p className="notice notice-warn" role="alert">{error}</p>}
      <div className="row"><button className="btn btn-primary" onClick={launch}>Start battle</button><Link className="btn-ghost btn" to="/battles">Back to battles</Link></div>
    </div>
  );
}

export function useScenarioCount() { return useMemo(() => publishedScenarios().length, []); }
