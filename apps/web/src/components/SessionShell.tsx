import { Link, NavLink, Outlet, useOutletContext, useParams } from 'react-router-dom';
import { HypeMeter } from './Excitement';
import { useGame, companyColor, companyName, type LoadedGame } from '../lib/game';
import { money, share } from '../lib/format';
import { Icon } from './Art';

export function useLoadedGame() {
  return useOutletContext<LoadedGame>();
}

export function SessionShell() {
  const { id } = useParams();
  const res = useGame(id);
  if (!res) return null;
  if (!res.ok) {
    const msg = res.reason === 'missing'
      ? 'This battle is not saved in this browser. Saves live on the device where you played as a guest.'
      : res.reason === 'scenario'
        ? 'This save was made with a scenario version that is no longer available here.'
        : 'This save could not be verified by replay, so it was not loaded. Your other saves are unaffected.';
    return (
      <div className="wrap page stack">
        <h1 className="display h2">Battle not found</h1>
        <p className="lede">{msg}</p>
        <div className="row"><Link className="btn btn-primary" to="/battles">Start a new battle</Link><Link className="btn btn-secondary" to="/hq">Go to HQ</Link></div>
      </div>
    );
  }
  const g = res.game;
  const me = g.state.companies.find((c) => c.id === g.state.side)!;
  const done = g.state.status !== 'active';
  const base = `/session/${g.saved.id}`;
  return (
    <>
      <div className="hud" role="region" aria-label="Battle status">
        <div className="wrap">
          <div className="hud-item">
            <span className="k">You are</span>
            <span className="v" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span className="chip-dot" style={{ background: companyColor(g.scenario, me.id) }} />{companyName(g.scenario, me.id)}
            </span>
          </div>
          <div className="hud-item">
            <span className="k">{done ? 'Final' : `Round ${g.state.round + 1} of ${g.state.totalRounds}`}</span>
            <span className="pips" aria-hidden="true">
              {Array.from({ length: g.state.totalRounds }, (_, i) => (
                <span key={i} className={`pip ${i < g.state.round ? 'done' : i === g.state.round && !done ? 'now' : ''}`} />
              ))}
            </span>
          </div>
          <div className="hud-item"><span className="k">Cash</span><span className="v">{money(me.cashCents)}</span></div>
          {me.debtCents > 0 && <div className="hud-item"><span className="k">Debt{g.state.loan ? ` (due R${g.state.loan.dueRound})` : ''}</span><span className="v">{money(me.debtCents)}</span></div>}
          <div className="hud-item"><span className="k">Share</span><span className="v">{share(me.shareBp)}</span></div>
          <div className="hud-item"><span className="k">Trust</span><span className="v">{Math.round(me.trust / 100)}</span></div>
          <HypeMeter g={g} />
          <nav className="session-tabs" aria-label="Battle sections">
            <NavLink to={`${base}/brief`}>Brief</NavLink>
            {!done && <NavLink to={`${base}/war-room`}>War room</NavLink>}
            {!done && <NavLink to={`${base}/decision`}>Decide</NavLink>}
            {g.state.round > 0 && <NavLink to={`${base}/results`}>Results</NavLink>}
            {g.state.round > 0 && <NavLink to={`${base}/news`}>News</NavLink>}
            {done && <NavLink to={`${base}/final`}>Final report</NavLink>}
          </nav>
        </div>
      </div>
      <Outlet context={g} />
      <nav className="bottomnav" aria-label="Battle sections (mobile)">
        <NavLink to={`${base}/brief`}><Icon name="brief" />Brief</NavLink>
        {!done ? <NavLink to={`${base}/war-room`}><Icon name="room" />Advisors</NavLink> : <NavLink to={`${base}/final`}><Icon name="hq" />Final</NavLink>}
        {!done && <NavLink to={`${base}/decision`}><Icon name="decide" />Decide</NavLink>}
        {g.state.round > 0 && <NavLink to={`${base}/news`}><Icon name="news" />News</NavLink>}
      </nav>
    </>
  );
}
