import { onlineEnabled } from '../lib/api';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { publishedCatalog, usePlayedContent } from '../lib/content';
import { ContentStatus } from './ContentGate';
import { Icon } from './Art';
import { SoundCaptions, SoundToggle, useClickSounds, useMusic } from './Sound';
import bbbMark from '../assets/bbb-mark.svg';

/** Official Better Brand Bureau mark (owner-supplied) with typeset name. */
export function PoweredBy({ className = '' }: { className?: string }) {
  return (
    <span className={`powered ${className}`}>
      <span className="powered-k">Powered by</span>
      <img src={bbbMark} alt="" width={38} height={36} className="bbb-mark" />
      <span className="powered-name">Better Brand Bureau</span>
    </span>
  );
}

export function Wordmark() {
  return (
    <NavLink to="/" className="brand" aria-label="Battling Brands home">
      <span className="wordmark" aria-hidden="true"><span className="w1">Battling</span><span className="w2">Brands</span></span>
      <PoweredBy className="endorse" />
    </NavLink>
  );
}

/** Pages fade in on navigation; screens inside one battle share a key so the battle isn't rebuilt mid-play. */
function routeKey(path: string): string {
  const m = path.match(/^\/session\/[^/]+\/([^/]+)/);
  return m ? `session-${m[1]}` : path;
}

/** Set only when this build is hosted inside the Better Brand Games hub (betterbrandgames.com/battling-brands/). */
const HUB_URL = (import.meta.env.VITE_HUB_URL as string | undefined) ?? '';

export function Layout() {
  const loc = useLocation();
  const inSession = loc.pathname.startsWith('/session/');
  const featured = publishedCatalog()[0]!;
  const played = usePlayedContent();
  useClickSounds();
  // Session pages choose their own music (war room tension, results pulse).
  useMusic(inSession ? undefined : 'lobby');
  useEffect(() => {
    const main = document.getElementById('main');
    if (main) main.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }, [loc.pathname]);
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="topnav">
        <div className="wrap">
          <Wordmark />
          <nav aria-label="Main">
            <ul className="navlinks">
              <li><NavLink to="/" end>Home</NavLink></li>
              <li><NavLink to="/campaigns">Campaigns</NavLink></li>
              <li><NavLink to="/battles">Battles</NavLink></li>
              <li><NavLink to="/daily">Daily</NavLink></li>
              <li><NavLink to="/hq">HQ</NavLink></li>
              <li><NavLink to="/help">How to play</NavLink></li>
            </ul>
          </nav>
          <div className="nav-actions">
            <Link className="btn btn-primary" to={`/battles/${featured.slug}/setup`}><Icon name="gamepad" />Play free</Link>
            <SoundToggle />
            <NavLink className="icon-btn" to="/profile" aria-label="Your profile"><Icon name="profile" /></NavLink>
          </div>
        </div>
      </header>
      <main id="main" tabIndex={-1} style={{ outline: 'none' }}>
        {played === 'ready' ? <div key={routeKey(loc.pathname)} className="route-in"><Outlet /></div> : <ContentStatus state={played} />}
      </main>
      <SoundCaptions />
      <footer className="footer">
        <div className="wrap">
          <span className="row" style={{ gap: 14 }}><PoweredBy /><span>A strategy game with simulated outcomes, not business advice.</span></span>
          <nav aria-label="Footer">
            {HUB_URL && <a href={HUB_URL}>Better Brand Games</a>}
            <NavLink to="/play">Game modes</NavLink>
            <NavLink to="/help">How to play</NavLink>
            {onlineEnabled() && <NavLink to="/rankings">Rankings</NavLink>}
            <NavLink to="/scenarios">Scenario library</NavLink>
            <NavLink to="/credits">Logo credits</NavLink>
            <NavLink to="/studio">Production tracker</NavLink>
            <NavLink to="/settings">Settings</NavLink>
            <NavLink to="/privacy">Privacy</NavLink>
            <NavLink to="/terms">Terms</NavLink>
            <NavLink to="/affiliate-disclosure">Affiliate disclosure</NavLink>
          </nav>
        </div>
      </footer>
      {!inSession && (
        <nav className="bottomnav" aria-label="Main (mobile)">
          <NavLink to="/" end><Icon name="home" />Home</NavLink>
          <NavLink to="/campaigns"><Icon name="trophy" />Campaigns</NavLink>
          <NavLink to="/battles"><Icon name="play" />Battles</NavLink>
          <NavLink to="/daily"><Icon name="calendar" />Daily</NavLink>
          <NavLink to="/hq"><Icon name="hq" />HQ</NavLink>
        </nav>
      )}
    </>
  );
}
