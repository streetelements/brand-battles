import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Icon } from './Art';

export function Wordmark() {
  return (
    <NavLink to="/" className="brand" aria-label="Brand Battles home">
      <span className="brand-mark">Brand<b>/</b>Battles</span>
      <span className="endorse">Powered by<br />Better Brand Bureau</span>
    </NavLink>
  );
}

export function Layout() {
  const loc = useLocation();
  const inSession = loc.pathname.startsWith('/session/');
  useEffect(() => {
    // Move focus to main content on route change for keyboard and screen reader users.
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
              <li><NavLink to="/play">Play</NavLink></li>
              <li><NavLink to="/battles">Battles</NavLink></li>
              <li><NavLink to="/hq">HQ</NavLink></li>
              <li><NavLink to="/profile">Profile</NavLink></li>
              <li><NavLink to="/help">How to play</NavLink></li>
            </ul>
          </nav>
        </div>
      </header>
      <main id="main" tabIndex={-1} style={{ outline: 'none' }}>
        <Outlet />
      </main>
      <footer className="footer">
        <div className="wrap">
          <span>Brand Battles. Powered by Better Brand Bureau. A strategy game with simulated outcomes, not business advice.</span>
          <nav aria-label="Footer">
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
          <NavLink to="/play"><Icon name="play" />Play</NavLink>
          <NavLink to="/hq"><Icon name="hq" />HQ</NavLink>
          <NavLink to="/profile"><Icon name="profile" />Profile</NavLink>
        </nav>
      )}
    </>
  );
}
