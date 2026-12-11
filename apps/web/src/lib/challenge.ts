/**
 * Challenge links: a friend's battle setup plus their choices, in the URL. Nothing is uploaded.
 * The score is never trusted from the link: the receiver replays the choices with the engine
 * and shows the score that replay produces.
 */
import { replay, scoreSession, type SessionSetup } from '@bb/engine';
import type { Scenario } from '@bb/schema';

export interface Challenge { v: 1; slug: string; ver: number; setup: SessionSetup; choices: string[]; from: string }

const clean = (s: string) => s.replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, 24) || 'A friend';

export function encodeChallenge(c: Omit<Challenge, 'v'>): string {
  const json = JSON.stringify({ v: 1, ...c, from: clean(c.from) });
  return btoa(String.fromCharCode(...new TextEncoder().encode(json))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export function decodeChallenge(code: string): Challenge | null {
  try {
    const b64 = code.replace(/-/g, '+').replace(/_/g, '/');
    const bytes = Uint8Array.from(atob(b64), (ch) => ch.charCodeAt(0));
    const c = JSON.parse(new TextDecoder().decode(bytes)) as Challenge;
    const okSetup = c.setup && typeof c.setup.seed === 'string' && typeof c.setup.side === 'string'
      && ['explorer', 'competitor', 'executive', 'legend'].includes(c.setup.difficulty) && ['quick', 'campaign'].includes(c.setup.format);
    if (c.v !== 1 || typeof c.slug !== 'string' || typeof c.ver !== 'number' || !okSetup || !Array.isArray(c.choices)
      || c.choices.length > 20 || !c.choices.every((x) => typeof x === 'string' && x.length < 80)) return null;
    return { ...c, from: clean(String(c.from ?? '')) };
  } catch { return null; }
}

/** The challenger's real score, from replaying their choices. Null if the replay fails or never finished. */
export function verifiedChallengeScore(s: Scenario, c: Challenge): { score: number; status: string } | null {
  if (s.version !== c.ver) return null;
  try {
    const { state } = replay(s, c.setup, c.choices);
    if (state.status === 'active') return null;
    return { score: scoreSession(s, state).score, status: state.status };
  } catch { return null; }
}

/** Public site for links that leave this browser. The private preview runs inside claude.ai, so it links to the live site. */
const PUBLIC_SITE = 'https://battlingbrands.com/';

export function challengeUrl(code: string): string {
  const { protocol, origin } = window.location;
  const base = import.meta.env.VITE_PREVIEW === '1' || !/^https?:$/.test(protocol) ? PUBLIC_SITE : `${origin}${import.meta.env.BASE_URL}`;
  return `${base}challenge/${code}`;
}

/** Copies text. Uses the Clipboard API when the page allows it, else a hidden text area (works on http:// and in frames). */
export async function copyText(text: string): Promise<boolean> {
  try {
    if (window.isSecureContext && navigator.clipboard?.writeText) { await navigator.clipboard.writeText(text); return true; }
  } catch { /* fall through */ }
  try {
    const ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  } catch { return false; }
}
