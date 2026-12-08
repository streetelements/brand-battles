/** Original SVG artwork. Fictional brands only; no real logos or likenesses. */
import { useId } from 'react';

export function Can({ color, name, className }: { color: string; name: string; className?: string }) {
  const id = useId().replace(/:/g, '');
  const short = name.split(' ')[0]!.toUpperCase();
  return (
    <svg viewBox="0 0 120 230" className={className} role="img" aria-label={`${name} can (fictional brand artwork)`}>
      <defs>
        <linearGradient id={`body-${id}`} x1="0" x2="1">
          <stop offset="0" stopColor="#2a1240" />
          <stop offset="0.18" stopColor={color} />
          <stop offset="0.42" stopColor="#ffffff" stopOpacity="0.85" />
          <stop offset="0.55" stopColor={color} />
          <stop offset="1" stopColor="#12061f" />
        </linearGradient>
        <linearGradient id={`metal-${id}`} x1="0" x2="1">
          <stop offset="0" stopColor="#5d5866" />
          <stop offset="0.45" stopColor="#f2f1f5" />
          <stop offset="1" stopColor="#4a4552" />
        </linearGradient>
      </defs>
      <ellipse cx="60" cy="222" rx="48" ry="6" fill="#000" opacity="0.5" />
      <path d="M18 30 Q18 18 30 16 L90 16 Q102 18 102 30 L104 200 Q104 216 90 218 L30 218 Q16 216 16 200 Z" fill={`url(#body-${id})`} />
      <path d="M24 16 Q26 6 40 5 L80 5 Q94 6 96 16 Z" fill={`url(#metal-${id})`} />
      <rect x="16" y="196" width="88" height="8" fill={`url(#metal-${id})`} opacity="0.8" />
      <rect x="18" y="30" width="84" height="6" fill={`url(#metal-${id})`} opacity="0.7" />
      <g transform="rotate(-90 60 118)">
        <text x="60" y="128" textAnchor="middle" fontFamily="Barlow Condensed, sans-serif" fontWeight="800" fontStyle="italic" fontSize="34" fill="#0b0412" opacity="0.88">{short}</text>
      </g>
      <path d="M30 60 L38 60 L34 180 L28 180 Z" fill="#fff" opacity="0.25" />
    </svg>
  );
}

const AVATAR_PALETTES: Record<string, [string, string, string]> = {
  a1: ['#7928CA', '#EC00C9', '#F5F2FA'],
  a2: ['#3B1466', '#C7C6CE', '#EC00C9'],
  a3: ['#EC00C9', '#200A35', '#C7C6CE'],
  a4: ['#A86BEB', '#090510', '#F5F2FA'],
  a5: ['#C7C6CE', '#7928CA', '#200A35'],
  a6: ['#4B1A7A', '#F5F2FA', '#EC00C9'],
};
export const AVATAR_IDS = Object.keys(AVATAR_PALETTES);

/** Abstract geometric executive presets. Deliberately not human likenesses. */
export function Avatar({ id, label }: { id: string; label?: string }) {
  const [a, b, c] = AVATAR_PALETTES[id] ?? AVATAR_PALETTES.a1!;
  const n = AVATAR_IDS.indexOf(id);
  return (
    <svg viewBox="0 0 64 64" role="img" aria-label={label ?? `Avatar preset ${n + 1}`}>
      <rect width="64" height="64" rx="10" fill={b} />
      <path d={n % 2 ? 'M8 64 L32 28 L56 64 Z' : 'M6 64 Q32 26 58 64 Z'} fill={a} />
      <circle cx="32" cy={n % 3 === 0 ? 22 : 24} r="11" fill={c} />
      <path d={`M${20 + n} 20 L44 ${16 + n} L44 14 L20 18 Z`} fill={a} opacity="0.9" />
    </svg>
  );
}

const ADVISOR_COLORS: Record<string, string> = { cfo: '#7928CA', cmo: '#EC00C9', coo: '#A86BEB', legal: '#C7C6CE', innovation: '#4BE38A' };
const ADVISOR_GLYPH: Record<string, string> = {
  cfo: 'M20 44 L28 34 L36 40 L46 26', cmo: 'M20 30 L36 24 L36 44 L20 38 Z M36 30 L44 28 M36 38 L44 40',
  coo: 'M22 42 L22 30 L30 30 L30 42 M34 42 L34 24 L42 24 L42 42', legal: 'M32 22 L32 44 M22 30 L42 30 M22 30 L18 38 L26 38 Z M42 30 L38 38 L46 38 Z',
  innovation: 'M32 22 L35 30 L44 30 L37 36 L40 44 L32 39 L24 44 L27 36 L20 30 L29 30 Z',
};
export function AdvisorPortrait({ role }: { role: string }) {
  const col = ADVISOR_COLORS[role] ?? '#C7C6CE';
  return (
    <svg viewBox="0 0 64 64" className="portrait" aria-hidden="true">
      <path d="M0 0 H52 L64 12 V64 H12 L0 52 Z" fill="#2B1146" stroke={col} strokeWidth="2" />
      <path d={ADVISOR_GLYPH[role] ?? ''} fill="none" stroke={col} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Icon({ name }: { name: 'home' | 'play' | 'hq' | 'profile' | 'brief' | 'room' | 'decide' | 'news' }) {
  const p: Record<string, string> = {
    home: 'M4 11 L12 4 L20 11 V20 H14 V14 H10 V20 H4 Z',
    play: 'M7 4 L19 12 L7 20 Z',
    hq: 'M4 20 V8 L12 4 L20 8 V20 Z M9 20 V13 H15 V20',
    profile: 'M12 12 A4 4 0 1 0 12 4 A4 4 0 1 0 12 12 Z M4 20 Q12 12 20 20',
    brief: 'M6 3 H15 L19 7 V21 H6 Z M9 11 H16 M9 15 H16',
    room: 'M3 18 Q3 10 9 10 Q15 10 15 18 M14 12 Q16 8 19 9 Q22 10 21 17',
    decide: 'M5 12 L10 17 L19 7',
    news: 'M4 5 H17 V19 H6 Q4 19 4 17 Z M17 9 H20 V17 Q20 19 18 19 M7 9 H14 M7 13 H14',
  };
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
      <path d={p[name]} />
    </svg>
  );
}
