import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { publishedScenarios } from '@bb/content';
import { Icon } from './Art';

export function Wordmark() {
  return (
    <NavLink to="/" className="brand" aria-label="Brand Battles home">
      <span className="wordmark" aria-hidden="true"><span className="w1">Brand</span><span className="w2">Battles</span></span>
      <span className="endorse">Powered by<b>Better Brand Bureau</b></span>
    </NavLink>
  );
}

export function Layout() {
  const loc = useLocation();
  const inSession = loc.pathname.startsWith('/session/');
  const featured = publishedScenarios()[0]!;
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
              <li><NavLink to="/battles">Battles</NavLink></li>
              <li><NavLink to="/daily">Daily</NavLink></li>
              <li><NavLink to="/hq">HQ</NavLink></li>
              <li><NavLink to="/help">How to play</NavLink></li>
            </ul>
          </nav>
          <div className="nav-actions">
            <Link className="btn btn-primary" to={`/battles/${featured.slug}/setup`}><Icon name="gamepad" />Play free</Link>
            <NavLink className="icon-btn" to="/profile" aria-label="Your profile"><Icon name="profile" /></NavLink>
          </div>
        </div>
      </header>
      <main id="main" tabIndex={-1} style={{ outline: 'none' }}>
        <Outlet />
      </main>
      <footer className="footer">
        <div className="wrap">
          <span>Brand Battles. Powered by Better Brand Bureau. A strategy game with simulated outcomes, not business advice.</span>
          <nav aria-label="Footer">
            <NavLink to="/play">Game modes</NavLink>
            <NavLink to="/help">How to play</NavLink>
            <NavLink to="/settings">Settings</NavLink>
            <NavLink to="/privacy">Privacy</NavLink>
            <NavLink to="/terms">Terms</NavLink>
          </nav>
        </div>
      </footer>
      {!inSession && (
        <nav className="bottomnav" aria-label="Main (mobile)">
          <NavLink to="/" end><Icon name="home" />Home</NavLink>
          <NavLink to="/battles"><Icon name="play" />Battles</NavLink>
          <NavLink to="/daily"><Icon name="calendar" />Daily</NavLink>
          <NavLink to="/hq"><Icon name="hq" />HQ</NavLink>
        </nav>
      )}
    </>
  );
}
