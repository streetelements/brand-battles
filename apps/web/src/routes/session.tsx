import { useMemo, useRef, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { advisorBriefing, availableOptions, createSession, hashState, previewOption, scoreSession, type Ledger, type TurnResult, checkCondition } from '@bb/engine';
import type { Option, Scenario } from '@bb/schema';
import { useLoadedGame } from '../components/SessionShell';
import { AdvisorPortrait, ArenaBackdrop, artLogo, Avatar, Can, heroObjectFor, HeroTitle, Icon, tagIcon } from '../components/Art';
import { AdSlot } from '../components/Campaign';
import { getCampaign, campaignSummaries } from '../lib/content';
import { Counter } from '../components/Counter';
import { companyColor, companyName, lockDecision, startSession, type LoadedGame, continueCampaignRun } from '../lib/game';
import { delta, index, money, price, share, units } from '../lib/format';
import { getProfile, newId } from '../lib/storage';
import { prefersReducedMotion } from '../lib/motion';
import { sfx, type Cue } from '../lib/audio';
import { Music } from '../components/Sound';
import { Beat, BreakingNews, Confetti, LockOverlay, RoundIntro, Shake } from '../components/Cinematic';
import { ClipCard, clipsFor, DeeperDive } from '../components/Media';
import { OnlineScore } from '../components/Online';
import { Announcer, BlitzClock, ChallengeFriend, ChallengeResult, RivalTransmission, ShareCard, TrophyUnlocks } from '../components/Excitement';
import { dailyStreak } from '../lib/daily';
import { listSessions } from '../lib/storage';

const base = (g: LoadedGame) => `/session/${g.saved.id}`;
/** In a full campaign, books and long videos wait for the last stage: their titles can give away what comes next. */
const spoils = (g: LoadedGame) => !!g.run && g.run.sessionIds.indexOf(g.saved.id) < campaignSummaries(g.run.campaignId).length - 1;

function Defs({ s }: { s: Scenario }) {
  const show = getProfile()?.showDefinitions ?? false;
  const p = s.difficultyProfiles[(useLoadedGame()).state.difficulty]!;
  if (!s.lessonMetadata || !(show || p.definitions)) return null;
  return (
    <details className="panel-quiet">
      <summary>Key terms</summary>
      <dl className="defs">{Object.entries(s.lessonMetadata.vocabulary).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
    </details>
  );
}

/* ---------------- brief ---------------- */
function Bars({ s, ids }: { s: Scenario; ids: string[] }) {
  const g = useLoadedGame();
  const rows = [['awareness', 'Awareness'], ['loyalty', 'Loyalty'], ['distribution', 'Reach'], ['innovation', 'Innovation']] as const;
  return (
    <div className="grid-2" style={{ gap: 14 }}>
      {ids.map((id) => {
        const c = g.state.companies.find((x) => x.id === id)!;
        return (
          <div key={id} className="stack" style={{ ['--s' as string]: '6px' }}>
            <p className="title" style={{ fontSize: 19, margin: 0, color: companyColor(s, id) }}>{companyName(s, id)}</p>
            {rows.map(([f, label]) => (
              <div key={f} className="small" style={{ display: 'grid', gridTemplateColumns: '84px 1fr 28px', alignItems: 'center', gap: 8 }}>
                <span style={{ color: 'var(--platinum)' }}>{label}</span>
                <span className="progress" aria-hidden="true" style={{ height: 8 }}><span style={{ width: `${c[f] / 100}%` }} /></span>
                <strong style={{ textAlign: 'right' }}>{index(c[f])}</strong>
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
}

export function Brief() {
  const g = useLoadedGame();
  const s = g.scenario;
  const me = g.state.side;
  const rival = g.state.rivalId;
  const b = s.briefing;
  const meC = s.companies.find((c) => c.id === me)!;
  const rivalC = s.companies.find((c) => c.id === rival)!;
  const next = g.state.status !== 'active' ? `${base(g)}/final` : `${base(g)}/war-room`;
  const startCash = g.results.length ? g.results[0]!.before.find((x) => x.id === me)!.cashCents : g.state.companies.find((x) => x.id === me)!.cashCents;
  // The opening position actually played (difficulty and carried campaign state included); rebuilding it is deterministic and cheap.
  const opening = createSession(s, g.saved.setup, g.carry ?? undefined);
  return (
    <>
    <Music theme="warroom" />
    <Beat id={`vs:${g.saved.id}`} cues={[['vs', 150]]} />
    <>
      <section className="hero-band home-hero" style={{ minHeight: 0 }}>
        <ArenaBackdrop />
        <div className="wrap hero-band-inner">
          <div className="hero-grid">
            <Can className="hero-can hero-can-l" color={meC.color} name={meC.name} kind={heroObjectFor(s.industry)} logo={artLogo(s, meC)} />
            <div className="hero-center">
              <HeroTitle kicker="Intelligence briefing" line1={`${s.title}:`} line2="Executive briefing" sub={`You run ${meC.name}. Your rival is ${rivalC.name}. ${s.subtitle}`} />
              <p className="featured-caption"><span className="badge badge-quiet">{s.mode === 'personal' ? 'Personal battle, saved on this device' : s.fictional ? 'Fictional scenario' : `Historic, ${s.era}`}</span> <span className="badge">{s.difficultyProfiles[g.state.difficulty]!.label}</span></p>
              {g.saved.campaign && <CampaignBanner g={g} />}
              {!s.fictional && <p className="tiny muted" style={{ margin: 0 }}>Research beta: sources cited, awaiting editorial review. Your choices and the results are simulated; the record of what really happened appears after each decision.</p>}
            </div>
            <Can className="hero-can hero-can-r" color={rivalC.color} name={rivalC.name} kind={heroObjectFor(s.industry)} logo={artLogo(s, rivalC)} />
          </div>
        </div>
      </section>
      <div className="wrap page stack" style={{ ['--s' as string]: '20px', paddingTop: 8 }}>
        <div className="grid-3">
          <section className="panel" aria-labelledby="sit-h">
            <div className="panel-head"><Icon name="target" /><h2 id="sit-h" className="title">The situation</h2></div>
            <p style={{ margin: 0 }}>{b?.situation ?? s.subtitle}</p>
          </section>
          <section className="panel" aria-labelledby="str-h">
            <div className="panel-head"><Icon name="chart" /><h2 id="str-h" className="title">Brand strength</h2><span className="aside">0 to 100</span></div>
            <Bars s={s} ids={[me, rival]} />
          </section>
          <section className="panel" aria-labelledby="mk-h">
            <div className="panel-head"><Icon name="globe" /><h2 id="mk-h" className="title">Market overview</h2></div>
            <div className="metrics" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
              <div className="metric"><span className="k">Units / round</span><span className="v" style={{ fontSize: 28 }}>{Math.round(s.market.baseDemandUnits / 1000)}k</span></div>
              <div className="metric"><span className="k">Your cash</span><span className="v" style={{ fontSize: 28 }}>{money(startCash, { compact: true })}</span></div>
              <div className="metric"><span className="k">Rounds</span><span className="v" style={{ fontSize: 28 }}>{s.rounds.length}</span></div>
            </div>
            <ul className="bullets small" style={{ marginTop: 14 }}>
              {s.segments.map((seg) => <li key={seg.id}>{seg.name}: {seg.weightBp / 100}% of demand, expect about {price(seg.referencePriceCents)}</li>)}
            </ul>
          </section>
        </div>
        <div className="grid-4">
          <section className="panel" aria-labelledby="ca-h">
            <div className="panel-head"><Icon name="scales" /><h2 id="ca-h" className="title">Competitor analysis</h2></div>
            <div className="stack" style={{ ['--s' as string]: '12px' }}>
              {[me, rival].map((id) => (
                <div key={id}>
                  <p className="side-name" style={{ color: companyColor(s, id), fontSize: 20, margin: '0 0 6px' }}>{companyName(s, id)}{id === me ? ' (you)' : ''}</p>
                  <ul className="bullets small">{(b?.companyNotes[id] ?? []).map((n) => <li key={n}>{n}</li>)}</ul>
                </div>
              ))}
            </div>
          </section>
          <section className="panel" aria-labelledby="kc-h">
            <div className="panel-head"><Icon name="trend" /><h2 id="kc-h" className="title">Key challenges</h2></div>
            <ul className="bullets small">{(b?.challenges ?? []).map((n) => <li key={n}>{n}</li>)}</ul>
          </section>
          <section className="panel" aria-labelledby="op-h">
            <div className="panel-head"><Icon name="star" /><h2 id="op-h" className="title">Opportunities</h2></div>
            <ul className="bullets small">{(b?.opportunities ?? []).map((n) => <li key={n}>{n}</li>)}</ul>
          </section>
          <section className="panel" aria-labelledby="as-h">
            <div className="panel-head"><Icon name="book" /><h2 id="as-h" className="title">Sources and assumptions</h2></div>
            {s.fictional
              ? <p className="small" style={{ margin: '0 0 8px' }}><strong>No historical record.</strong> This battle is fully fictional and makes no real-world claims.</p>
              : <p className="small" style={{ margin: '0 0 8px' }}><strong>{s.sources.length} cited sources, {s.history?.contested.length ?? 0} documented disagreements.</strong> The record for each round appears after you decide it; the full source list unlocks in the history view. Research beta, awaiting editorial review. Company names are used for reference only; no affiliation or endorsement is implied.</p>}
            <details><summary>Simulation assumptions</summary><ul className="bullets tiny">{s.assumptionNotes.map((n) => <li key={n}>{n}</li>)}</ul></details>
          </section>
        </div>
        {g.state.loan && (
          <p className="notice notice-warn" role="note"><strong>You are leveraged.</strong> {g.carry && !g.carry.loan ? 'On this difficulty, your lenders roll over a bridge loan at the start of every later campaign scenario. ' : ''}{companyName(s, me)} starts with {money(g.state.loan.principalCents)} of borrowed money already in its cash. The full amount is due at the end of round {g.state.loan.dueRound}, plus interest each round. If you cannot pay it, the company is insolvent.</p>
        )}
        <section className="panel" aria-labelledby="obj-h">
          <div className="panel-head"><Icon name="trophy" /><h2 id="obj-h" className="title">Your objectives</h2><span className="aside">Score up to 1,000</span></div>
          <div className="row" style={{ gap: 10 }}>{s.objectives.map((o) => <span key={o.metric} className="badge">{o.label}: {o.weight}%</span>)}</div>
          <p className="small muted" style={{ margin: '12px 0 0' }}>No single move wins. Price, brand, reach and discipline can all score well.</p>
        </section>
        <section className="panel" aria-labelledby="base-h">
          <div className="table-scroll" tabIndex={0} role="region" aria-labelledby="base-h">
            <table className="ledger">
              <caption id="base-h">Starting position</caption>
              <thead><tr><th scope="col">Company</th><th scope="col">Cash</th><th scope="col">Price</th><th scope="col">Unit cost</th><th scope="col">Overhead / round</th><th scope="col">Capacity</th></tr></thead>
              <tbody>
                {s.companies.map((c) => {
                  // The opening position actually played: difficulty and carried campaign state included.
                  const open = opening.companies.find((x) => x.id === c.id)!;
                  const cash = open.cashCents;
                  return (
                    <tr key={c.id}>
                      <th scope="row"><span className="row" style={{ gap: 8 }}><span className="chip-dot" style={{ background: c.color, color: c.color }} />{c.name}{c.id === me ? ' (you)' : ''}</span></th>
                      <td>{money(cash)}</td><td>{price(open.priceCents)}</td><td>{price(open.unitCostCents)}</td><td>{money(open.fixedCostCents)}</td><td>{units(open.capacity)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="small muted" style={{ margin: '8px 0 0' }}>Simulated values for a fictional market.</p>
        </section>
        <Defs s={s} />
        <div className="row center"><Link className="btn btn-primary btn-xl" to={next}><Icon name="gamepad" />{g.state.status !== 'active' ? 'See final report' : g.state.round === 0 ? 'Continue to war room' : 'Back to the war room'}<Icon name="arrow" /></Link></div>
      </div>
    </>
    </>
  );
}

/* ---------------- war room ---------------- */
const ROLE_SHORT: Record<string, string> = { cfo: 'CFO', cmo: 'CMO', coo: 'COO', legal: 'Legal', innovation: 'Innovation' };
export function WarRoom() {
  const g = useLoadedGame();
  if (g.state.status !== 'active') return <Navigate to={`${base(g)}/final`} replace />;
  const round = g.scenario.rounds[g.state.round]!;
  const msgs = advisorBriefing(g.scenario, g.state);
  const titleOf = (id: string | null) => round.options.find((o) => o.id === id)?.title;
  const last = g.results[g.results.length - 1];
  return (
    <>
      <Music theme="warroom" level={g.state.round} />
      <RoundIntro id={g.saved.id} round={g.state.round + 1} total={g.state.totalRounds} title={round.title} />
      <section className="hero-band">
        <ArenaBackdrop variant="short" />
        <div className="wrap hero-band-inner" style={{ paddingBottom: 20 }}>
          <div style={{ textAlign: 'center' }}><span className="round-pill">Round {g.state.round + 1} of {g.state.totalRounds}{round.date ? `, ${round.date}` : ''}</span></div>
          <HeroTitle line1="Executive war room:" line2={round.title} sub={round.sideBriefs?.[g.state.side] ?? round.brief} />
        </div>
      </section>
      <div className="wrap page stack" style={{ ['--s' as string]: '20px', paddingTop: 8 }}>
        {last && (
          <p className="notice small">Last round: you chose <strong>{last.optionTitle}</strong>{last.rivalAction ? <>; {companyName(g.scenario, g.state.rivalId)} <strong>{last.rivalAction.label.replace(/^./, (c) => c.toLowerCase())}</strong></> : ''}{last.event ? <>; market news: {last.event.headline}</> : ''}.</p>
        )}
        <RivalTransmission g={g} />
        <div className="section-banner"><span>Your executive team</span><span className="magenta">They will not all agree</span></div>
        <ul className="advisors">
          {msgs.map((m) => (
            <li key={m.advisor.role} className="panel advisor">
              <div className="portrait-wrap">
                <AdvisorPortrait role={m.advisor.role} name={m.advisor.name} />
                <div><div className="role-short">{ROLE_SHORT[m.advisor.role]}</div><div className="who">{m.advisor.name}</div><div className="tiny muted">{m.advisor.title}</div></div>
              </div>
              <p className="head">{m.headline}</p>
              <p className="msg">{m.message}</p>
              {m.favorsOptionId && <p className="favors">Leans toward: <strong>{titleOf(m.favorsOptionId)}</strong></p>}
            </li>
          ))}
        </ul>
        <div className="row center"><Link className="btn btn-primary btn-xl" to={`${base(g)}/decision`}><Icon name="gamepad" />Make the call<Icon name="arrow" /></Link></div>
      </div>
    </>
  );
}

/* ---------------- decision ---------------- */
function CompanyCard({ s, id, round }: { s: Scenario; id: string; round: number }) {
  const g = useLoadedGame();
  const c = g.state.companies.find((x) => x.id === id)!;
  const last = g.results[g.results.length - 1]?.ledgers.find((l) => l.companyId === id);
  return (
    <section className="co-card" style={{ ['--co' as string]: companyColor(s, id) }} aria-label={`${companyName(s, id)}${id === g.state.side ? ' (you)' : ''}`}>
      <div className="co-name"><span className="chip-dot" style={{ background: companyColor(s, id), color: companyColor(s, id) }} />{companyName(s, id)}{id === g.state.side ? <span className="badge" style={{ fontStyle: 'normal' }}>You</span> : null}</div>
      <div>
        <div className="share-k">Market share</div>
        <div className="share-big">{round === 0 ? 'N/A' : share(c.shareBp)}</div>
        {round === 0 && <div className="tiny" style={{ color: 'var(--platinum)' }}>No sales yet</div>}
      </div>
      <dl>
        <dt>Cash</dt><dd>{money(c.cashCents, { compact: true })}</dd>
        {c.debtCents > 0 && <><dt>Debt</dt><dd>{money(c.debtCents, { compact: true })}</dd></>}
        <dt>Last round profit</dt><dd>{last ? money(last.operatingProfitCents, { compact: true }) : 'N/A'}</dd>
        <dt>Price</dt><dd>{price(c.priceCents)}</dd>
        <dt>Awareness</dt><dd>{index(c.awareness)}/100</dd>
        <dt>Trust</dt><dd>{index(c.trust)}/100</dd>
      </dl>
    </section>
  );
}

export function Decision() {
  const g = useLoadedGame();
  const nav = useNavigate();
  const [selected, setSelected] = useState<string | null>(null);
  const [locking, setLocking] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const submission = useRef(newId());
  const selectedRef = useRef<string | null>(null);
  selectedRef.current = selected;
  const views = useMemo(() => (g.state.status === 'active' ? availableOptions(g.scenario, g.state) : []), [g]);
  const profile = g.scenario.difficultyProfiles[g.state.difficulty]!;
  const previews = useMemo(() => {
    if (profile.estimates === 'hidden') return new Map<string, ReturnType<typeof previewOption>>();
    return new Map(views.map((v) => [v.option.id, previewOption(g.scenario, g.state, v.option.id)] as const));
  }, [views, g, profile.estimates]);
  if (g.state.status !== 'active') return <Navigate to={`${base(g)}/final`} replace />;
  const round = g.scenario.rounds[g.state.round]!;
  const me = g.state.companies.find((c) => c.id === g.state.side)!;
  const user = getProfile();
  // Blitz with nothing selected when time runs out: the cheapest move you can afford (said on screen up front).
  const blitzFallback = [...views].filter((v) => v.affordable).sort((a, b) => a.option.costCents - b.option.costCents || a.option.id.localeCompare(b.option.id))[0]?.option.id ?? null;
  const profits = [...previews.values()].filter(Boolean).map((p) => p!.operatingProfitCents).sort((a, b) => a - b);
  const median = profits.length ? profits[Math.floor(profits.length / 2)]! : 0;
  const shares = [...previews.values()].filter(Boolean).map((p) => p!.shareBp ?? 0).sort((a, b) => a - b);
  const medianShare = shares.length ? shares[Math.floor(shares.length / 2)]! : 0;

  const lock = (chosen: string | null = selected) => {
    if (!chosen) return;
    setError(null);
    const out = lockDecision(g, chosen, submission.current);
    if (!out.ok) {
      setError(out.reason === 'stale'
        ? 'This battle moved on in another tab or window. The latest saved round has been loaded here; review it and decide again.'
        : out.reason === 'storage' ? 'Your browser could not save this decision, so it was not committed. Free up storage and try again.' : 'This battle could not be found.');
      submission.current = newId();
      return;
    }
    setSelected(chosen);
    setLocking(true);
    const go = () => nav(`${base(g)}/results`);
    if (prefersReducedMotion()) go(); else setTimeout(go, 950);
  };

  return (
    <>
      {/* Locking saves the decision, so the state already shows the next round: keep this screen's round until we leave. */}
      {!locking && <Music theme="warroom" level={g.saved.blitz ? 2 : g.state.round} />}
      {!locking && <RoundIntro id={g.saved.id} round={g.state.round + 1} total={g.state.totalRounds} title={round.title} />}
      <section className="hero-band">
        <ArenaBackdrop variant="short" />
        <div className="wrap hero-band-inner stack" style={{ ['--s' as string]: '18px', paddingBottom: 20 }}>
          <div style={{ textAlign: 'center' }}><span className="round-pill">Round {g.state.round + 1} of {g.state.totalRounds}{round.date ? `, ${round.date}` : ''}</span></div>
          <HeroTitle line1={`${g.scenario.title}:`} line2={round.title} sub={`You're the CEO of ${companyName(g.scenario, me.id)}. Cash on hand: ${money(me.cashCents)}${g.state.loan && me.debtCents > 0 ? `, including ${money(me.debtCents)} you owe at the end of round ${g.state.loan.dueRound}` : ''}.`} />
          <div className="vs-row">
            <CompanyCard s={g.scenario} id={g.state.side} round={g.state.round} />
            <span className="vs-word" aria-hidden="true">VS</span>
            <CompanyCard s={g.scenario} id={g.state.rivalId} round={g.state.round} />
          </div>
        </div>
      </section>
      <div className="wrap page" style={{ paddingTop: 8 }}>
        <h2 className="section-banner"><span>Your strategic decision:</span><span className="magenta">choose one for round {g.state.round + 1}</span></h2>
        <p className="small muted" style={{ textAlign: 'center', margin: '10px auto 18px' }}>
          Options are shuffled, so position means nothing.{' '}
          {profile.estimates === 'numeric' && 'Projected impact assumes your rival holds still and no market event hits. Real results will differ.'}
          {profile.estimates === 'directional' && 'Arrows compare each option with the middle of the pack, assuming no rival move or market event.'}
          {profile.estimates === 'hidden' && 'Executive difficulty: no projections. Read the ledger and your advisors.'}
        </p>
        {g.saved.blitz && <BlitzClock key={g.state.round} seconds={g.saved.blitz.seconds} running={!locking} onExpire={() => lock(selectedRef.current ?? blitzFallback)} />}
        <div className="decision-grid" role="group" aria-label="Strategy options" data-sfx="none">
          {views.map((v) => <StrategyCard key={v.option.id} o={v.option} round={g.state.round + 1} affordable={v.affordable} reason={v.reason} selected={selected === v.option.id} onSelect={() => { if (selected !== v.option.id) sfx('select'); setSelected(v.option.id); }}
            estimate={previews.get(v.option.id) ?? null} mode={profile.estimates} median={median} medianShare={medianShare} />)}
        </div>
        {error && <p className="notice notice-warn" role="alert" style={{ marginTop: 20 }}>{error}</p>}
        <div className="statusbar">
          <div className="who"><Avatar id={user?.avatarId ?? 'a1'} label="" /><div className="who-name"><div style={{ fontWeight: 800 }}>{user?.alias || 'Guest executive'}</div><div className="tiny muted">{user?.title || 'CEO'}, {companyName(g.scenario, me.id)}</div></div></div>
          <div className="stat"><span className="k">Cash</span><span className="v">{money(me.cashCents, { compact: true })}</span></div>
          <div className="stat"><span className="k">Share</span><span className="v">{share(me.shareBp)}</span></div>
          <div className="stat"><span className="k">Trust</span><span className="v">{index(me.trust)}/100</span></div>
          {g.state.loan && me.debtCents > 0 && <div className="stat"><span className="k">Loan due R{g.state.loan.dueRound}</span><span className="v loss">{money(me.debtCents, { compact: true })}</span></div>}
          <span className="small" aria-live="polite" style={{ flex: '1 1 160px' }}>{selected ? <>Selected: <strong>{round.options.find((o) => o.id === selected)?.title}</strong></> : 'Select a strategy to continue.'}</span>
          <button className="btn btn-primary" onClick={() => lock()} disabled={!selected || locking} data-sfx="none">Lock decision<Icon name="arrow" /></button>
        </div>
      </div>
      {locking && <LockOverlay option={round.options.find((o) => o.id === selected)?.title ?? ''} />}
    </>
  );
}

function StrategyCard({ o, round, affordable, reason, selected, onSelect, estimate, mode, median, medianShare }: {
  o: Option; round: number; affordable: boolean; reason: string | null; selected: boolean; onSelect: () => void;
  estimate: ReturnType<typeof previewOption>; mode: 'numeric' | 'directional' | 'hidden'; median: number; medianShare: number;
}) {
  const dir = (v: number, m: number) => (v > m ? <b className="gain">▲ Higher</b> : v < m ? <b className="loss">▼ Lower</b> : <b className="flat">■ Middle</b>);
  return (
    <button type="button" className="strategy" aria-pressed={selected} disabled={!affordable} onClick={onSelect}>
      <span className="s-top"><Icon name={tagIcon(o.tags)} /><span className="cost">{o.costCents === 0 ? 'No cost' : `${money(o.costCents)} ${o.costKind === 'capex' ? 'capital' : 'spend'}`}</span><span className="radio" aria-hidden="true" /></span>
      <span className="title">{o.title}</span>
      <span className="desc">{o.text}</span>
      <span className="tradeoff"><strong>Tradeoff:</strong> {o.tradeoff}</span>
      {(o.timeToImpact && o.timeToImpact !== 'immediate') || o.reversible === false ? <span className="tradeoff"><strong>Timing:</strong> {o.timeToImpact === 'next_round' ? 'Pays off next round' : o.timeToImpact === 'two_rounds' ? 'Pays off in two rounds' : 'Immediate'}{o.reversible === false ? '. Hard to reverse.' : '.'}</span> : null}
      {o.risk && <span className="tradeoff"><strong>Risk:</strong> {o.risk.label} (about {Math.round(o.risk.chanceBp / 100)}% base chance)</span>}
      {mode !== 'hidden' && estimate && (
        <span className="impact">
          <span className="impact-k">Projected impact (R{round})</span>
          <span className="impact-row">
            {mode === 'numeric' ? (
              <>
                <span>Profit<b>{money(estimate.operatingProfitCents, { compact: true, sign: true })}</b></span>
                <span>Share<b>{share(estimate.shareBp)}</b></span>
                <span>Cash after<b>{money(estimate.cashEndCents, { compact: true })}</b></span>
              </>
            ) : (
              <>
                <span>Profit{dir(estimate.operatingProfitCents, median)}</span>
                <span>Share{dir(estimate.shareBp ?? 0, medianShare)}</span>
                <span>Cost<b>{o.costCents === 0 ? 'None' : money(o.costCents, { compact: true })}</b></span>
              </>
            )}
          </span>
        </span>
      )}
      {!affordable && reason && <span className="small loss">{reason}</span>}
    </button>
  );
}

/* ---------------- results ---------------- */
export function Results() {
  const g = useLoadedGame();
  if (g.results.length === 0) return <Navigate to={`${base(g)}/war-room`} replace />;
  const r = g.results[g.results.length - 1]!;
  const s = g.scenario;
  const me = g.state.side;
  const L = r.ledgers.find((l) => l.companyId === me)!;
  const b = r.before.find((c) => c.id === me)!;
  const a = r.after.find((c) => c.id === me)!;
  const rivalName = companyName(s, g.state.rivalId);
  const done = g.state.status !== 'active';
  const shareMove = b.shareBp === null ? 0 : (a.shareBp ?? 0) - b.shareBp;
  const good = L.operatingProfitCents >= 0 && shareMove >= 0;
  const cues: [Cue, number][] = [['reveal', 0], [g.state.status === 'insolvent' ? 'defeat' : good ? 'gain' : 'loss', 1000]];
  if (a.cashCents > b.cashCents && g.state.status !== 'insolvent') cues.push(['cash', 1500]);
  if (r.event) cues.push(['news', 2000]);
  if (r.riskTriggered) cues.push(['alarm', 2700]);
  return (
    <>
      <Music theme="pulse" />
      <Beat id={`results:${g.saved.id}:${r.round}`} cues={cues} />
      <Shake id={`results:${g.saved.id}:${r.round}`} when={g.state.status === 'insolvent'} />
      <section className="hero-band">
        <ArenaBackdrop variant="short" />
        <div className="wrap hero-band-inner" style={{ paddingBottom: 20 }}>
          <div style={{ textAlign: 'center' }}><span className="round-pill">Round {r.round} of {g.state.totalRounds} results</span></div>
          <HeroTitle line1={g.state.status === 'insolvent' ? 'Out of' : 'The market'} line2={g.state.status === 'insolvent' ? 'cash' : 'moved'} sub={`You chose ${r.optionTitle}. ${r.rivalAction ? `${rivalName} ${r.rivalAction.label.replace(/^./, (c) => c.toLowerCase())}.` : `${rivalName} made no move.`}${(r.extraRivalActions ?? []).map((x) => ` ${companyName(g.scenario, x.companyId)} ${x.label.replace(/^./, (c) => c.toLowerCase())}.`).join('')} ${r.event ? `Market news: ${r.event.headline}.` : 'No major market event this round.'}`} />
        </div>
      </section>
      <div className="wrap page stack" style={{ ['--s' as string]: '20px', paddingTop: 8 }}>
        <Announcer g={g} r={r} />
        {r.event && <BreakingNews headline={r.event.headline} />}
        {r.riskTriggered && <p className="notice notice-warn">Risk hit: {r.riskTriggered.label}.</p>}
        {r.dueEffects.filter((d) => d.actorId === me).map((d) => <p key={d.label} className="notice">Landed this round: {d.label}.</p>)}
        {s.history?.rounds[s.rounds[r.round - 1]!.id] && (
          <section className="panel-quiet" aria-labelledby="rec">
            <h2 id="rec" className="title" style={{ fontSize: 18, margin: '0 0 6px' }}>What actually happened{s.rounds[r.round - 1]!.date ? `, ${s.rounds[r.round - 1]!.date}` : ''}</h2>
            <p style={{ margin: 0 }}>{s.history.rounds[s.rounds[r.round - 1]!.id]!.actual}</p>
            <p className="tiny muted" style={{ margin: '6px 0 0' }}>Sourced record. Your result above is simulated. <Link to={`${base(g)}/history`}>See sources and the full comparison</Link>.</p>
            {clipsFor(s.campaignId, s.scenarioId, s.rounds[r.round - 1]!.id).map((c) => <ClipCard key={c.id} clip={c} />)}
          </section>
        )}
        <section className="panel" aria-labelledby="pulse">
          <div className="panel-head"><Icon name="pulse" /><h2 id="pulse" className="title">Market pulse</h2><span className="aside">{companyName(s, me)}, round {r.round}</span></div>
          <div className="metrics">
            <Metric k="Operating profit" from={0} to={L.operatingProfitCents} fmt={(n) => money(n)} d={null} />
            <Metric k="Cash" from={b.cashCents} to={a.cashCents} fmt={(n) => money(n)} d={a.cashCents - b.cashCents} dfmt={(n) => money(n)} />
            <Metric k="Market share" from={b.shareBp ?? 0} to={a.shareBp ?? 0} fmt={(n) => share(n)} d={b.shareBp === null ? null : (a.shareBp ?? 0) - b.shareBp} dfmt={(n) => `${(n / 100).toFixed(1)} pts`} />
            <Metric k="Units sold" from={b.unitsSold} to={a.unitsSold} fmt={units} d={r.round === 1 ? null : a.unitsSold - b.unitsSold} dfmt={units} />
          </div>
        </section>
        <div className="grid-2">
          <section className="panel"><ShareBar s={s} r={r} /></section>
          <section className="panel"><ShareChart s={s} results={g.results} /></section>
        </div>
        <section className="panel"><LedgerTable s={s} ledgers={r.ledgers} me={me} /></section>
        <section className="panel stack" aria-labelledby="why">
          <div className="panel-head" style={{ marginBottom: 0 }}><Icon name="book" /><h2 id="why" className="title">Why it moved</h2></div>
          <ul className="bullets">{r.explanations.map((e) => <li key={e}>{e}</li>)}</ul>
          <BrandShifts before={b} after={a} />
        </section>
        <div className="row center">
          <Link className="btn btn-primary btn-xl" to={done ? `${base(g)}/final` : `${base(g)}/war-room`}>{done ? 'See final report' : `On to round ${g.state.round + 1}`}<Icon name="arrow" /></Link>
          <Link className="btn btn-secondary" to={`${base(g)}/news`}>Read the headlines</Link>
        </div>
      </div>
    </>
  );
}

/** Share of units sold per round, drawn from the same engine results as the ledger. */
function ShareChart({ s, results }: { s: Scenario; results: TurnResult[] }) {
  const ids = s.companies.map((c) => c.id);
  const W = 520, H = 220, L = 44, R = 12, T = 14, B = 34;
  const n = results.length;
  const xs = (i: number) => (n <= 1 ? L + (W - L - R) / 2 : L + (i * (W - L - R)) / (n - 1));
  const vals = results.flatMap((r) => r.after.map((c) => c.shareBp ?? 0));
  const max = Math.min(10000, Math.ceil((Math.max(...vals, 1000) + 500) / 1000) * 1000);
  const min = Math.max(0, Math.floor((Math.min(...vals) - 500) / 1000) * 1000);
  const ys = (bp: number) => T + (H - T - B) * (1 - (bp - min) / Math.max(1, max - min));
  const ticks = [min, (min + max) / 2, max];
  return (
    <figure className="chart" style={{ margin: 0 }} aria-labelledby="sc-cap">
      <figcaption id="sc-cap" className="title" style={{ fontSize: 20, marginBottom: 8 }}>Share by round</figcaption>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={results.map((r) => `Round ${r.round}: ${r.after.map((c) => `${companyName(s, c.id)} ${share(c.shareBp)}`).join(', ')}`).join('. ')}>
        {ticks.map((t) => <g key={t}><line className="axis" x1={L} x2={W - R} y1={ys(t)} y2={ys(t)} /><text x={L - 6} y={ys(t) + 4} textAnchor="end">{Math.round(t / 100)}%</text></g>)}
        {results.map((r, i) => <text key={r.round} x={xs(i)} y={H - 10} textAnchor="middle">R{r.round}</text>)}
        {ids.map((id) => {
          const pts = results.map((r, i) => `${xs(i)},${ys(r.after.find((c) => c.id === id)!.shareBp ?? 0)}`);
          const col = companyColor(s, id);
          return (
            <g key={id}>
              {n > 1 && <polyline points={pts.join(' ')} fill="none" stroke={col} strokeWidth={id === s.companies[0]!.id || id === s.companies[1]!.id ? 3 : 2} strokeDasharray={s.companies.find((c) => c.id === id)!.playable ? undefined : '6 5'} />}
              {pts.map((p) => { const [x, y] = p.split(','); return <circle key={p} cx={x} cy={y} r="4.5" fill={col} stroke="#090510" strokeWidth="1.5" />; })}
            </g>
          );
        })}
      </svg>
      <div className="legend">{s.companies.map((c) => <span key={c.id}><span className="chip-dot" style={{ background: c.color, color: c.color }} />{c.name}</span>)}</div>
    </figure>
  );
}

function Metric({ k, from, to, fmt, d, dfmt }: { k: string; from: number; to: number; fmt: (n: number) => string; d: number | null; dfmt?: (n: number) => string }) {
  const dd = d === null || !dfmt ? null : delta(d, dfmt);
  return (
    <div className="metric">
      <span className="k">{k}</span>
      <span className="v"><Counter from={from} to={to} format={fmt} /></span>
      {dd && <span className={`d ${dd.dir === 'up' ? 'gain' : dd.dir === 'down' ? 'loss' : 'flat'}`}>{dd.glyph} {dd.text}</span>}
    </div>
  );
}

function BrandShifts({ before, after }: { before: TurnResult['before'][number]; after: TurnResult['after'][number] }) {
  const fields = [['awareness', 'Awareness'], ['loyalty', 'Loyalty'], ['trust', 'Trust'], ['innovation', 'Innovation'], ['distribution', 'Reach']] as const;
  return (
    <ul className="meta-list" aria-label="Brand indicators after this round">
      {fields.map(([f, label]) => {
        const d = delta(after[f] - before[f], (n) => index(n));
        return <li key={f}>{label} <strong>{index(after[f])}</strong> <span className={d.dir === 'up' ? 'gain' : d.dir === 'down' ? 'loss' : 'flat'}>{d.glyph} {d.text}</span></li>;
      })}
    </ul>
  );
}

function ShareBar({ s, r }: { s: Scenario; r: TurnResult }) {
  return (
    <div>
      <h2 className="title" style={{ fontSize: 20 }}>Share of units sold</h2>
      <div className="sharebar" style={{ marginTop: 12 }} aria-hidden="true">
        {r.after.map((c) => <span key={c.id} style={{ width: `${(c.shareBp ?? 0) / 100}%`, background: companyColor(s, c.id) }} />)}
      </div>
      <div className="legend">{r.after.map((c) => <span key={c.id}><span className="chip-dot" style={{ background: companyColor(s, c.id) }} />{companyName(s, c.id)} {share(c.shareBp)}</span>)}</div>
      {r.unmetDemandUnits > 0 && <p className="small muted">{units(r.unmetDemandUnits)} units of demand went unserved.</p>}
      <p className="tiny muted" style={{ margin: '10px 0 0' }}>Share means your units sold divided by all units sold this round.</p>
    </div>
  );
}

function LedgerTable({ s, ledgers, me }: { s: Scenario; ledgers: Ledger[]; me: string }) {
  const cols = ledgers;
  const rows: [string, (l: Ledger) => string, boolean?][] = [
    ['Units sold', (l) => units(l.unitsSold)],
    ['Price per can', (l) => price(l.priceCents)],
    ['Revenue', (l) => money(l.revenueCents)],
    ['Cost of goods sold', (l) => money(-l.cogsCents)],
    ['Gross profit', (l) => money(l.grossProfitCents), true],
    ['Overhead', (l) => money(-l.fixedCostCents)],
    ['One-time operating spend', (l) => money(-l.actionOpexCents)],
    ['Interest', (l) => money(-l.interestCents)],
    ['Other one-time items', (l) => money(l.otherItemsCents)],
    ['Operating profit', (l) => money(l.operatingProfitCents), true],
    ['Capital spending (cash only)', (l) => money(-l.capexCents)],
    ['Loan repayment (cash only)', (l) => money(-l.debtRepaymentCents)],
    ['Cash at start', (l) => money(l.cashStartCents)],
    ['Cash at end', (l) => money(l.cashEndCents), true],
  ];
  return (
    <div className="table-scroll" tabIndex={0} role="region" aria-labelledby="ledger-cap">
      <table className="ledger">
        <caption id="ledger-cap">Round ledger</caption>
        <thead><tr><th scope="col">Line</th>{cols.map((l) => <th key={l.companyId} scope="col">{companyName(s, l.companyId)}{l.companyId === me ? ' (you)' : ''}</th>)}</tr></thead>
        <tbody>
          {rows.map(([label, f, total]) => (
            <tr key={label} className={total ? 'total' : ''}><th scope="row">{label}</th>{cols.map((l) => <td key={l.companyId}>{f(l)}</td>)}</tr>
          ))}
        </tbody>
      </table>
      <p className="small muted">Simplified simulation ledger. Cash settles within the round; no taxes or depreciation. Not GAAP financial statements.</p>
    </div>
  );
}

/* ---------------- news ---------------- */
export function News() {
  const g = useLoadedGame();
  if (g.results.length === 0) return <Navigate to={`${base(g)}/war-room`} replace />;
  const s = g.scenario;
  const rivalName = companyName(s, g.state.rivalId);
  const myName = companyName(s, g.state.side);
  const stories = g.results.slice().reverse().flatMap((r) => {
    const out: { h: string; b: string; round: number }[] = [];
    const a = r.after.find((c) => c.id === g.state.side)!;
    const bf = r.before.find((c) => c.id === g.state.side)!;
    if (r.event) out.push({ h: r.event.headline, b: r.event.body, round: r.round });
    if (r.rivalAction) out.push({ h: r.rivalAction.headline.replace('Rival', rivalName), b: `${rivalName} ${r.rivalAction.label.replace(/^./, (c) => c.toLowerCase())} in round ${r.round}.`, round: r.round });
    for (const x of r.extraRivalActions ?? []) { const nm = companyName(g.scenario, x.companyId); out.push({ h: x.headline, b: `${nm} ${x.label.replace(/^./, (c) => c.toLowerCase())} in round ${r.round}.`, round: r.round }); }
    const d = bf.shareBp === null ? null : (a.shareBp ?? 0) - bf.shareBp;
    out.push({
      h: d === null ? `${myName} opens the season with ${share(a.shareBp)} of the cooler` : d >= 0 ? `${myName} gains ground, now ${share(a.shareBp)} of sales` : `${myName} slips to ${share(a.shareBp)} as rivals press`,
      b: `After choosing to ${r.optionTitle.charAt(0).toLowerCase() + r.optionTitle.slice(1)}, ${myName} sold ${units(a.unitsSold)} units this round.`, round: r.round,
    });
    if (r.riskTriggered) out.push({ h: `${myName} faces fallout: ${r.riskTriggered.label.replace(/^./, (c) => c.toLowerCase())}`, b: 'A risk attached to the chosen strategy materialized this round.', round: r.round });
    return out;
  });
  return (
    <div className="wrap page stack" style={{ ['--s' as string]: '24px' }}>
      <Music theme="pulse" />
      <h1 className="display h1">Headlines</h1>
      <div className="press" role="region" aria-label="Simulated news">
        <span className="sim-stamp">SIMULATED</span>
        <div className="masthead">The Cooler Report</div>
        <div className="dateline"><span>Fictional market edition</span><span>Every story is generated from your game. None is real news.</span></div>
        {stories.map((x, i) => (
          <article key={i}><p className="small" style={{ margin: 0, fontWeight: 700 }}>Round {x.round}</p><h3>{x.h}</h3><p>{x.b}</p></article>
        ))}
      </div>
      <div className="row"><Link className="btn btn-primary" to={g.state.status === 'active' ? `${base(g)}/war-room` : `${base(g)}/final`}>{g.state.status === 'active' ? 'Back to the war room' : 'See final report'}</Link></div>
    </div>
  );
}

/* ---------------- final ---------------- */
export function Final() {
  const g = useLoadedGame();
  const nav = useNavigate();
  const [shared, setShared] = useState<string | null>(null);
  if (g.state.status === 'active') return <Navigate to={`${base(g)}/war-room`} replace />;
  const s = g.scenario;
  const report = scoreSession(s, g.state);
  const me = g.state.companies.find((c) => c.id === g.state.side)!;
  const rival = g.state.companies.find((c) => c.id === g.state.rivalId)!;
  const daily = g.saved.dailyDate;
  // Daily replays keep the day's seed (and count as practice); quick replays draw a fresh market seed.
  const again = (side: string) => {
    const n = daily
      ? startSession(s, { side, difficulty: g.state.difficulty, format: 'daily', seed: g.state.seed }, { dailyDate: daily })
      : startSession(s, { side, difficulty: g.state.difficulty, format: g.state.format });
    if (n) nav(`/session/${n.id}/brief`);
  };
  const replaySame = () => again(g.state.side);
  const switchSides = () => again(g.state.rivalId);
  const share_ = async () => {
    const text = `I scored ${report.score}/1000 running ${companyName(s, me.id)} in ${s.title} on Battling Brands (${s.difficultyProfiles[g.state.difficulty]!.label}).`;
    try {
      if (navigator.share) { await navigator.share({ text }); setShared('Shared.'); }
      else { await navigator.clipboard.writeText(text); setShared('Copied to clipboard.'); }
    } catch { setShared('Sharing was cancelled or blocked. Nothing was sent.'); }
  };
  const strong = g.state.status === 'complete' && report.score >= 600;
  return (
    <>
    <Music theme="pulse" />
    <Beat id={`final:${g.saved.id}`} cues={[[g.state.status === 'insolvent' ? 'defeat' : strong ? 'victory' : 'gain', 350]]} />
    <Shake id={`final:${g.saved.id}`} when={g.state.status === 'insolvent'} />
    {strong && <Confetti />}
    <section className="hero-band">
      <ArenaBackdrop variant="short" />
      <div className="wrap hero-band-inner" style={{ paddingBottom: 20 }}>
        <div className="grid-2" style={{ alignItems: 'center' }}>
          <div>
            <p className="small" style={{ margin: '0 0 8px', color: 'var(--platinum)' }}>{s.title} · {companyName(s, me.id)} · {s.difficultyProfiles[g.state.difficulty]!.label}{daily ? ` · Daily ${daily}` : ''}</p>
            <h1 className="display title-2tone" style={{ textAlign: 'left' }}><span className="l1">{g.state.status === 'insolvent' ? 'The money' : 'Final'}</span><span className="l2">{g.state.status === 'insolvent' ? 'ran out' : 'report'}</span></h1>
          </div>
          <div aria-label={`Score ${report.score} out of 1000`} style={{ textAlign: 'center' }}>
            <div className="score-big"><Counter from={0} to={report.score} format={(n) => String(n)} /></div>
            <p style={{ margin: 0, color: 'var(--platinum)', fontWeight: 700 }}>out of 1,000</p>
          </div>
        </div>
      </div>
    </section>
    <div className="wrap page stack" style={{ ['--s' as string]: '20px', paddingTop: 8 }} data-state-hash={hashState(g.state)} data-score={report.score}>
      {g.state.status === 'insolvent' && <p className="notice notice-warn">Cash went negative in round {g.state.round}, so the company could not keep operating. Your score is capped at 250. Look at where cash went in the ledger below, then try again.</p>}
      <section className="panel stack" aria-labelledby="sc">
        <div className="panel-head" style={{ marginBottom: 0 }}><Icon name="trophy" /><h2 id="sc" className="title">Score breakdown</h2></div>
        <div className="table-scroll" tabIndex={0} role="region" aria-labelledby="sc">
          <table className="ledger stackable">
            <thead><tr><th scope="col">Objective</th><th scope="col">Result</th><th scope="col">Target</th><th scope="col">Attainment</th><th scope="col">Points</th></tr></thead>
            <tbody>
              {report.components.map((c) => (
                <tr key={c.metric}>
                  <th scope="row">{c.label} <span className="muted small">({c.weight}%)</span></th>
                  <td data-label="Result">{fmtMetric(c.metric, c.value)}</td><td data-label="Target">{fmtMetric(c.metric, c.target)}</td>
                  <td data-label="Attainment">{Math.round(c.attainmentBp / 100)}%</td><td data-label="Points">{c.points}</td>
                </tr>
              ))}
              <tr className="total"><th scope="row">Total</th><td className="empty" /><td className="empty" /><td className="empty" /><td data-label="Points">{report.score}{report.capped ? ' (capped)' : ''}</td></tr>
            </tbody>
          </table>
        </div>
        <p className="small muted" style={{ margin: 0 }}>{report.rule}</p>
      </section>
      <section className="grid-2">
        <div className="panel-quiet stack">
          <h2 className="title">You vs. {companyName(s, rival.id)}</h2>
          <ul className="meta-list" style={{ flexDirection: 'column' }}>
            <li>Operating profit: <strong>{money(me.cumulativeOperatingProfitCents)}</strong> vs {money(rival.cumulativeOperatingProfitCents)}</li>
            <li>Final share: <strong>{share(me.shareBp)}</strong> vs {share(rival.shareBp)}</li>
            <li>Cash: <strong>{money(me.cashCents)}</strong> vs {money(rival.cashCents)}</li>
            <li>Trust: <strong>{index(me.trust)}</strong> vs {index(rival.trust)}</li>
          </ul>
        </div>
        <div className="panel-quiet stack">
          <h2 className="title">Decision audit</h2>
          <ol style={{ margin: 0, paddingLeft: 20 }}>
            {g.results.map((r) => {
              const L = r.ledgers.find((l) => l.companyId === me.id)!;
              return <li key={r.round}><strong>{r.optionTitle}</strong>: {money(L.operatingProfitCents, { sign: true })} operating profit, {share(r.after.find((c) => c.id === me.id)!.shareBp)} share{r.rivalAction ? `; rival ${r.rivalAction.label.replace(/^./, (c) => c.toLowerCase())}` : ''}{r.event ? `; ${r.event.headline.replace(/^./, (c) => c.toLowerCase())}` : ''}{r.riskTriggered ? `; risk hit` : ''}.</li>;
            })}
          </ol>
        </div>
      </section>
      <TrophyUnlocks g={g} />
      <ChallengeResult g={g} score={report.score} />
      <OnlineScore g={g} />
      {g.run && <CampaignNext g={g} />}
      {!spoils(g) && <DeeperDive campaignId={s.campaignId} heading={g.run ? 'Campaign complete: go deeper' : 'Go deeper'} />}
      <div className="row">
        <button className={g.run ? 'btn btn-secondary' : 'btn btn-primary'} onClick={replaySame}>{g.run ? 'Replay this scenario standalone' : 'Play again'}</button>
        <button className="btn btn-secondary" onClick={switchSides}>Switch sides</button>
        <Link className="btn btn-secondary" to={`${base(g)}/history`}>Rewrite history</Link>
        <button className="btn btn-ghost" onClick={share_}>Share score</button>
        <ChallengeFriend g={g} />
        <ShareCard g={g} score={report.score} streak={daily ? dailyStreak(listSessions()) : undefined} />
        <Link className="btn btn-ghost" to="/hq">Continue to HQ</Link>
      </div>
      {shared && <p role="status" className="small muted">{shared}</p>}
      <p className="small muted">{daily ? 'Play again replays today\'s seed as practice; your first finished run stays official.' : 'Play again uses a new market seed, so rival moves and events can differ.'} Verification ID: {hashState(g.state)}</p>
    </div>
    </>
  );
}

function fmtMetric(metric: string, v: number) {
  if (metric.endsWith('Cents')) return money(v);
  if (metric === 'finalShareBp') return share(v);
  if (metric === 'cashRetainedBp') return `${Math.round(v / 100)}% of start`;
  return index(v);
}

/* ---------------- history ---------------- */
function SourceRefs({ s, ids }: { s: Scenario; ids: string[] }) {
  if (!ids.length) return null;
  return (
    <span className="tiny muted"> Sources:{' '}
      {ids.map((id, i) => {
        const src = s.sources.find((x) => x.id === id);
        if (!src) return null;
        return <span key={id}>{i ? ', ' : ''}{src.url ? <a href={src.url} target="_blank" rel="noreferrer">{src.publisher ?? src.title}</a> : (src.publisher ?? src.title)}</span>;
      })}
    </span>
  );
}

export function History() {
  const g = useLoadedGame();
  const s = g.scenario;
  const h = s.history;
  const done = g.results.length;
  const finished = g.state.status !== 'active';
  return (
    <div className="wrap page stack" style={{ ['--s' as string]: '28px' }}>
      <h1 className="display h1">{h ? 'Your call vs. the record' : 'Rewrite history'}</h1>
      {!h ? (
        <section className="notice">
          <p style={{ margin: 0 }}><strong>There is no real-world record for this battle.</strong> {s.title} is fictional, so there is nothing to compare against. Historic battles show the documented record here beside your outcome, with citations and dates.</p>
        </section>
      ) : (
        <section className="notice">
          <p style={{ margin: 0 }}><strong>{h.summary}</strong> The record for each round unlocks only after you decide it, so nothing here gives away a round you have not played. Your results are simulated; the record is sourced. Research beta, awaiting editorial review.</p>
        </section>
      )}
      <section aria-labelledby="tl">
        <h2 id="tl" className="title">{h ? 'Round by round' : 'Your timeline'}</h2>
        {!h && <p className="muted">The path you took, and the roads you left behind.</p>}
        <ol className="timeline">
          {g.results.map((r) => {
            const round = s.rounds[r.round - 1]!;
            const rec = h?.rounds[round.id];
            const others = round.options.filter((o) => o.id !== r.optionId && (!o.sides || o.sides.includes(g.state.side))).map((o) => o.title);
            return (
              <li key={r.round}>
                <p style={{ margin: 0 }}><strong>Round {r.round}, {round.title}{round.date ? ` (${round.date})` : ''}:</strong> you chose {r.optionTitle}.</p>
                {rec && <p style={{ margin: '6px 0 0' }}><strong className="magenta">What actually happened:</strong> {rec.actual}<SourceRefs s={s} ids={rec.sourceIds} /></p>}
                {rec && clipsFor(s.campaignId, s.scenarioId, round.id).map((c) => <ClipCard key={c.id} clip={c} />)}
                <p className="not-taken" style={{ margin: '4px 0 0' }}>Not taken: {others.join(', ')}.</p>
              </li>
            );
          })}
          {done < s.rounds.length && <li><p className="muted" style={{ margin: 0 }}>{s.rounds.length - done} round{s.rounds.length - done === 1 ? '' : 's'} still to play. The record unlocks as you go.</p></li>}
        </ol>
      </section>
      {h && finished && (
        <>
          <section className="panel stack" aria-labelledby="oc">
            <h2 id="oc" className="title">How it really ended</h2>
            <p style={{ margin: 0 }}>{h.outcome.text}<SourceRefs s={s} ids={h.outcome.sourceIds} /></p>
          </section>
          <section aria-labelledby="ht">
            <h2 id="ht" className="title">Documented timeline, {h.periodStart} to {h.periodEnd}</h2>
            <ol className="timeline">
              {h.timeline.map((t) => <li key={t.date + t.event}><p style={{ margin: 0 }}><strong>{t.date}:</strong> {t.event}<SourceRefs s={s} ids={t.sourceIds} /></p></li>)}
            </ol>
          </section>
          {h.contested.length > 0 && (
            <section className="panel-quiet stack" aria-labelledby="ct">
              <h2 id="ct" className="title">Still debated</h2>
              <ul className="bullets">{h.contested.map((c) => <li key={c}>{c}</li>)}</ul>
            </section>
          )}
          {h.discussion.length > 0 && (
            <section className="panel-quiet stack" aria-labelledby="dq">
              <h2 id="dq" className="title">Talk it over</h2>
              <ul className="bullets">{h.discussion.map((c) => <li key={c}>{c}</li>)}</ul>
            </section>
          )}
          {!spoils(g) && <DeeperDive campaignId={s.campaignId} />}
          <section aria-labelledby="src">
            <h2 id="src" className="title">Sources</h2>
            <ol className="small" style={{ paddingLeft: 20 }}>
              {s.sources.map((x) => <li key={x.id}>{x.url ? <a href={x.url} target="_blank" rel="noreferrer">{x.title}</a> : x.title}{x.publisher ? `, ${x.publisher}` : ''}{x.publishedDate ? ` (${x.publishedDate})` : ''}. Confidence: {x.confidence}. Accessed {x.accessDate}.</li>)}
            </ol>
            <p className="tiny muted">Company names and marks belong to their owners and are used here for reference and education only. No affiliation or endorsement is implied.</p>
          </section>
        </>
      )}
      <div className="row"><Link className="btn btn-primary" to={finished ? `${base(g)}/final` : `${base(g)}/war-room`}>Back</Link></div>
    </div>
  );
}

/* ---------------- campaign stage banner ---------------- */
function CampaignBanner({ g }: { g: LoadedGame }) {
  const link = g.saved.campaign!;
  const total = campaignSummaries(link.campaignId).length;
  const notes = g.carry && g.scenario.campaignEntry ? g.scenario.campaignEntry.adjust.filter((a) =>
    (a.target !== 'rival') && (!a.companyId || a.companyId === g.state.side) && (!a.when || a.when.every((c) => checkCondition(g.state, g.state.side, c, 1)))).map((a) => a.note) : [];
  return (
    <div className="notice" style={{ textAlign: 'left' }}>
      <p style={{ margin: 0 }}><strong>{getCampaign(link.campaignId)?.title} campaign, scenario {link.stageIndex + 1} of {total}.</strong> {g.carry ? 'Your company starts exactly where your last scenario ended: cash, debt, prices, costs, brand strength and past decisions all carry over.' : 'Your choices here carry into every scenario that follows.'}</p>
      {g.carry && g.scenario.campaignEntry && <p className="small" style={{ margin: '6px 0 0' }}>{g.scenario.campaignEntry.notes}</p>}
      {notes.length > 0 && <ul className="carry-list small">{notes.map((n) => <li key={n}>{n}</li>)}</ul>}
    </div>
  );
}

function CampaignNext({ g }: { g: LoadedGame }) {
  const nav = useNavigate();
  const [err, setErr] = useState<string | null>(null);
  const run = g.run!;
  const summary = `/campaigns/${run.campaignId}/run/${run.id}`;
  if (g.state.status === 'insolvent') {
    return <section className="panel stack"><h2 className="title">Campaign over</h2><p style={{ margin: 0 }}>A company that runs out of cash cannot continue into the next scenario. <Link to={summary}>See the campaign summary</Link>, or start a new run from the campaign page.</p></section>;
  }
  const go = () => {
    const out = continueCampaignRun(g);
    if (!out) { setErr('Could not save the next scenario. Your browser storage may be full or blocked.'); return; }
    nav(out.next ? `/session/${out.next.id}/brief` : summary);
  };
  const last = run.sessionIds.indexOf(g.saved.id) === campaignSummaries(run.campaignId).length - 1;
  return (
    <section className="panel stack" aria-labelledby="cn-h">
      <h2 id="cn-h" className="title">{last ? 'Campaign finished' : 'Your story continues'}</h2>
      <p style={{ margin: 0 }}>{last ? 'That was the last scenario. See how your whole campaign went.' : 'The next scenario starts from the business you built here, including every decision you made.'}</p>
      <AdSlot placement="between-scenarios" />
      <div className="row"><button className="btn btn-primary btn-xl" onClick={go}><Icon name="play" />{last ? 'See campaign summary' : 'Continue to the next scenario'}</button><Link className="btn btn-ghost" to={summary}>Campaign summary</Link></div>
      {err && <p role="alert" className="notice notice-warn">{err}</p>}
    </section>
  );
}
