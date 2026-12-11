/**
 * The arena layer: rival transmissions, the announcer, the crowd hype meter, the Blitz clock,
 * challenge links, share cards and trophy unlocks. All of it reads the game state; none of it
 * changes an outcome.
 */
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { scoreSession, type TurnResult } from '@bb/engine';
import { companyName, type LoadedGame } from '../lib/game';
import { rivalTaunt, announcerCall } from '../lib/voices';
import { hypeLevel, hypeWord } from '../lib/hype';
import { challengeUrl, copyText, encodeChallenge } from '../lib/challenge';
import { computeProgress } from '../lib/progress';
import { getProfile, listSessions } from '../lib/storage';
import { prefersReducedMotion } from '../lib/motion';
import { sfx } from '../lib/audio';
import { Icon } from './Art';

const played = new Set<string>();
const once = (k: string) => (played.has(k) ? false : (played.add(k), true));

/** The rival's war room, cutting in before each round. */
export function RivalTransmission({ g }: { g: LoadedGame }) {
  const names = { me: companyName(g.scenario, g.state.side), rival: companyName(g.scenario, g.state.rivalId) };
  const line = rivalTaunt(g.saved.id, g.state, names);
  useEffect(() => { if (once(`taunt:${g.saved.id}:${g.state.round}`)) window.setTimeout(() => sfx('radio'), 900); }, [g.saved.id, g.state.round]);
  return (
    <aside className="transmission" aria-label={`Message from the ${names.rival} war room`}>
      <span className="tx-tag" aria-hidden="true">● Incoming</span>
      <div>
        <p className="tx-from">{names.rival} war room</p>
        <p className="tx-line">“{line}”</p>
        <p className="tiny muted" style={{ margin: 0 }}>{g.scenario.fictional ? 'Trash talk from a fictional rival.' : `A game character, not a real quote from ${names.rival} or its people.`}</p>
      </div>
    </aside>
  );
}

/** Play-by-play for the round that just resolved. */
export function Announcer({ g, r }: { g: LoadedGame; r: TurnResult }) {
  const names = { me: companyName(g.scenario, g.state.side), rival: companyName(g.scenario, g.state.rivalId) };
  const text = announcerCall(g.saved.id, r, g.state.side, names);
  return (
    <section className="announcer" aria-label="Play-by-play">
      <span className="ann-mic" aria-hidden="true"><Icon name="megaphone" /></span>
      <p><strong>Play-by-play:</strong> <span className="ann-text">{text}</span></p>
    </section>
  );
}

/** Crowd hype in the battle HUD. The crowd roars when a round sends it past 65. */
export function HypeMeter({ g }: { g: LoadedGame }) {
  const last = g.results[g.results.length - 1];
  const h = hypeLevel(g.state, last);
  const b = last?.before.find((c) => c.id === g.state.side);
  const gained = !!last && b?.shareBp != null && (g.state.companies.find((c) => c.id === g.state.side)!.shareBp ?? 0) > b.shareBp;
  useEffect(() => {
    if (last && h >= 65 && gained && once(`crowd:${g.saved.id}:${last.round}`)) window.setTimeout(() => sfx('crowd'), 1300);
  }, [g.saved.id, last, h, gained]);
  return (
    <div className="hud-item hype" title={`Crowd hype ${h} of 100`}>
      <span className="k">Hype</span>
      <span className="v hype-v">
        <span className="hype-bar" aria-hidden="true"><span style={{ width: `${h}%` }} /></span>
        <span className="hype-word">{hypeWord(h)}</span>
      </span>
    </div>
  );
}

/** Blitz: a visible countdown. Calls onExpire once at zero. Never runs under a paused state. */
export function BlitzClock({ seconds, onExpire, running }: { seconds: number; onExpire: () => void; running: boolean }) {
  const [left, setLeft] = useState(seconds);
  const fired = useRef(false);
  useEffect(() => {
    if (!running) return;
    const started = Date.now();
    const id = window.setInterval(() => {
      const l = Math.max(0, seconds - Math.floor((Date.now() - started) / 1000));
      setLeft((prev) => { if (l !== prev && l <= 10 && l > 0) sfx('tick'); return l; });
      if (l === 0 && !fired.current) { fired.current = true; sfx('buzzer'); onExpire(); window.clearInterval(id); }
    }, 200);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running, seconds]);
  const pct = (left / seconds) * 100;
  return (
    <div className={`blitz-clock ${left <= 10 ? 'urgent' : ''}`} role="timer" aria-live={left <= 10 ? 'assertive' : 'off'} aria-label={`Blitz clock: ${left} seconds left`}>
      <span className="blitz-ring" style={{ ['--p' as string]: `${pct}%` }} aria-hidden="true"><b>{left}</b></span>
      <span className="small"><strong>Blitz.</strong> {left > 0 ? 'Lock a decision before the clock runs out. At zero, your selected card locks in (or the cheapest move you can afford).' : "Time's up."}</span>
    </div>
  );
}

/** Builds a challenge link from a finished standalone battle. The link is always shown, so it works even where sharing and copying are blocked. */
export function ChallengeFriend({ g }: { g: LoadedGame }) {
  const [link, setLink] = useState<{ url: string; text: string } | null>(null);
  const [msg, setMsg] = useState<string | null>(null);
  if (g.run || g.saved.dailyDate || g.scenario.mode === 'personal') return null;
  const build = () => {
    const code = encodeChallenge({ slug: g.scenario.slug, ver: g.scenario.version, setup: g.saved.setup, choices: g.saved.choices, from: getProfile()?.alias || 'A friend' });
    const url = challengeUrl(code);
    const text = `I scored ${scoreSession(g.scenario, g.state).score}/1000 running ${companyName(g.scenario, g.state.side)} in ${g.scenario.title} on Battling Brands. Same market, same luck. Beat me:`;
    return { url, text };
  };
  const copy = async (l: { url: string; text: string }) => {
    setMsg((await copyText(`${l.text} ${l.url}`)) ? 'Challenge link copied. Paste it to a friend.' : 'Copying is blocked here. Select the link above and copy it.');
  };
  const start = async () => {
    const l = link ?? build();
    setLink(l);
    if (navigator.share && window.isSecureContext) {
      try { await navigator.share({ text: l.text, url: l.url }); setMsg('Challenge sent.'); return; }
      catch (e) { if ((e as Error)?.name === 'AbortError') { setMsg('Share cancelled. You can still copy the link.'); return; } }
    }
    await copy(l);
  };
  return (
    <div className="stack challenge-share" style={{ ['--s' as string]: '6px' }}>
      <button type="button" className="btn btn-secondary" onClick={start}><Icon name="users" />Challenge a friend</button>
      {link && (
        <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>
          <label className="sr-only" htmlFor="challenge-link">Challenge link</label>
          <input id="challenge-link" className="challenge-link" readOnly value={link.url} onFocus={(e) => e.currentTarget.select()} />
          <button type="button" className="btn btn-ghost" onClick={() => copy(link)}>Copy link</button>
        </div>
      )}
      {msg && <span role="status" className="small muted">{msg}</span>}
    </div>
  );
}

/** Head-to-head result when this battle came from a challenge link. */
export function ChallengeResult({ g, score }: { g: LoadedGame; score: number }) {
  const c = g.saved.challenge;
  if (!c) return null;
  const diff = score - c.score;
  return (
    <section className={`panel challenge-result ${diff > 0 ? 'won' : ''}`} aria-labelledby="ch-h">
      <h2 id="ch-h" className="title">{diff > 0 ? `You beat ${c.from}` : diff === 0 ? `Dead even with ${c.from}` : `${c.from} wins this one`}</h2>
      <p style={{ margin: 0 }}>You {score} vs {c.from} {c.score}, same battle, same market luck. {diff > 0 ? `Won by ${diff}.` : diff < 0 ? `Lost by ${-diff}. Run it back?` : 'Tiebreaker?'}</p>
      <p className="tiny muted" style={{ margin: '6px 0 0' }}>{c.from}&apos;s score was checked by replaying their choices, not taken from the link.</p>
    </section>
  );
}

/** A trophy toast when this battle earned something new. */
export function TrophyUnlocks({ g }: { g: LoadedGame }) {
  const [items, setItems] = useState<string[]>([]);
  useEffect(() => {
    if (!once(`trophies:${g.saved.id}`)) return;
    const all = listSessions();
    const before = computeProgress(all.filter((s) => s.id !== g.saved.id)).achievements.filter((a) => a.earned).map((a) => a.id);
    const now = computeProgress(all).achievements.filter((a) => a.earned && !before.includes(a.id)).map((a) => a.title);
    if (now.length) { setItems(now); window.setTimeout(() => sfx('unlock'), 900); }
  }, [g.saved.id]);
  if (!items.length) return null;
  return (
    <div className="trophy-toast" role="status">
      <Icon name="trophy" />
      <span><strong>Trophy unlocked:</strong> {items.join(', ')}. <Link to="/hq">See your trophy room</Link></span>
    </div>
  );
}

/** Draws a share card (1080x1350) for a finished battle and offers it to share or download. */
export function ShareCard({ g, score, streak }: { g: LoadedGame; score: number; streak?: number }) {
  const [msg, setMsg] = useState<string | null>(null);
  const make = async () => {
    await document.fonts?.ready;
    const W = 1080, H = 1350, c = document.createElement('canvas');
    c.width = W; c.height = H;
    const x = c.getContext('2d')!;
    const bg = x.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#200A35'); bg.addColorStop(1, '#090510');
    x.fillStyle = bg; x.fillRect(0, 0, W, H);
    const glow = x.createRadialGradient(W / 2, 520, 40, W / 2, 520, 520); glow.addColorStop(0, 'rgba(236,0,201,0.45)'); glow.addColorStop(1, 'rgba(236,0,201,0)');
    x.fillStyle = glow; x.fillRect(0, 0, W, H);
    x.textAlign = 'center';
    x.fillStyle = '#F5F2FA'; x.font = 'italic 900 64px Barlow, Arial, sans-serif'; x.fillText('BATTLING', W / 2, 150);
    x.fillStyle = '#FF4FE0'; x.fillText('BRANDS', W / 2, 215);
    x.fillStyle = '#C7C6CE'; x.font = '600 34px Manrope, Arial, sans-serif';
    x.fillText(g.saved.dailyDate ? `Daily challenge · ${g.saved.dailyDate}` : g.scenario.title, W / 2, 320);
    x.fillStyle = '#F5F2FA'; x.font = 'italic 800 300px "Barlow Condensed", Arial, sans-serif'; x.shadowColor = '#EC00C9'; x.shadowBlur = 40;
    x.fillText(String(score), W / 2, 680); x.shadowBlur = 0;
    x.fillStyle = '#C7C6CE'; x.font = '700 40px Manrope, Arial, sans-serif'; x.fillText('out of 1,000', W / 2, 750);
    x.fillStyle = '#F5F2FA'; x.font = '800 46px Manrope, Arial, sans-serif';
    x.fillText(`${companyName(g.scenario, g.state.side)} vs ${companyName(g.scenario, g.state.rivalId)}`, W / 2, 880);
    x.fillStyle = '#C7C6CE'; x.font = '600 36px Manrope, Arial, sans-serif';
    x.fillText(`${g.scenario.difficultyProfiles[g.state.difficulty]!.label}${g.saved.blitz ? ' · Blitz' : ''}${streak ? ` · ${streak}-day streak` : ''}`, W / 2, 945);
    x.fillStyle = '#EC00C9'; x.fillRect(W / 2 - 220, 1080, 440, 96);
    x.fillStyle = '#FFFFFF'; x.font = 'italic 800 44px "Barlow Condensed", Arial, sans-serif'; x.fillText('CAN YOU BEAT IT?', W / 2, 1143);
    x.fillStyle = '#C7C6CE'; x.font = '600 30px Manrope, Arial, sans-serif'; x.fillText('battlingbrands.com · Powered by Better Brand Bureau', W / 2, 1260);
    const blob = await new Promise<Blob | null>((res) => c.toBlob(res, 'image/png'));
    if (!blob) { setMsg('Your browser could not draw the card.'); return; }
    const file = new File([blob], `battling-brands-${score}.png`, { type: 'image/png' });
    try {
      if (navigator.canShare?.({ files: [file] })) { await navigator.share({ files: [file], text: `I scored ${score}/1000 on Battling Brands.` }); setMsg('Card shared.'); return; }
    } catch { /* fall through to download */ }
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = file.name; a.click(); URL.revokeObjectURL(a.href);
    setMsg('Score card downloaded.');
  };
  return (
    <div className="stack" style={{ ['--s' as string]: '6px' }}>
      <button type="button" className="btn btn-ghost" onClick={make}><Icon name="star" />Score card</button>
      {msg && <span role="status" className="small muted">{msg}</span>}
    </div>
  );
}

/** Break-the-seal reveal for the daily dossier. Remembers the reveal per day in this browser. */
export function SealedDossier({ date, children }: { date: string; children: React.ReactNode }) {
  const key = `bb-dossier-${date}`;
  const [open, setOpen] = useState(() => { try { return localStorage.getItem(key) === '1'; } catch { return false; } });
  const [breaking, setBreaking] = useState(false);
  if (open) return <>{children}</>;
  const reveal = () => {
    sfx('reveal');
    try { localStorage.setItem(key, '1'); } catch { /* private mode */ }
    if (prefersReducedMotion()) { setOpen(true); return; }
    setBreaking(true); window.setTimeout(() => setOpen(true), 700);
  };
  return (
    <div className={`dossier ${breaking ? 'breaking-seal' : ''}`}>
      <p className="dossier-stamp" aria-hidden="true">Top secret</p>
      <p className="display" style={{ fontSize: 'clamp(28px, 5vw, 44px)', margin: '6px 0' }}>Daily dossier</p>
      <p className="muted" style={{ margin: '0 0 18px' }}>{date} (UTC). Same market for every player today.</p>
      <button type="button" className="btn btn-primary btn-xl seal" onClick={reveal} data-sfx="none"><Icon name="shield" />Break the seal</button>
    </div>
  );
}
