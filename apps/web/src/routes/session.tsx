import { useMemo, useRef, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { advisorBriefing, availableOptions, hashState, previewOption, scoreSession, type Ledger, type TurnResult } from '@bb/engine';
import type { Option, Scenario } from '@bb/schema';
import { useLoadedGame } from '../components/SessionShell';
import { AdvisorPortrait } from '../components/Art';
import { Counter } from '../components/Counter';
import { companyColor, companyName, lockDecision, startSession, type LoadedGame } from '../lib/game';
import { delta, index, money, price, share, units } from '../lib/format';
import { getProfile, newId } from '../lib/storage';
import { prefersReducedMotion } from '../lib/motion';

const base = (g: LoadedGame) => `/session/${g.saved.id}`;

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
export function Brief() {
  const g = useLoadedGame();
  const s = g.scenario;
  const me = g.state.side;
  const rival = g.state.rivalId;
  const start = s.companies.map((c) => ({ c, init: c.initial }));
  const next = g.state.status !== 'active' ? `${base(g)}/final` : `${base(g)}/war-room`;
  return (
    <div className="wrap page stack" style={{ ['--s' as string]: '28px' }}>
      <div className="stack">
        <div className="row"><span className="tag tag-fiction">Fictional scenario</span><span className="tag">{s.difficultyProfiles[g.state.difficulty]!.label}</span></div>
        <h1 className="display h1">The dossier</h1>
        <p className="lede">You run <strong>{companyName(s, me)}</strong>. Your rival is <strong>{companyName(s, rival)}</strong>. {s.subtitle}</p>
      </div>
      <div className="grid-2">
        <section className="panel stack" aria-labelledby="obj-h">
          <h2 id="obj-h" className="title">Your objectives</h2>
          <ul style={{ margin: 0, paddingLeft: 20 }}>
            {s.objectives.map((o) => <li key={o.metric}><strong>{o.label}</strong> ({o.weight}% of score)</li>)}
          </ul>
          <p className="small muted" style={{ margin: 0 }}>Score up to 1,000. No single move wins: price, brand, reach and discipline can all score well.</p>
        </section>
        <section className="panel stack" aria-labelledby="mk-h">
          <h2 id="mk-h" className="title">The market</h2>
          <p style={{ margin: 0 }}>About {units(s.market.baseDemandUnits)} cans sell each round across three kinds of shoppers:</p>
          <ul style={{ margin: 0, paddingLeft: 20 }}>
            {s.segments.map((seg) => <li key={seg.id}>{seg.name}: {seg.weightBp / 100}% of demand, expect around {price(seg.referencePriceCents)}</li>)}
          </ul>
        </section>
      </div>
      <section aria-labelledby="base-h">
        <div className="table-scroll" tabIndex={0} role="region" aria-labelledby="base-h">
          <table className="ledger">
            <caption id="base-h">Starting position</caption>
            <thead><tr><th scope="col">Company</th><th scope="col">Cash</th><th scope="col">Price</th><th scope="col">Unit cost</th><th scope="col">Overhead / round</th><th scope="col">Capacity</th><th scope="col">Awareness</th><th scope="col">Reach</th><th scope="col">Innovation</th></tr></thead>
            <tbody>
              {start.map(({ c }) => {
                const live = g.results.length ? g.results[0]!.before.find((x) => x.id === c.id) : g.state.companies.find((x) => x.id === c.id);
                const cs = g.state.companies.find((x) => x.id === c.id)!;
                const cash = g.results.length ? live!.cashCents : cs.cashCents;
                return (
                  <tr key={c.id}>
                    <th scope="row"><span className="row" style={{ gap: 8 }}><span className="chip-dot" style={{ background: c.color }} />{c.name}{c.id === me ? ' (you)' : ''}</span></th>
                    <td>{money(cash)}</td><td>{price(c.initial.priceCents)}</td><td>{price(c.initial.unitCostCents)}</td><td>{money(c.initial.fixedCostCents)}</td>
                    <td>{units(c.initial.capacity)}</td><td>{index(c.initial.awareness)}</td><td>{index(c.initial.distribution)}</td><td>{index(c.initial.innovation)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="small muted">Indices run 0 to 100. Values are simulated for a fictional market.</p>
      </section>
      <section className="panel-quiet stack" aria-labelledby="as-h">
        <h2 id="as-h" className="title">Sources and assumptions</h2>
        <p className="small" style={{ margin: 0 }}>No sources: this battle is fully fictional and makes no historical claims.</p>
        <ul className="small muted" style={{ margin: 0, paddingLeft: 20 }}>{s.assumptionNotes.map((n) => <li key={n}>{n}</li>)}</ul>
      </section>
      <Defs s={s} />
      <div className="row"><Link className="btn btn-primary" to={next}>{g.state.status !== 'active' ? 'See final report' : g.state.round === 0 ? 'Enter the war room' : 'Back to the war room'}</Link></div>
    </div>
  );
}

/* ---------------- war room ---------------- */
export function WarRoom() {
  const g = useLoadedGame();
  if (g.state.status !== 'active') return <Navigate to={`${base(g)}/final`} replace />;
  const round = g.scenario.rounds[g.state.round]!;
  const msgs = advisorBriefing(g.scenario, g.state);
  const titleOf = (id: string | null) => round.options.find((o) => o.id === id)?.title;
  const last = g.results[g.results.length - 1];
  return (
    <div className="wrap page stack" style={{ ['--s' as string]: '28px' }}>
      <div className="stack">
        <p className="small muted" style={{ margin: 0 }}>Round {g.state.round + 1} of {g.state.totalRounds}</p>
        <h1 className="display h1">{round.title}</h1>
        <p className="lede">{round.brief}</p>
        {last && (
          <p className="notice small">Last round: you chose <strong>{last.optionTitle}</strong>{last.rivalAction ? <>; {companyName(g.scenario, g.state.rivalId)} <strong>{last.rivalAction.label.toLowerCase()}</strong></> : ''}{last.event ? <>; market news: {last.event.headline}</> : ''}.</p>
        )}
      </div>
      <h2 className="display h3">Your executive team</h2>
      <p className="muted" style={{ marginTop: 8 }}>Each advisor reads a different part of the business. They will not all agree. That is the point.</p>
      <ul className="grid-2" style={{ listStyle: 'none', padding: 0 }}>
        {msgs.map((m) => (
          <li key={m.advisor.role} className="advisor">
            <AdvisorPortrait role={m.advisor.role} />
            <div className="bubble">
              <div className="who">{m.advisor.name}</div>
              <div className="role">{m.advisor.title} · fictional advisor</div>
              <p className="head">{m.headline}</p>
              <p className="small" style={{ margin: 0, color: 'var(--platinum)' }}>{m.message}</p>
              {m.favorsOptionId && <p className="favors">Leans toward: <strong>{titleOf(m.favorsOptionId)}</strong></p>}
            </div>
          </li>
        ))}
      </ul>
      <div className="row"><Link className="btn btn-primary" to={`${base(g)}/decision`}>Make the call</Link></div>
    </div>
  );
}

/* ---------------- decision ---------------- */
export function Decision() {
  const g = useLoadedGame();
  const nav = useNavigate();
  const [selected, setSelected] = useState<string | null>(null);
  const [locking, setLocking] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const submission = useRef(newId());
  const views = useMemo(() => (g.state.status === 'active' ? availableOptions(g.scenario, g.state) : []), [g]);
  const profile = g.scenario.difficultyProfiles[g.state.difficulty]!;
  const previews = useMemo(() => {
    if (profile.estimates === 'hidden') return new Map<string, ReturnType<typeof previewOption>>();
    return new Map(views.map((v) => [v.option.id, previewOption(g.scenario, g.state, v.option.id)] as const));
  }, [views, g, profile.estimates]);
  if (g.state.status !== 'active') return <Navigate to={`${base(g)}/final`} replace />;
  const round = g.scenario.rounds[g.state.round]!;
  const me = g.state.companies.find((c) => c.id === g.state.side)!;
  const profits = [...previews.values()].filter(Boolean).map((p) => p!.operatingProfitCents).sort((a, b) => a - b);
  const median = profits.length ? profits[Math.floor(profits.length / 2)]! : 0;
  const shares = [...previews.values()].filter(Boolean).map((p) => p!.shareBp ?? 0).sort((a, b) => a - b);
  const medianShare = shares.length ? shares[Math.floor(shares.length / 2)]! : 0;

  const lock = () => {
    if (!selected) return;
    setError(null);
    const out = lockDecision(g, selected, submission.current);
    if (!out.ok) {
      setError(out.reason === 'stale'
        ? 'This battle moved on in another tab or window. The latest saved round has been loaded here; review it and decide again.'
        : out.reason === 'storage' ? 'Your browser could not save this decision, so it was not committed. Free up storage and try again.' : 'This battle could not be found.');
      submission.current = newId();
      return;
    }
    setLocking(true);
    const go = () => nav(`${base(g)}/results`);
    if (prefersReducedMotion()) go(); else setTimeout(go, 700);
  };

  return (
    <div className="wrap page">
      <div className="stack" style={{ ['--s' as string]: '12px' }}>
        <p className="small muted" style={{ margin: 0 }}>Round {g.state.round + 1} of {g.state.totalRounds} · {round.title}</p>
        <h1 className="display h1">Make the call</h1>
        <p className="lede">Budget available: <strong>{money(me.cashCents)}</strong>. Pick one move. Options appear in a shuffled order.</p>
        {profile.estimates === 'numeric' && <p className="small muted">Estimates assume your rival holds still and no market event hits. Real results will differ.</p>}
        {profile.estimates === 'directional' && <p className="small muted">Arrows compare each option with the middle of the pack, assuming no rival move or market event.</p>}
        {profile.estimates === 'hidden' && <p className="small muted">Executive difficulty: no estimates. Read the ledger and your advisors.</p>}
      </div>
      <div className="spacer" />
      <div className="decision-grid" role="group" aria-label="Strategy options">
        {views.map((v) => <StrategyCard key={v.option.id} o={v.option} affordable={v.affordable} reason={v.reason} selected={selected === v.option.id} onSelect={() => setSelected(v.option.id)}
          estimate={previews.get(v.option.id) ?? null} mode={profile.estimates} median={median} medianShare={medianShare} />)}
      </div>
      {error && <p className="notice notice-warn" role="alert" style={{ marginTop: 20 }}>{error}</p>}
      <div className="lockbar">
        <span aria-live="polite">{selected ? <>Selected: <strong>{round.options.find((o) => o.id === selected)?.title}</strong></> : 'Select a strategy to continue.'}</span>
        <button className="btn btn-primary" onClick={lock} disabled={!selected || locking}>Lock decision</button>
      </div>
      {locking && <div className="lock-overlay" role="status"><span className="display">Locked in</span></div>}
    </div>
  );
}

function StrategyCard({ o, affordable, reason, selected, onSelect, estimate, mode, median, medianShare }: {
  o: Option; affordable: boolean; reason: string | null; selected: boolean; onSelect: () => void;
  estimate: ReturnType<typeof previewOption>; mode: 'numeric' | 'directional' | 'hidden'; median: number; medianShare: number;
}) {
  const dir = (v: number, m: number) => (v > m ? <span className="gain">▲ above most</span> : v < m ? <span className="loss">▼ below most</span> : <span className="flat">■ middle</span>);
  return (
    <button type="button" className="strategy" aria-pressed={selected} disabled={!affordable} onClick={onSelect}>
      {selected && <span className="selected-mark">Selected</span>}
      <span className="cost">{o.costCents === 0 ? 'No cost' : `${money(o.costCents)} ${o.costKind === 'capex' ? 'capital' : 'spend'}`}</span>
      <span className="title">{o.title}</span>
      <span className="small" style={{ color: 'var(--platinum)' }}>{o.text}</span>
      <dl>
        <dt>Tradeoff</dt><dd>{o.tradeoff}</dd>
        {o.risk && <><dt>Risk</dt><dd>{o.risk.label} (about {Math.round(o.risk.chanceBp / 100)}% base chance)</dd></>}
        {mode === 'numeric' && estimate && <><dt>Est. profit</dt><dd>{money(estimate.operatingProfitCents, { sign: true })} this round</dd><dt>Est. share</dt><dd>{share(estimate.shareBp)}</dd></>}
        {mode === 'directional' && estimate && <><dt>Profit</dt><dd>{dir(estimate.operatingProfitCents, median)}</dd><dt>Share</dt><dd>{dir(estimate.shareBp ?? 0, medianShare)}</dd></>}
      </dl>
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
  return (
    <div className="wrap page stack" style={{ ['--s' as string]: '28px' }}>
      <div className="stack">
        <p className="small muted" style={{ margin: 0 }}>Round {r.round} of {g.state.totalRounds} resolved</p>
        <h1 className="display h1">{g.state.status === 'insolvent' ? 'Out of cash' : 'The market moved'}</h1>
        <p className="lede">You chose <strong>{r.optionTitle}</strong>. {r.rivalAction ? <>{rivalName} {r.rivalAction.label.toLowerCase()}.</> : `${rivalName} made no move.`} {r.event ? <>Market news: {r.event.headline}.</> : 'No major market event this round.'}</p>
        {r.riskTriggered && <p className="notice notice-warn">Risk hit: {r.riskTriggered.label}.</p>}
        {r.dueEffects.filter((d) => d.actorId === me).map((d) => <p key={d.label} className="notice">Landed this round: {d.label}.</p>)}
      </div>
      <section className="panel" aria-labelledby="pulse">
        <h2 id="pulse" className="sr-only">Your key numbers</h2>
        <div className="metrics">
          <Metric k="Operating profit" from={0} to={L.operatingProfitCents} fmt={(n) => money(n)} d={null} />
          <Metric k="Cash" from={b.cashCents} to={a.cashCents} fmt={(n) => money(n)} d={a.cashCents - b.cashCents} dfmt={(n) => money(n)} />
          <Metric k="Market share" from={b.shareBp ?? 0} to={a.shareBp ?? 0} fmt={(n) => share(n)} d={b.shareBp === null ? null : (a.shareBp ?? 0) - b.shareBp} dfmt={(n) => `${(n / 100).toFixed(1)} pts`} />
          <Metric k="Units sold" from={b.unitsSold} to={a.unitsSold} fmt={units} d={r.round === 1 ? null : a.unitsSold - b.unitsSold} dfmt={units} />
        </div>
      </section>
      <ShareBar s={s} r={r} />
      <LedgerTable s={s} ledgers={r.ledgers} me={me} />
      <section className="panel-quiet stack" aria-labelledby="why">
        <h2 id="why" className="title">Why it moved</h2>
        <ul style={{ margin: 0, paddingLeft: 20 }}>{r.explanations.map((e) => <li key={e}>{e}</li>)}</ul>
        <BrandShifts before={b} after={a} />
      </section>
      <div className="row">
        <Link className="btn btn-primary" to={done ? `${base(g)}/final` : `${base(g)}/war-room`}>{done ? 'See final report' : `On to round ${g.state.round + 1}`}</Link>
        <Link className="btn btn-secondary" to={`${base(g)}/news`}>Read the headlines</Link>
      </div>
    </div>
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
    <section aria-labelledby="sb">
      <h2 id="sb" className="title">Share of units sold</h2>
      <div className="sharebar" style={{ marginTop: 12 }} aria-hidden="true">
        {r.after.map((c) => <span key={c.id} style={{ width: `${(c.shareBp ?? 0) / 100}%`, background: companyColor(s, c.id) }} />)}
      </div>
      <div className="legend">{r.after.map((c) => <span key={c.id}><span className="chip-dot" style={{ background: companyColor(s, c.id) }} />{companyName(s, c.id)} {share(c.shareBp)}</span>)}</div>
      {r.unmetDemandUnits > 0 && <p className="small muted">{units(r.unmetDemandUnits)} units of demand went unserved.</p>}
    </section>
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
    ['Cash at start', (l) => money(l.cashStartCents)],
    ['Cash at end', (l) => money(l.cashEndCents), true],
  ];
  return (
    <section className="table-scroll" tabIndex={0} aria-labelledby="ledger-cap">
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
    </section>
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
    if (r.rivalAction) out.push({ h: r.rivalAction.headline.replace('Rival', rivalName), b: `${rivalName} ${r.rivalAction.label.toLowerCase()} in round ${r.round}.`, round: r.round });
    const d = bf.shareBp === null ? null : (a.shareBp ?? 0) - bf.shareBp;
    out.push({
      h: d === null ? `${myName} opens the season with ${share(a.shareBp)} of the cooler` : d >= 0 ? `${myName} gains ground, now ${share(a.shareBp)} of sales` : `${myName} slips to ${share(a.shareBp)} as rivals press`,
      b: `After choosing to ${r.optionTitle.charAt(0).toLowerCase() + r.optionTitle.slice(1)}, ${myName} sold ${units(a.unitsSold)} cans this round.`, round: r.round,
    });
    if (r.riskTriggered) out.push({ h: `${myName} faces fallout: ${r.riskTriggered.label.toLowerCase()}`, b: 'A risk attached to the chosen strategy materialized this round.', round: r.round });
    return out;
  });
  return (
    <div className="wrap page stack" style={{ ['--s' as string]: '24px' }}>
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
  const replaySame = () => { const n = startSession(s, { side: g.state.side, difficulty: g.state.difficulty, format: g.state.format }); if (n) nav(`/session/${n.id}/brief`); };
  const switchSides = () => { const n = startSession(s, { side: g.state.rivalId, difficulty: g.state.difficulty, format: g.state.format }); if (n) nav(`/session/${n.id}/brief`); };
  const share_ = async () => {
    const text = `I scored ${report.score}/1000 running ${companyName(s, me.id)} in ${s.title} on Brand Battles (${s.difficultyProfiles[g.state.difficulty]!.label}).`;
    try {
      if (navigator.share) { await navigator.share({ text }); setShared('Shared.'); }
      else { await navigator.clipboard.writeText(text); setShared('Copied to clipboard.'); }
    } catch { setShared('Sharing was cancelled or blocked. Nothing was sent.'); }
  };
  return (
    <div className="wrap page stack" style={{ ['--s' as string]: '28px' }} data-state-hash={hashState(g.state)} data-score={report.score}>
      <div className="grid-2" style={{ alignItems: 'end' }}>
        <div className="stack">
          <p className="small muted" style={{ margin: 0 }}>{s.title} · {companyName(s, me.id)} · {s.difficultyProfiles[g.state.difficulty]!.label}</p>
          <h1 className="display h1">{g.state.status === 'insolvent' ? 'The money ran out' : 'Final report'}</h1>
          {g.state.status === 'insolvent' && <p className="notice notice-warn">Cash went negative in round {g.state.round}, so the company could not keep operating. Your score is capped at 250. Look at where cash went in the ledger below, then try again.</p>}
        </div>
        <div aria-label={`Score ${report.score} out of 1000`}>
          <div className="score-ring"><Counter from={0} to={report.score} format={(n) => String(n)} /></div>
          <p className="muted" style={{ margin: 0 }}>out of 1,000</p>
        </div>
      </div>
      <section className="panel stack" aria-labelledby="sc">
        <h2 id="sc" className="title">Score breakdown</h2>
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
              return <li key={r.round}><strong>{r.optionTitle}</strong>: {money(L.operatingProfitCents, { sign: true })} operating profit, {share(r.after.find((c) => c.id === me.id)!.shareBp)} share{r.rivalAction ? `; rival ${r.rivalAction.label.toLowerCase()}` : ''}{r.event ? `; ${r.event.headline.toLowerCase()}` : ''}{r.riskTriggered ? `; risk hit` : ''}.</li>;
            })}
          </ol>
        </div>
      </section>
      <div className="row">
        <button className="btn btn-primary" onClick={replaySame}>Play again</button>
        <button className="btn btn-secondary" onClick={switchSides}>Switch sides</button>
        <Link className="btn btn-secondary" to={`${base(g)}/history`}>Rewrite history</Link>
        <button className="btn btn-ghost" onClick={share_}>Share score</button>
        <Link className="btn btn-ghost" to="/hq">Continue to HQ</Link>
      </div>
      {shared && <p role="status" className="small muted">{shared}</p>}
      <p className="small muted">Play again uses a new market seed, so rival moves and events can differ. Verification ID: {hashState(g.state)}</p>
    </div>
  );
}

function fmtMetric(metric: string, v: number) {
  if (metric.endsWith('Cents')) return money(v);
  if (metric === 'finalShareBp') return share(v);
  if (metric === 'cashRetainedBp') return `${Math.round(v / 100)}% of start`;
  return index(v);
}

/* ---------------- history ---------------- */
export function History() {
  const g = useLoadedGame();
  const s = g.scenario;
  return (
    <div className="wrap page stack" style={{ ['--s' as string]: '28px' }}>
      <h1 className="display h1">Rewrite history</h1>
      <section className="notice">
        <p style={{ margin: 0 }}><strong>There is no real-world record for this battle.</strong> {s.title} is fictional, so there is nothing to compare against. Historical battles, once researched and sourced, will show the documented record here beside your outcome, with citations and dates.</p>
      </section>
      <section aria-labelledby="tl">
        <h2 id="tl" className="title">Your timeline</h2>
        <p className="muted">The path you took, and the roads you left behind.</p>
        <ol className="timeline">
          {g.results.map((r) => {
            const round = s.rounds[r.round - 1]!;
            const others = round.options.filter((o) => o.id !== r.optionId).map((o) => o.title);
            return (
              <li key={r.round}>
                <p style={{ margin: 0 }}><strong>Round {r.round}, {round.title}:</strong> {r.optionTitle}</p>
                <p className="not-taken" style={{ margin: '4px 0 0' }}>Not taken: {others.join(', ')}. Some of these were only available depending on earlier moves.</p>
              </li>
            );
          })}
        </ol>
      </section>
      <div className="row"><Link className="btn btn-primary" to={g.state.status === 'active' ? `${base(g)}/war-room` : `${base(g)}/final`}>Back</Link></div>
    </div>
  );
}
