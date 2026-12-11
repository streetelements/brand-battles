import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { publishedCatalog, getScenario, catalogEntry, useScenarios, type ScenarioSummary } from '../lib/content';
import { ContentGate, ContentStatus } from '../components/ContentGate';
import type { Difficulty, Scenario } from '@bb/schema';
import { ArenaBackdrop, artLogo, Can, heroObjectFor, HeroTitle, Icon } from '../components/Art';
import { PoweredBy } from '../components/Layout';
import { startSession, companyName, scenarioById } from '../lib/game';
import { getProfile, listSessions, type SavedSession } from '../lib/storage';
import { money, units } from '../lib/format';
import { forFormat, roundCount } from '@bb/engine';
import { dailySeed, dailyStreak, isPractice, longestDailyStreak, officialAttempt, timeLeft, utcDate } from '../lib/daily';
import { SealedDossier } from '../components/Excitement';

export function useSessions(): SavedSession[] {
  const [list, setList] = useState(listSessions);
  useEffect(() => {
    const f = () => setList(listSessions());
    window.addEventListener('bb-store', f);
    window.addEventListener('storage', f);
    return () => { window.removeEventListener('bb-store', f); window.removeEventListener('storage', f); };
  }, []);
  return list;
}

function useTick(ms: number) {
  const [, set] = useState(0);
  useEffect(() => { const t = setInterval(() => set((n) => n + 1), ms); return () => clearInterval(t); }, [ms]);
}

/* ---------------------------------------------------------------- home */

export function Home() {
  const featured = publishedCatalog();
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
      <section className="hero-band home-hero" aria-labelledby="hero-title">
        <ArenaBackdrop />
        <div className="wrap hero-band-inner">
          <div className="hero-grid">
            <Can className="hero-can hero-can-l reveal-l" color={a!.color} name={a!.name} kind={heroObjectFor(s.industry)} logo={artLogo(s, a!)} />
            <div className="hero-center reveal-t">
              <HeroTitle id="hero-title" line1="Battling" line2="Brands" sub="Real companies. Real rivalries. Your decisions." />
              <div className="row center" style={{ marginTop: 14 }}><PoweredBy className="powered-hero" /></div>
              <div className="hero-ctas">
                <Link className="btn btn-primary btn-xl" to={`/battles/${s.slug}/setup`}><Icon name="gamepad" />Play free</Link>
                {active
                  ? <Link className="btn btn-secondary" to={`/session/${active.id}/${active.choices.length ? 'war-room' : 'brief'}`}><Icon name="play" />Resume your battle</Link>
                  : <Link className="btn btn-secondary" to="/daily"><Icon name="calendar" />Today's challenge</Link>}
              </div>
              <p className="featured-caption">Featured: <strong>{s.title}</strong>{s.fictional ? '. A fictional rivalry.' : `, ${s.era}. Real history, your decisions.`}</p>
            </div>
            <Can className="hero-can hero-can-r reveal-r" color={b!.color} name={b!.name} kind={heroObjectFor(s.industry)} logo={artLogo(s, b!)} />
          </div>
        </div>
      </section>

      <section className="wrap page stack" style={{ ['--s' as string]: '22px', paddingTop: 8 }} aria-label="Ways to play">
        <div className="grid-4">
          <ModeCard icon="hourglass" title="Historic mode" text="Replay real brand rivalries and try to change history." to="/battles?kind=real" status="Play now" />
          <ModeCard icon="person" title="Personal mode" text="Put your own brand in the arena against a rival you name." to="/personal" status="Play now" />
          <ModeCard icon="bolt" title="Imagined mode" text="Fictional brands, real strategy. Playable right now." to="/battles?kind=fictional" status="Play now" />
          <ModeCard icon="cap" title="Classroom edition" text="Lessons, teams and teacher reports, built for educators." status="Planned" />
        </div>
        <div className="grid-2">
          <DailyStrip />
          <section className="panel strip" aria-labelledby="act-h">
            <Icon name="pulse" />
            <div>
              <h2 id="act-h" className="strip-title">Your activity</h2>
              {sessions.length === 0
                ? <p className="small muted" style={{ margin: '6px 0 0' }}>No battles yet. Your games show up here, saved in this browser. We never show made-up player activity.</p>
                : <ul className="small" style={{ margin: '6px 0 0', paddingLeft: 18 }}>{sessions.slice(0, 3).map((x) => <li key={x.id}>{describeRun(x)}</li>)}</ul>}
            </div>
            <Link className="btn btn-ghost" to="/hq">Open HQ</Link>
          </section>
        </div>
        <div className="features">
          <Feature icon="gamepad" title="Free to play" text="No cost, no energy timers, no paid advantages." />
          <Feature icon="users" title="All skill levels" text="Explorer, Competitor and Executive difficulty." />
          <Feature icon="target" title="Same choices, same result" text="A deterministic simulation you can replay to the cent." />
          <Feature icon="chart" title="Learn from the ledger" text="See exactly why revenue, profit and share moved." />
        </div>
      </section>
    </>
  );
}

function describeRun(x: SavedSession) {
  const sc = scenarioById(x.scenarioId);
  const who = sc ? companyName(sc, x.setup.side) : x.setup.side;
  if (x.status === 'active') return `${who} in ${sc?.title ?? x.scenarioId}: round ${x.choices.length + 1} in progress`;
  if (x.status === 'insolvent') return `${who} in ${sc?.title ?? x.scenarioId}: ran out of cash`;
  return `${who} in ${sc?.title ?? x.scenarioId}: scored ${x.score}`;
}

function ModeCard({ icon, title, text, status, to }: { icon: string; title: string; text: string; status: string; to?: string }) {
  const body = (
    <>
      <Icon name={icon} />
      <h2 className="title">{title}{to && <Icon name="arrow" className="icon" />}</h2>
      <p>{text}</p>
      <span><span className={`badge ${to ? 'badge-live' : 'badge-quiet'}`}>{status}</span></span>
    </>
  );
  return to ? <Link to={to} className="panel mode-card">{body}</Link> : <section className="panel mode-card" aria-label={`${title}: ${status}`}>{body}</section>;
}

function Feature({ icon, title, text }: { icon: string; title: string; text: string }) {
  return <div className="feature"><Icon name={icon} /><h3 className="title">{title}</h3><p>{text}</p></div>;
}

function DailyStrip() {
  useTick(30000);
  const s = publishedCatalog().find((x) => x.formats.includes('daily'));
  if (!s) return null;
  return (
    <section className="panel strip" aria-labelledby="daily-h">
      <Icon name="calendar" />
      <div>
        <h2 id="daily-h" className="strip-title">Daily challenge</h2>
        <p className="small" style={{ margin: '6px 0 0' }}><strong>{s.title}</strong>: same market, same seed for everyone today. New challenge in {timeLeft()}.</p>
      </div>
      <Link className="btn btn-primary" to="/daily">Play today</Link>
    </section>
  );
}

/* ---------------------------------------------------------------- modes */

export function Play() {
  return (
    <div className="wrap page stack" style={{ ['--s' as string]: '24px' }}>
      <HeroTitle line1="Choose your" line2="game mode" sub="Pick the kind of battle, then the format." />
      <div className="grid-4">
        <ModeCard icon="bolt" title="Imagined" text="Fictional companies in a believable market. Learn the levers without needing anyone's history." to="/battles?kind=fictional" status="Play now" />
        <ModeCard icon="calendar" title="Daily challenge" text="One shared seed per day and difficulty. First finished run counts; replays are practice." to="/daily" status="Play now" />
        <ModeCard icon="hourglass" title="Historic" text="Real rivalries at documented decision points, with every historical fact cited. Start with Coca-Cola vs. Pepsi, 1975 to 1985." to="/battles?kind=real" status="Play now" />
        <ModeCard icon="person" title="Personal" text="Your business and a rival you name, in a market template that fits. Stays in your browser." to="/personal" status="Play now" />
      </div>
      <p className="muted">Formats: Quick battles run 3 to 5 rounds in about 10 minutes and the daily runs 3 rounds. Campaigns play a full season of 8 to 12 rounds; pick Campaign on the battle setup screen where a battle offers one.</p>
    </div>
  );
}

/* ---------------------------------------------------------------- battle selection */

export const DIFF_META: Record<Difficulty, { icon: string; hint: string }> = {
  explorer: { icon: 'star', hint: 'Learn the basics' },
  competitor: { icon: 'chart', hint: 'A real challenge' },
  executive: { icon: 'trophy', hint: 'High-stakes strategy' },
  legend: { icon: 'crown', hint: 'A rival that never rests' },
};

export function BattleSelect() {
  const { slug } = useParams();
  const nav = useNavigate();
  const all = publishedCatalog();
  const profile = getProfile();
  const [params] = useSearchParams();
  const initialKind = slug ? (catalogEntry(slug)?.fictional ? 'fictional' : 'real') : params.get('kind') === 'real' ? 'real' : params.get('kind') === 'fictional' ? 'fictional' : 'all';
  const [kind, setKind] = useState<'fictional' | 'real' | 'all'>(initialKind);
  const [q, setQ] = useState('');
  const industries = useMemo(() => [...new Set(all.map((s) => s.industry))], [all]);
  const [industry, setIndustry] = useState<string>('all');
  const [picked, setPicked] = useState<string>(slug && catalogEntry(slug) ? slug : (all.find((x) => initialKind === 'all' || (initialKind === 'real') === !x.fictional) ?? all[0]!).slug);
  const sum = catalogEntry(picked)!;
  const gate = useScenarios([picked]);
  const s = getScenario(picked);
  const playable = sum.companies.filter((c) => c.playable);
  const [sideRaw, setSide] = useState(playable[0]!.id);
  const side = playable.some((c) => c.id === sideRaw) ? sideRaw : playable[0]!.id;
  const [difficulty, setDifficulty] = useState<Difficulty>(profile?.defaultDifficulty ?? 'competitor');
  const [formatRaw, setFormat] = useState<'quick' | 'campaign'>('quick');
  const [blitz, setBlitz] = useState(false);
  const format = formatRaw === 'campaign' && sum.formats.includes('campaign') ? 'campaign' : 'quick';
  const roundsN = format === 'campaign' ? sum.campaignRounds : sum.quickRounds;
  const minutes = Math.round(sum.estimatedMinutes * roundsN / sum.quickRounds);
  const [error, setError] = useState<string | null>(null);
  const [shown, setShown] = useState(12);
  useEffect(() => setShown(12), [kind, q, industry]);
  const list = all.filter((x) => (kind === 'all' || (kind === 'real') === !x.fictional) && (industry === 'all' || x.industry === industry)
    && (q.trim() === '' || `${x.title} ${x.subtitle} ${x.industry} ${x.companies.map((c) => c.name).join(' ')}`.toLowerCase().includes(q.toLowerCase())))
    // Arriving from a link to one scenario: list it first.
    .sort((a, b) => (a.slug === slug ? -1 : b.slug === slug ? 1 : 0));
  // Keep the picked battle inside the visible list, so the company picker always matches what is shown.
  useEffect(() => { if (list.length && !list.some((x) => x.slug === picked)) setPicked(list[0]!.slug); }, [kind, industry, q]); // eslint-disable-line react-hooks/exhaustive-deps

  const launch = () => {
    if (!s) return;
    const created = startSession(s, { side, difficulty, format }, blitz ? { blitz: { seconds: BLITZ_SECONDS } } : {});
    if (!created) { setError('Your browser blocked saving. Free up storage or leave private browsing, then try again.'); return; }
    nav(`/session/${created.id}/brief`);
  };
  const stepNow = 4;
  return (
    <>
      <section className="hero-band">
        <ArenaBackdrop variant="short" />
        <div className="wrap hero-band-inner" style={{ paddingBottom: 24 }}>
          <HeroTitle kicker="Battle selection" line1="Choose your" line2="battle" sub="Pick an industry, choose a rivalry, select your company and set your battle options." />
        </div>
      </section>
      <div className="wrap page stack" style={{ ['--s' as string]: '20px', paddingTop: 12 }}>
        <ol className="steps" aria-label="Setup steps">
          {['Select industry', 'Choose a rivalry', 'Pick your company', 'Set battle options'].map((t, i) => (
            <li key={t} className={i + 1 < stepNow ? 'done' : i + 1 === stepNow ? 'now' : ''}><span className="num">{i + 1}</span>{t}</li>
          ))}
        </ol>
        <div className="select-layout">
          <nav className="panel industry-rail" aria-labelledby="ind-h">
            <div className="panel-head"><Icon name="target" /><h2 id="ind-h" className="title">Industry</h2></div>
            <ul>
              <li><button className="industry-btn" aria-pressed={industry === 'all'} onClick={() => setIndustry('all')}><Icon name="globe" />All industries<span className="count">{all.length}</span></button></li>
              {industries.map((ind) => (
                <li key={ind}><button className="industry-btn" aria-pressed={industry === ind} onClick={() => setIndustry(ind)}><Icon name="flask" />{ind}<span className="count">{all.filter((x) => x.industry === ind).length}</span></button></li>
              ))}
            </ul>
            <p className="tiny muted" style={{ margin: '12px 0 0' }}>Only industries with a published battle are listed. More arrive as scenarios pass review.</p>
          </nav>

          <section className="stack" style={{ ['--s' as string]: '16px', minWidth: 0 }} aria-labelledby="rv-h">
            <h2 id="rv-h" className="sr-only">Rivalries</h2>
            <div className="row between">
              <div className="seg" role="group" aria-label="Company type">
                <button aria-pressed={kind === 'all'} onClick={() => setKind('all')}><Icon name="globe" />All</button>
                <button aria-pressed={kind === 'real'} onClick={() => setKind('real')}><Icon name="factory" />Real</button>
                <button aria-pressed={kind === 'fictional'} onClick={() => setKind('fictional')}><Icon name="flask" />Fictional</button>
              </div>
              <div className="field" style={{ flex: '1 1 220px' }}>
                <label htmlFor="q" className="sr-only">Search battles</label>
                <input id="q" className="input" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search rivalries, companies or industries" />
              </div>
            </div>
            {list.length === 0 ? (
              <p className="panel-quiet">No published battles match that search. Clear the search or pick All industries.</p>
            ) : <>
              {list.slice(0, shown).map((x) => <RivalryHero key={x.id} s={x} selected={x.slug === picked} onSelect={() => setPicked(x.slug)} />)}
              {list.length > shown && (
                <div className="row" style={{ justifyContent: 'center', gap: 12 }}>
                  <span className="tiny muted" aria-live="polite">Showing {shown} of {list.length} battles</span>
                  <button className="btn btn-secondary" onClick={() => setShown((n) => n + 12)}>Show more battles</button>
                </div>
              )}
            </>}
            <div className="info-tiles">
              <InfoTile icon="brief" title="Battle brief" text="The situation, stakes and objectives before you spend a dollar." />
              <InfoTile icon="chart" title="Market intel" text={s ? `${units(s.market.baseDemandUnits)} units a round across ${s.segments.length} shopper segments.` : 'Loading market data.'} />
              <InfoTile icon="users" title="Executive advisors" text="Five fictional executives who read the business differently." />
            </div>
          </section>

          {!s ? <aside className="stack" aria-label="Your battle setup"><ContentStatus state={gate} /></aside> : (
          <aside className="stack" style={{ ['--s' as string]: '16px' }} aria-label="Your battle setup">
            <fieldset className="panel stack" style={{ ['--s' as string]: '10px' }}>
              <legend className="sr-only">Choose your company</legend>
              <div className="panel-head" aria-hidden="true"><span className="badge">3</span><span className="title">Choose your company</span></div>
              {playable.map((c) => (
                <button key={c.id} className="side-btn" aria-pressed={side === c.id} onClick={() => setSide(c.id)}>
                  <span className="radio" />
                  <span><span className="side-name" style={{ color: c.color }}>{c.name}</span><span className="tiny" style={{ display: 'block', color: 'var(--platinum)', marginTop: 4 }}>{c.tagline}</span></span>
                </button>
              ))}
            </fieldset>
            <fieldset className="panel stack" style={{ ['--s' as string]: '12px' }}>
              <legend className="sr-only">Set battle options</legend>
              <div className="panel-head" aria-hidden="true"><span className="badge">4</span><span className="title">Set battle options</span></div>
              {s.formats.includes('campaign') && <>
                <div className="label" id="fmt-l" style={{ fontWeight: 800, fontSize: 14 }}>Format</div>
                <div className="diff-grid fmt-grid" role="group" aria-labelledby="fmt-l">
                  <button className="diff-btn" aria-pressed={format === 'quick'} onClick={() => setFormat('quick')}><Icon name="bolt" /><strong>Quick battle</strong><span>{sum.quickRounds} rounds, about {s.estimatedMinutes} min</span></button>
                  <button className="diff-btn" aria-pressed={format === 'campaign'} onClick={() => setFormat('campaign')}><Icon name="calendar" /><strong>Campaign</strong><span>{sum.campaignRounds} rounds, a full season</span></button>
                </div>
              </>}
              <div className="label" id="diff-l" style={{ fontWeight: 800, fontSize: 14 }}>Difficulty</div>
              <div className="diff-grid" role="group" aria-labelledby="diff-l">
                {(['explorer', 'competitor', 'executive', 'legend'] as const).map((d) => (
                  <button key={d} className="diff-btn" aria-pressed={difficulty === d} onClick={() => setDifficulty(d)}>
                    <Icon name={DIFF_META[d].icon} /><strong>{s.difficultyProfiles[d]!.label}</strong><span>{DIFF_META[d].hint}</span>
                  </button>
                ))}
              </div>
              <p className="tiny muted" style={{ margin: 0 }}>{s.difficultyProfiles[difficulty]!.description}</p>
              <label className="blitz-toggle">
                <input type="checkbox" checked={blitz} onChange={(e) => setBlitz(e.target.checked)} />
                <span><strong><Icon name="hourglass" />Blitz mode</strong><span className="tiny muted" style={{ display: 'block' }}>{BLITZ_SECONDS} seconds per decision and faster music. When time runs out, your selected card locks in, or the cheapest move you can afford if none is selected. Off by default.</span></span>
              </label>
              <dl className="kv">
                {!s.fictional && <><dt><Icon name="hourglass" />Era</dt><dd>{s.era}</dd></>}
                <dt><Icon name="calendar" />Format</dt><dd>{format === 'campaign' ? 'Campaign' : 'Quick'}, {roundsN} rounds</dd>
                <dt><Icon name="hourglass" />Time</dt><dd>About {minutes} min</dd>
                <dt><Icon name="piggy" />Your own cash</dt><dd>{money(Math.floor(s.companies.find((c) => c.id === side)!.initial.cashCents * s.difficultyProfiles[difficulty]!.startingCashBp / 10000))}</dd>
                {s.difficultyProfiles[difficulty]!.loan && <><dt><Icon name="scales" />Loan</dt><dd>{money(s.difficultyProfiles[difficulty]!.loan!.principalCents)} due R{s.difficultyProfiles[difficulty]!.loan!.dueRound}</dd></>}
                <dt><Icon name="person" />Mode</dt><dd>Solo{blitz ? ', Blitz' : ''}</dd>
                <dt><Icon name="book" />Sources</dt><dd>{s.fictional ? 'Fictional, no claims' : `${s.sources.length} cited`}</dd>
              </dl>
              <details>
                <summary>How you are scored</summary>
                <ul className="bullets small">{forFormat(s, format).objectives.map((o) => <li key={o.metric}>{o.label}: {o.weight}%</li>)}</ul>
              </details>
            </fieldset>
            {error && <p className="notice notice-warn" role="alert">{error}</p>}
            <button className="btn btn-primary btn-xl btn-block" onClick={launch}><Icon name="gamepad" />Launch battle</button>
            <p className="tiny muted" style={{ margin: 0, textAlign: 'center' }}>Your session is pinned to scenario version {s.version}.{!s.fictional ? ' Historic campaign: research beta, sources cited, awaiting editorial review. Company names are used for reference only; no affiliation or endorsement is implied.' : ''}</p>
          </aside>
          )}
        </div>
      </div>
    </>
  );
}

function InfoTile({ icon, title, text }: { icon: string; title: string; text: string }) {
  return <div className="panel info-tile"><Icon name={icon} /><h3 className="title">{title}</h3><p>{text}</p></div>;
}

const BLITZ_SECONDS = 45;

/** Daily streak: consecutive days with a finished official run (this browser only). */
function StreakBar({ streak, best, doneToday }: { streak: number; best: number; doneToday: boolean }) {
  return (
    <div className="streak" role="status">
      <span className="streak-flame" aria-hidden="true"><Icon name="bolt" /></span>
      <span><strong>{streak === 0 ? 'No streak yet' : `${streak}-day streak`}</strong>{' '}
        <span className="small muted">{streak === 0 ? 'Finish today\'s official run to start one.' : doneToday ? 'Locked in for today. Come back tomorrow to keep it alive.' : 'Play today to keep it alive.'}{best > streak ? ` Best: ${best} days.` : ''}</span>
      </span>
    </div>
  );
}

function RivalryHero({ s, selected, onSelect }: { s: ScenarioSummary; selected: boolean; onSelect: () => void }) {
  const [a, b] = s.companies.filter((c) => c.playable);
  const words = s.title.split(' ');
  const side = (c: typeof a) => (
    <div className="stack" style={{ ['--s' as string]: '10px', justifyItems: 'center' }}>
      <Can className="can-art" color={c!.color} name={c!.name} kind={heroObjectFor(s.industry)} logo={artLogo(s, c!)} />
    </div>
  );
  return (
    <button className="panel rivalry-hero" aria-pressed={selected} onClick={onSelect} aria-label={`${s.title}: ${a!.name} versus ${b!.name}${selected ? ', selected' : ''}`}>
      <ArenaBackdrop variant="short" />
      {side(a)}
      <div className="rivalry-center">
        <p className="title" style={{ fontSize: 22, margin: 0 }}>{s.fictional ? <>{a!.name} <span className="magenta">vs</span> {b!.name}</> : <>{s.scenarioId ?? s.campaignId ?? 'Historic'}, {s.era}</>}</p>
        <p className="display rivalry-name title-2tone" style={{ margin: '6px 0' }}>{s.fictional || s.scenarioId ? <><span className="l1">{words.length > 1 ? words.slice(0, -1).join(' ') : s.title}</span>{words.length > 1 && <span className="l2">{words[words.length - 1]}</span>}</> : <><span className="l1">{a!.name}</span><span className="l2">vs. {b!.name}</span></>}</p>
        <p className="small" style={{ margin: '0 auto', color: 'var(--text)' }}>{s.subtitle}</p>
        <div className="facts"><span>{s.industry}</span><span>{s.quickRounds} rounds{s.formats.includes('campaign') ? ` or ${s.campaignRounds}-round campaign` : ''}</span><span>{s.fictional ? 'Fictional' : `Historic, ${s.era}`}</span>{!s.fictional && <span>{s.sourceCount} sources</span>}</div>
      </div>
      {side(b)}
    </button>
  );
}

/* ---------------------------------------------------------------- daily */

export function Daily() {
  const daily = publishedCatalog().find((x) => x.formats.includes('daily'));
  if (!daily) return <div className="wrap page"><p>No daily challenge is published today.</p></div>;
  return <ContentGate slugs={[daily.slug]}>{() => <DailyInner s={getScenario(daily.slug)!} />}</ContentGate>;
}

function DailyInner({ s }: { s: Scenario }) {
  useTick(30000);
  const nav = useNavigate();
  const sessions = useSessions();
  const profile = getProfile();
  const date = utcDate();
  const [difficulty, setDifficulty] = useState<Difficulty>(profile?.defaultDifficulty ?? 'competitor');
  const [side, setSide] = useState(s.companies.find((c) => c.playable)?.id ?? '');
  const [error, setError] = useState<string | null>(null);
  const official = officialAttempt(sessions, date, difficulty);
  const todays = sessions.filter((x) => x.dailyDate === date);
  const rollover = new Date(Date.UTC(Number(date.slice(0, 4)), Number(date.slice(5, 7)) - 1, Number(date.slice(8, 10)) + 1));
  const start = () => {
    const created = startSession(s, { side, difficulty, format: 'daily', seed: dailySeed(date, difficulty) }, { dailyDate: date });
    if (!created) { setError('Your browser blocked saving. Free up storage or leave private browsing, then try again.'); return; }
    nav(`/session/${created.id}/brief`);
  };
  return (
    <>
      <section className="hero-band">
        <ArenaBackdrop variant="short" />
        <div className="wrap hero-band-inner"><HeroTitle kicker="Daily briefing" line1="Today's" line2="challenge" sub={`${s.title}, ${date} (UTC). Same market, same rival moves, same events for every player on your difficulty.`} /></div>
      </section>
      <div className="wrap page stack" style={{ ['--s' as string]: '20px', paddingTop: 8 }}>
        <StreakBar streak={dailyStreak(sessions, date)} best={longestDailyStreak(sessions)} doneToday={todays.some((x) => x.status !== 'active' && !isPractice(x, sessions))} />
        <SealedDossier date={date}>
        <div className="grid-2">
          <section className="panel stack" aria-labelledby="dc-h">
            <div className="panel-head"><Icon name="calendar" /><h2 id="dc-h" className="title">Set up your run</h2><span className="aside">New challenge in {timeLeft()}</span></div>
            <p className="small" style={{ margin: 0 }}>Resets at {rollover.toLocaleString(undefined, { weekday: 'short', hour: 'numeric', minute: '2-digit' })} your time. Your first finished run on each difficulty is your official score; anything after is practice and never replaces it.</p>
            <div className="label" id="dside" style={{ fontWeight: 800, fontSize: 14 }}>Company</div>
            <div className="diff-grid" style={{ gridTemplateColumns: '1fr 1fr' }} role="group" aria-labelledby="dside">
              {s.companies.filter((c) => c.playable).map((c) => (
                <button key={c.id} className="diff-btn" aria-pressed={side === c.id} onClick={() => setSide(c.id)}><strong>{c.name}</strong></button>
              ))}
            </div>
            <div className="label" id="ddiff" style={{ fontWeight: 800, fontSize: 14 }}>Difficulty</div>
            <div className="diff-grid" role="group" aria-labelledby="ddiff">
              {(['explorer', 'competitor', 'executive', 'legend'] as const).map((d) => (
                <button key={d} className="diff-btn" aria-pressed={difficulty === d} onClick={() => setDifficulty(d)}><Icon name={DIFF_META[d].icon} /><strong>{s.difficultyProfiles[d]!.label}</strong></button>
              ))}
            </div>
            {error && <p className="notice notice-warn" role="alert">{error}</p>}
            <button className="btn btn-primary btn-xl btn-block" onClick={start}><Icon name="gamepad" />{official ? 'Play practice run' : 'Play official run'}</button>
          </section>
          <section className="panel stack" aria-labelledby="dr-h">
            <div className="panel-head"><Icon name="trophy" /><h2 id="dr-h" className="title">Your results today</h2></div>
            {todays.length === 0 ? <p className="muted" style={{ margin: 0 }}>You have not played today's challenge yet.</p> : (
              <ul className="bullets">
                {todays.map((x) => (
                  <li key={x.id}>
                    {s.difficultyProfiles[x.setup.difficulty]!.label}, {companyName(s, x.setup.side)}: {x.status === 'active' ? 'in progress' : `score ${x.score}`}{' '}
                    <span className={`badge ${x.status === 'active' ? 'badge-quiet' : isPractice(x, sessions) ? 'badge-quiet' : 'badge-live'}`}>{x.status === 'active' ? 'In progress' : isPractice(x, sessions) ? 'Practice' : 'Official'}</span>{' '}
                    <Link to={x.status === 'active' ? `/session/${x.id}/war-room` : `/session/${x.id}/final`}>{x.status === 'active' ? 'Resume' : 'Report'}</Link>
                  </li>
                ))}
              </ul>
            )}
            <p className="tiny muted" style={{ margin: 0 }}>Scores are saved in this browser only. Public daily rankings need server-verified runs and are not live yet.</p>
          </section>
        </div>
        </SealedDossier>
      </div>
    </>
  );
}

/* ---------------------------------------------------------------- shared list */

export function RunList({ sessions }: { sessions: SavedSession[] }) {
  return (
    <ul className="stack" style={{ listStyle: 'none', padding: 0, margin: 0, ['--s' as string]: '10px' }}>
      {sessions.map((x) => {
        const sc = scenarioById(x.scenarioId);
        const href = x.status === 'active' ? `/session/${x.id}/${x.choices.length ? 'war-room' : 'brief'}` : `/session/${x.id}/final`;
        return (
          <li key={x.id} className="panel-quiet row between">
            <span>
              <strong>{sc?.title ?? x.scenarioId}</strong> as {sc ? companyName(sc, x.setup.side) : x.setup.side} · {x.setup.difficulty}{x.dailyDate ? ` · daily ${x.dailyDate}` : ''}
              <span className="muted small"> · {x.status === 'active' ? `round ${x.choices.length + 1} of ${sc ? roundCount(sc, x.setup.format) : '?'}` : x.status === 'insolvent' ? 'ran out of cash' : `score ${x.score}`}</span>
            </span>
            <Link to={href}>{x.status === 'active' ? 'Resume' : 'View report'}</Link>
          </li>
        );
      })}
    </ul>
  );
}
