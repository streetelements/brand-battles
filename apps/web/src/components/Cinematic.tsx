/**
 * Cinematic beats around the battle: round intros, results reveals, breaking news and the finale.
 * Purely presentational: every beat repeats information that is already on the page as text,
 * plays once per round (revisiting a screen stays calm), never blocks input and is skipped
 * under reduced motion. Sounds come from lib/audio and respect the mute setting.
 */
import { useEffect, useState } from 'react';
import { prefersReducedMotion } from '../lib/motion';
import { buzz, sfx, type Cue } from '../lib/audio';

const played = new Set<string>();
/** True the first time a beat is asked for in this page load (per session and round), false afterwards. */
function firstTime(key: string): boolean {
  if (played.has(key)) return false;
  played.add(key);
  return true;
}

/** Plays a sequence of cues once, e.g. [['reveal', 0], ['gain', 1000]]. */
export function useBeat(key: string, cues: [Cue, number][]) {
  useEffect(() => {
    if (!firstTime(`beat:${key}`)) return;
    const timers = cues.map(([c, ms]) => window.setTimeout(() => sfx(c), ms));
    return () => timers.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
}

/** "Round 2" slam across the screen when a round opens. */
export function RoundIntro({ id, round, total, title }: { id: string; round: number; total: number; title: string }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (!firstTime(`round:${id}:${round}`)) return;
    sfx('round');
    if (prefersReducedMotion()) return;
    setShow(true);
    const t = window.setTimeout(() => setShow(false), 1300);
    return () => clearTimeout(t);
  }, [id, round]);
  if (!show) return null;
  return (
    <div className="cine-overlay round-intro" aria-hidden="true">
      <div className="cine-stack">
        <span className="cine-kicker">{round === total ? 'Final round' : `Round ${round} of ${total}`}</span>
        <span className="cine-big">Round {round}</span>
        <span className="cine-sub">{title}</span>
      </div>
    </div>
  );
}

/** Full-screen flash and slam when a decision is locked. Screen readers get the status line. */
export function LockOverlay({ option }: { option: string }) {
  useEffect(() => { sfx('lock'); buzz(40); }, []);
  return (
    <div className="lock-overlay" role="status">
      <span className="lock-flash" aria-hidden="true" />
      <span className="display">Locked in</span>
      <span className="lock-option">{option}</span>
    </div>
  );
}

/** Breaking-news strip for a market event. Clearly simulated; the full story stays on the page. */
export function BreakingNews({ headline }: { headline: string }) {
  return (
    <div className="breaking" role="note" aria-label={`Simulated breaking news: ${headline}`}>
      <span className="breaking-tag" aria-hidden="true">Breaking</span>
      <span className="breaking-text" aria-hidden="true"><span>{headline}</span></span>
      <span className="breaking-sim" aria-hidden="true">Simulated</span>
    </div>
  );
}

/** Confetti burst for a strong finish. Decorative only. */
export function Confetti() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (prefersReducedMotion()) return;
    setOn(true);
    const t = window.setTimeout(() => setOn(false), 3200);
    return () => clearTimeout(t);
  }, []);
  if (!on) return null;
  const colors = ['#EC00C9', '#7928CA', '#F5F2FA', '#FF5BE6', '#B57BFF'];
  return (
    <div className="confetti" aria-hidden="true">
      {Array.from({ length: 70 }, (_, i) => (
        <i key={i} style={{
          left: `${(i * 37) % 100}%`, background: colors[i % colors.length],
          animationDelay: `${(i % 10) * 60}ms`, animationDuration: `${1800 + ((i * 53) % 1200)}ms`,
          ['--drift' as string]: `${((i * 29) % 160) - 80}px`, ['--spin' as string]: `${(i * 97) % 720}deg`,
        }} />
      ))}
    </div>
  );
}

/** Short screen shake for a loss (skipped under reduced motion). */
export function useShake(key: string, when: boolean) {
  useEffect(() => {
    if (!when || prefersReducedMotion() || !firstTime(`shake:${key}`)) return;
    const el = document.getElementById('main');
    el?.classList.add('shake');
    const t = window.setTimeout(() => el?.classList.remove('shake'), 600);
    return () => { clearTimeout(t); el?.classList.remove('shake'); };
  }, [key, when]);
}

/** Component forms, so screens can place beats after their early returns without breaking hook order. */
export function Beat({ id, cues }: { id: string; cues: [Cue, number][] }) { useBeat(id, cues); return null; }
export function Shake({ id, when }: { id: string; when: boolean }) { useShake(id, when); return null; }
