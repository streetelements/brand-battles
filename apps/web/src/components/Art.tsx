/**
 * Original SVG artwork for Battling Brands. Fictional brands and fictional people only:
 * no real logos, trademarks or likenesses. Everything is vector, so the first route
 * ships no image downloads.
 */
import { useId } from 'react';
import { INDUSTRY_PROP, NamePlate, ProductProp, type PropKind } from './ProductArt';

/* ------------------------------------------------------------------ cans */

export type HeroObject = 'can' | 'bottle' | 'washer' | 'sneaker' | PropKind;
/** Original product art per industry. Never a company's real logo or packaging. */
export function heroObjectFor(industry: string): HeroObject {
  const i = industry.toLowerCase();
  const mapped = INDUSTRY_PROP[i];
  if (mapped) return mapped;
  if (i.includes('food') || i.includes('sauce')) return 'bottle';
  if (i.includes('laund') || i.includes('local services')) return 'washer';
  if (i.includes('footwear') || i.includes('shoe')) return 'sneaker';
  return 'can';
}
/** URL of a company's supplied logo for the hero art (real battles only). */
export function artLogo(s: { fictional?: boolean }, c: { logo?: { file?: string } }): string | undefined {
  return !s.fictional && c.logo?.file ? `${import.meta.env.BASE_URL}logos/${c.logo.file}` : undefined;
}
export function Can({ color, name, className, kind = 'can', logo }: { color: string; name: string; className?: string; kind?: HeroObject; logo?: string }) {
  if (kind !== 'can' && kind !== 'bottle' && kind !== 'washer' && kind !== 'sneaker') return <ProductProp kind={kind} color={color} name={name} className={className} logo={logo} />;
  if (logo) return (
    <svg viewBox="0 0 120 230" className={className} role="img" aria-label={`${name} ${kind === 'bottle' ? 'sauce bottle' : kind === 'washer' ? 'washing machine' : kind}, illustration, with the ${name} logo`}>
      <g aria-hidden="true"><LegacyArt kind={kind} color={color} name={name} /></g>
      <NamePlate name={name} color={color} logo={logo} />
    </svg>
  );
  return <LegacyArt kind={kind} color={color} name={name} className={className} />;
}
function LegacyArt({ color, name, className, kind }: { color: string; name: string; className?: string; kind: 'can' | 'bottle' | 'washer' | 'sneaker' }) {
  if (kind === 'bottle') return <SauceBottle color={color} name={name} className={className} />;
  if (kind === 'washer') return <Washer color={color} name={name} className={className} />;
  if (kind === 'sneaker') return <Sneaker color={color} name={name} className={className} />;
  const id = useId().replace(/:/g, '');
  const short = name.split(' ')[0]!.toUpperCase();
  return (
    <svg viewBox="0 0 120 230" className={className} role="img" aria-label={`${name} can, illustration`}>
      <defs>
        <linearGradient id={`body-${id}`} x1="0" x2="1">
          <stop offset="0" stopColor="#1a0a2b" />
          <stop offset="0.16" stopColor={color} />
          <stop offset="0.38" stopColor="#ffffff" stopOpacity="0.9" />
          <stop offset="0.52" stopColor={color} />
          <stop offset="1" stopColor="#0d0517" />
        </linearGradient>
        <linearGradient id={`metal-${id}`} x1="0" x2="1">
          <stop offset="0" stopColor="#5d5866" />
          <stop offset="0.45" stopColor="#f2f1f5" />
          <stop offset="1" stopColor="#4a4552" />
        </linearGradient>
        <radialGradient id={`glow-${id}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={color} stopOpacity="0.55" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="60" cy="120" rx="70" ry="110" fill={`url(#glow-${id})`} />
      <ellipse cx="60" cy="222" rx="48" ry="6" fill="#000" opacity="0.55" />
      <path d="M18 30 Q18 18 30 16 L90 16 Q102 18 102 30 L104 200 Q104 216 90 218 L30 218 Q16 216 16 200 Z" fill={`url(#body-${id})`} />
      <path d="M24 16 Q26 6 40 5 L80 5 Q94 6 96 16 Z" fill={`url(#metal-${id})`} />
      <rect x="16" y="196" width="88" height="8" fill={`url(#metal-${id})`} opacity="0.8" />
      <rect x="18" y="30" width="84" height="6" fill={`url(#metal-${id})`} opacity="0.7" />
      <g fill="#fff" opacity="0.5">{[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={30 + ((i * 37) % 60)} cy={50 + i * 24} r={1.6 + (i % 2)} />)}</g>
      <g transform="rotate(-90 60 118)">
        <text x="60" y="128" textAnchor="middle" fontFamily="Barlow, sans-serif" fontWeight="900" fontStyle="italic" fontSize="34" fill="#0b0412" opacity="0.9">{short}</text>
      </g>
      <path d="M30 60 L38 60 L34 180 L28 180 Z" fill="#fff" opacity="0.28" />
    </svg>
  );
}

function SauceBottle({ color, name, className }: { color: string; name: string; className?: string }) {
  const id = useId().replace(/:/g, '');
  const words = name.toUpperCase().split(' ');
  return (
    <svg viewBox="0 0 120 230" className={className} role="img" aria-label={`${name} hot sauce bottle, illustration`}>
      <defs>
        <linearGradient id={`sauce-${id}`} x1="0" x2="1">
          <stop offset="0" stopColor="#1a0a2b" /><stop offset="0.2" stopColor={color} /><stop offset="0.42" stopColor="#ffffff" stopOpacity="0.75" />
          <stop offset="0.55" stopColor={color} /><stop offset="1" stopColor="#0d0517" />
        </linearGradient>
        <radialGradient id={`sglow-${id}`} cx="0.5" cy="0.55" r="0.5"><stop offset="0" stopColor={color} stopOpacity="0.5" /><stop offset="1" stopColor={color} stopOpacity="0" /></radialGradient>
      </defs>
      <ellipse cx="60" cy="125" rx="66" ry="108" fill={`url(#sglow-${id})`} />
      <ellipse cx="60" cy="222" rx="36" ry="5" fill="#000" opacity="0.55" />
      <rect x="48" y="4" width="24" height="22" rx="4" fill="#0b0412" stroke={color} strokeWidth="2" />
      <path d="M50 26 L70 26 L72 70 Q94 84 94 112 L94 206 Q94 218 82 218 L38 218 Q26 218 26 206 L26 112 Q26 84 48 70 Z" fill={`url(#sauce-${id})`} />
      <rect x="30" y="122" width="60" height="70" rx="6" fill="#f5f2fa" opacity="0.94" />
      <path d="M60 132 Q70 146 64 156 Q72 152 70 142 Q80 156 70 170 Q60 178 50 170 Q42 160 52 148 Q52 156 58 156 Q52 144 60 132 Z" fill={color} />
      <text x="60" y="186" textAnchor="middle" fontFamily="Barlow, sans-serif" fontWeight="900" fontStyle="italic" fontSize={name.length > 11 ? 8 : name.length > 8 ? 9.5 : 12} fill="#0b0412">{words.join(' ')}</text>
      <path d="M36 92 L42 88 L40 200 L34 200 Z" fill="#fff" opacity="0.25" />
    </svg>
  );
}

function Sneaker({ color, name, className }: { color: string; name: string; className?: string }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 120 230" className={className} role="img" aria-label={`${name} sneaker, illustration`}>
      <defs>
        <linearGradient id={`up-${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" stopOpacity="0.85" /><stop offset="0.35" stopColor={color} /><stop offset="1" stopColor="#0d0517" /></linearGradient>
        <radialGradient id={`kglow-${id}`} cx="0.5" cy="0.55" r="0.5"><stop offset="0" stopColor={color} stopOpacity="0.5" /><stop offset="1" stopColor={color} stopOpacity="0" /></radialGradient>
      </defs>
      <ellipse cx="60" cy="128" rx="64" ry="80" fill={`url(#kglow-${id})`} />
      <ellipse cx="60" cy="170" rx="46" ry="6" fill="#000" opacity="0.55" />
      <g transform="translate(60 128) rotate(-16) scale(0.66) translate(-61 -110)">
        <path d="M-20 140 L-20 112 Q-18 96 0 92 L28 88 Q40 70 58 66 L78 64 Q90 64 92 76 L96 104 Q130 108 140 124 L140 140 Z" fill={`url(#up-${id})`} />
        <path d="M-24 140 L144 140 Q146 152 134 154 L-14 154 Q-26 152 -24 140 Z" fill="#f5f2fa" />
        <path d="M-24 150 L144 150" stroke="#1a0a2b" strokeWidth="3" opacity="0.5" />
        <g stroke="#f5f2fa" strokeWidth="3" strokeLinecap="round" opacity="0.9">{[0, 1, 2, 3].map((i) => <line key={i} x1={34 + i * 12} y1={86 - i * 3} x2={44 + i * 12} y2={96 - i * 3} />)}</g>
        <circle cx="96" cy="120" r="7" fill="#f5f2fa" opacity="0.85" />
        <text x="40" y="128" textAnchor="middle" fontFamily="Barlow, sans-serif" fontWeight="900" fontStyle="italic" fontSize={name.length > 8 ? 13 : 17} fill="#0b0412" opacity="0.9">{name.toUpperCase()}</text>
      </g>
    </svg>
  );
}

function Washer({ color, name, className }: { color: string; name: string; className?: string }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 120 230" className={className} role="img" aria-label={`${name} washing machine, illustration`}>
      <defs>
        <linearGradient id={`wbody-${id}`} x1="0" x2="1"><stop offset="0" stopColor="#3a3346" /><stop offset="0.45" stopColor="#f2f1f5" /><stop offset="1" stopColor="#4a4552" /></linearGradient>
        <radialGradient id={`wdoor-${id}`} cx="0.42" cy="0.4" r="0.6"><stop offset="0" stopColor="#ffffff" stopOpacity="0.8" /><stop offset="0.35" stopColor={color} /><stop offset="1" stopColor="#0d0517" /></radialGradient>
        <radialGradient id={`wglow-${id}`} cx="0.5" cy="0.55" r="0.5"><stop offset="0" stopColor={color} stopOpacity="0.5" /><stop offset="1" stopColor={color} stopOpacity="0" /></radialGradient>
      </defs>
      <ellipse cx="60" cy="130" rx="70" ry="100" fill={`url(#wglow-${id})`} />
      <ellipse cx="60" cy="222" rx="50" ry="6" fill="#000" opacity="0.55" />
      <rect x="10" y="54" width="100" height="164" rx="10" fill={`url(#wbody-${id})`} />
      <rect x="10" y="54" width="100" height="30" rx="10" fill={color} />
      <text x="60" y="75" textAnchor="middle" fontFamily="Barlow, sans-serif" fontWeight="900" fontStyle="italic" fontSize={name.length > 10 ? 11 : 14} fill="#0b0412">{name.toUpperCase()}</text>
      <circle cx="60" cy="146" r="42" fill="#1a0a2b" />
      <circle cx="60" cy="146" r="35" fill={`url(#wdoor-${id})`} />
      <path d="M36 152 Q48 140 60 152 Q72 164 84 152 L84 170 Q60 186 36 170 Z" fill="#fff" opacity="0.28" />
      <circle cx="60" cy="146" r="35" fill="none" stroke="#f5f2fa" strokeOpacity="0.6" strokeWidth="2" />
      <rect x="20" y="200" width="80" height="6" rx="3" fill="#0b0412" opacity="0.35" />
    </svg>
  );
}

/* ------------------------------------------------------------------ people */

export interface BustSpec {
  skin: string;
  hair: 'fade' | 'afro' | 'locs' | 'long' | 'bun' | 'curly' | 'bald' | 'hijab' | 'braids' | 'wavy' | 'buzz' | 'silver';
  hairColor: string;
  suit: string;
  shirt: string;
  glasses?: boolean;
  beard?: boolean;
  earring?: boolean;
}

/** Fictional executive presets. Diverse by design; none depicts a real person. */
export const AVATARS: Record<string, BustSpec> = {
  a1: { skin: '#5A3825', hair: 'fade', hairColor: '#120a08', suit: '#1c0b30', shirt: '#EC00C9', beard: true },
  a2: { skin: '#7B4A2E', hair: 'locs', hairColor: '#1a0f0a', suit: '#2B1146', shirt: '#F5F2FA', earring: true },
  a3: { skin: '#4A2C1D', hair: 'afro', hairColor: '#0f0806', suit: '#200A35', shirt: '#7928CA' },
  a4: { skin: '#9C6644', hair: 'braids', hairColor: '#160d08', suit: '#1c0b30', shirt: '#C7C6CE', earring: true },
  a5: { skin: '#6B4028', hair: 'bald', hairColor: '#111', suit: '#2B1146', shirt: '#EC00C9', glasses: true, beard: true },
  a6: { skin: '#C68B59', hair: 'hijab', hairColor: '#7928CA', suit: '#1c0b30', shirt: '#F5F2FA' },
  a7: { skin: '#E0AC80', hair: 'wavy', hairColor: '#3b2416', suit: '#200A35', shirt: '#A86BEB' },
  a8: { skin: '#8A5534', hair: 'curly', hairColor: '#1d120c', suit: '#2B1146', shirt: '#EC00C9' },
  a9: { skin: '#F1C7A1', hair: 'long', hairColor: '#d9b26b', suit: '#1c0b30', shirt: '#F5F2FA' },
  a10: { skin: '#B07A52', hair: 'silver', hairColor: '#cfcbd6', suit: '#200A35', shirt: '#7928CA', glasses: true, beard: true },
  a11: { skin: '#D9A27A', hair: 'bun', hairColor: '#120c0a', suit: '#2B1146', shirt: '#C7C6CE', glasses: true },
  a12: { skin: '#3E2418', hair: 'buzz', hairColor: '#0c0705', suit: '#1c0b30', shirt: '#A86BEB', glasses: true },
};
export const AVATAR_IDS = Object.keys(AVATARS);

function Hair({ s, back }: { s: BustSpec; back: boolean }) {
  const c = s.hairColor;
  if (back) {
    switch (s.hair) {
      case 'long': return <path d="M18 30 Q16 14 32 12 Q48 14 46 30 L48 50 L16 50 Z" fill={c} />;
      case 'locs': return <g fill={c}>{[18, 22, 26, 38, 42, 46].map((x) => <rect key={x} x={x - 2} y="24" width="4" height="24" rx="2" />)}</g>;
      case 'braids': return <g fill={c}><rect x="15" y="24" width="5" height="26" rx="2.5" /><rect x="44" y="24" width="5" height="26" rx="2.5" /></g>;
      case 'hijab': return <path d="M14 34 Q12 10 32 9 Q52 10 50 34 L54 54 L10 54 Z" fill={c} />;
      case 'curly': return <g fill={c}>{[[20, 22], [44, 22], [18, 30], [46, 30]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="6" />)}</g>;
      default: return null;
    }
  }
  switch (s.hair) {
    case 'fade': return <path d="M20 22 Q20 11 32 11 Q44 11 44 22 L43 19 Q32 15 21 19 Z" fill={c} />;
    case 'buzz': return <path d="M20.5 22 Q21 12 32 12 Q43 12 43.5 22 Q32 17 20.5 22 Z" fill={c} />;
    case 'afro': return <path d="M14 26 Q10 6 32 5 Q54 6 50 26 Q46 16 32 17 Q18 16 14 26 Z" fill={c} />;
    case 'locs': return <path d="M18 24 Q18 9 32 9 Q46 9 46 24 Q40 15 32 16 Q24 15 18 24 Z" fill={c} />;
    case 'long': return <path d="M19 26 Q19 10 32 10 Q45 10 45 26 Q38 14 27 18 Q22 20 19 26 Z" fill={c} />;
    case 'bun': return <g fill={c}><circle cx="32" cy="7" r="5.5" /><path d="M20 22 Q20 10 32 10 Q44 10 44 22 Q32 14 20 22 Z" /></g>;
    case 'curly': return <g fill={c}>{[[22, 15], [28, 11], [36, 11], [42, 15], [32, 9]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="5.5" />)}</g>;
    case 'braids': return <path d="M19 23 Q19 9 32 9 Q45 9 45 23 Q32 13 19 23 Z" fill={c} />;
    case 'wavy': return <path d="M19 24 Q18 9 33 10 Q46 11 45 22 Q40 14 34 17 Q28 13 24 18 Q21 20 19 24 Z" fill={c} />;
    case 'silver': return <path d="M20 22 Q21 11 32 11 Q43 11 44 22 Q40 16 32 16 Q24 16 20 22 Z" fill={c} />;
    case 'hijab': return <path d="M18 30 Q17 12 32 12 Q47 12 46 30 Q44 18 32 18 Q20 18 18 30 Z" fill={c} opacity="0.95" />;
    case 'bald': return <ellipse cx="27" cy="15" rx="4" ry="2" fill="#fff" opacity="0.18" />;
  }
}

/** Illustrated head-and-shoulders bust on a glowing tile. */
export function Bust({ spec, label, ring = '#EC00C9', tile = true }: { spec: BustSpec; label: string; ring?: string; tile?: boolean }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 64 64" role={label ? 'img' : undefined} aria-label={label || undefined} aria-hidden={label ? undefined : true} className="bust">
      <defs>
        <radialGradient id={`bg-${id}`} cx="0.5" cy="0.35" r="0.75">
          <stop offset="0" stopColor="#7928CA" />
          <stop offset="0.6" stopColor="#2B1146" />
          <stop offset="1" stopColor="#120620" />
        </radialGradient>
        <clipPath id={`clip-${id}`}><rect width="64" height="64" rx="12" /></clipPath>
      </defs>
      <g clipPath={`url(#clip-${id})`}>
        {tile && <rect width="64" height="64" fill={`url(#bg-${id})`} />}
        {tile && <path d="M0 64 L0 50 Q32 40 64 50 L64 64 Z" fill={ring} opacity="0.25" />}
        <Hair s={spec} back />
        <path d="M8 64 Q9 46 22 43 L32 50 L42 43 Q55 46 56 64 Z" fill={spec.suit} />
        <path d="M27 44 L32 52 L37 44 L35 64 L29 64 Z" fill={spec.shirt} />
        <path d="M22 43 L28 64 L22 64 L14 52 Z M42 43 L36 64 L42 64 L50 52 Z" fill="#000" opacity="0.25" />
        <rect x="28" y="34" width="8" height="11" rx="3" fill={spec.skin} />
        <ellipse cx="32" cy="25" rx="11.5" ry="13.5" fill={spec.skin} />
        <ellipse cx="20.5" cy="26" rx="2" ry="3" fill={spec.skin} />
        <ellipse cx="43.5" cy="26" rx="2" ry="3" fill={spec.skin} />
        {spec.earring && <circle cx="20.5" cy="30" r="1.2" fill="#F5F2FA" />}
        <Hair s={spec} back={false} />
        <g fill="#140a12">
          <ellipse cx="27.5" cy="25.5" rx="1.3" ry="1.5" />
          <ellipse cx="36.5" cy="25.5" rx="1.3" ry="1.5" />
        </g>
        <path d="M25 22 Q27.5 20.6 30 22 M34 22 Q36.5 20.6 39 22" stroke="#140a12" strokeWidth="1" fill="none" strokeLinecap="round" opacity="0.8" />
        <path d="M29 32.5 Q32 34.5 35 32.5" stroke="#3a1a14" strokeWidth="1.1" fill="none" strokeLinecap="round" />
        {spec.beard && <path d="M21.5 28 Q22 39 32 39.5 Q42 39 42.5 28 Q40 35 32 35.5 Q24 35 21.5 28 Z" fill={spec.hairColor} opacity="0.92" />}
        {spec.glasses && <g fill="none" stroke="#F5F2FA" strokeWidth="0.9" opacity="0.9"><rect x="23.5" y="22.8" width="7.5" height="5.4" rx="2" /><rect x="33" y="22.8" width="7.5" height="5.4" rx="2" /><path d="M31 25 L33 25" /></g>}
      </g>
      {tile && <rect x="0.5" y="0.5" width="63" height="63" rx="11.5" fill="none" stroke={ring} strokeOpacity="0.8" />}
    </svg>
  );
}

export function Avatar({ id, label }: { id: string; label?: string }) {
  const spec = AVATARS[id] ?? AVATARS.a1!;
  return <Bust spec={spec} label={label ?? `Executive avatar ${AVATAR_IDS.indexOf(id) + 1} (fictional)`} />;
}

const ADVISOR_SPECS: Record<string, BustSpec> = {
  cfo: { skin: '#5A3825', hair: 'bun', hairColor: '#120a08', suit: '#1c0b30', shirt: '#C7C6CE', glasses: true, earring: true },
  cmo: { skin: '#E0AC80', hair: 'wavy', hairColor: '#4a2a17', suit: '#2B1146', shirt: '#EC00C9' },
  coo: { skin: '#B07A52', hair: 'long', hairColor: '#1d120c', suit: '#200A35', shirt: '#A86BEB', earring: true },
  legal: { skin: '#4A2C1D', hair: 'silver', hairColor: '#d8d4de', suit: '#1c0b30', shirt: '#F5F2FA', beard: true, glasses: true },
  innovation: { skin: '#6B4028', hair: 'locs', hairColor: '#160d08', suit: '#2B1146', shirt: '#7928CA' },
};
const ADVISOR_RING: Record<string, string> = { cfo: '#A86BEB', cmo: '#EC00C9', coo: '#C7C6CE', legal: '#7928CA', innovation: '#4BE38A' };
export function AdvisorPortrait({ role, name }: { role: string; name: string }) {
  return <Bust spec={ADVISOR_SPECS[role] ?? ADVISOR_SPECS.cfo!} ring={ADVISOR_RING[role]} label={`${name}, fictional advisor`} />;
}

/* ------------------------------------------------------------------ ornaments */

export function Crown({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 28" className={className} aria-hidden="true">
      <path d="M4 26 L8 6 L22 16 L32 2 L42 16 L56 6 L60 26 Z" fill="none" stroke="#EC00C9" strokeWidth="3" strokeLinejoin="round" />
      <path d="M20 26 L32 14 L44 26" fill="none" stroke="#EC00C9" strokeWidth="2.5" strokeLinejoin="round" />
    </svg>
  );
}

export function Laurel({ side, className }: { side: 'left' | 'right'; className?: string }) {
  const leaves = Array.from({ length: 7 }, (_, i) => i);
  return (
    <svg viewBox="0 0 60 140" className={className} aria-hidden="true" style={side === 'right' ? { transform: 'scaleX(-1)' } : undefined}>
      <path d="M48 134 Q8 100 18 10" fill="none" stroke="#7928CA" strokeWidth="3" strokeLinecap="round" />
      {leaves.map((i) => {
        const t = i / 6;
        const y = 120 - t * 104;
        const x = 40 - Math.sin(t * 2.6) * 22;
        return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${-30 - t * 25})`}>
            <path d="M0 0 Q10 -10 22 -4 Q10 4 0 0 Z" fill="#A86BEB" opacity={0.65 + t * 0.3} />
            <path d="M0 0 Q-12 -6 -18 -18 Q-6 -14 0 0 Z" fill="#7928CA" opacity={0.7} />
          </g>
        );
      })}
    </svg>
  );
}

/** Title lockup used across hero sections: crown, laurels, two-tone display title. */
export function HeroTitle({ line1, line2, sub, kicker, level = 1, id }: { line1: string; line2?: string; sub?: string; kicker?: string; level?: 1 | 2; id?: string }) {
  const H = level === 1 ? 'h1' : 'h2';
  return (
    <div className="hero-title">
      <Crown className="hero-crown" />
      <div className="hero-title-row">
        <Laurel side="left" className="laurel" />
        <div>
          {kicker && <p className="kicker">{kicker}</p>}
          <H id={id} className="display title-2tone">
            <span className="l1">{line1}</span>
            {line2 && <span className="l2">{line2}</span>}
          </H>
        </div>
        <Laurel side="right" className="laurel" />
      </div>
      {sub && <p className="hero-sub">{sub}</p>}
    </div>
  );
}

/** Stadium backdrop: light beams, tiers of screens, crowd silhouettes and a glowing stage. */
export function ArenaBackdrop({ variant = 'full' }: { variant?: 'full' | 'short' }) {
  const id = useId().replace(/:/g, '');
  const crowd = Array.from({ length: 64 }, (_, i) => i);
  return (
    <svg className={`arena-svg arena-${variant}`} viewBox="0 0 1600 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <radialGradient id={`sky-${id}`} cx="0.5" cy="0.15" r="0.9">
          <stop offset="0" stopColor="#4a0f6e" />
          <stop offset="0.45" stopColor="#1e0733" />
          <stop offset="1" stopColor="#090510" />
        </radialGradient>
        <linearGradient id={`beam-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F5F2FA" stopOpacity="0.55" />
          <stop offset="1" stopColor="#EC00C9" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`stage-${id}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#EC00C9" stopOpacity="0.55" />
          <stop offset="1" stopColor="#EC00C9" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`fade-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.55" stopColor="#090510" stopOpacity="0" />
          <stop offset="1" stopColor="#090510" stopOpacity="1" />
        </linearGradient>
      </defs>
      <rect width="1600" height="600" fill={`url(#sky-${id})`} />
      <g className="beams">
        <path d="M120 0 L170 0 L560 600 L330 600 Z" fill={`url(#beam-${id})`} opacity="0.35" />
        <path d="M1480 0 L1430 0 L1040 600 L1270 600 Z" fill={`url(#beam-${id})`} opacity="0.35" />
        <path d="M420 0 L450 0 L700 600 L560 600 Z" fill={`url(#beam-${id})`} opacity="0.22" />
        <path d="M1180 0 L1150 0 L900 600 L1040 600 Z" fill={`url(#beam-${id})`} opacity="0.22" />
      </g>
      {[100, 140, 1460, 1500, 430, 1170].map((x, i) => <circle key={x} cx={x} cy={i < 4 ? 30 : 18} r="7" fill="#F5F2FA" opacity="0.9" />)}
      <g opacity="0.85">
        <path d="M0 210 L360 170 L360 330 L0 360 Z" fill="#1a0830" />
        <path d="M1600 210 L1240 170 L1240 330 L1600 360 Z" fill="#1a0830" />
        {Array.from({ length: 9 }, (_, i) => (
          <g key={i}>
            <rect x={20 + i * 38} y={210 - i * 4} width="28" height="16" rx="2" fill="#EC00C9" opacity={0.25 + (i % 3) * 0.15} />
            <rect x={1552 - i * 38} y={210 - i * 4} width="28" height="16" rx="2" fill="#7928CA" opacity={0.3 + (i % 3) * 0.15} />
          </g>
        ))}
      </g>
      <g fill="#0d0418">
        {crowd.map((i) => {
          const x = i * 25 + (i % 2) * 6;
          const y = 360 + Math.abs(Math.sin(i * 1.7)) * 18 + (x > 520 && x < 1080 ? 70 : 0);
          return <g key={i}><circle cx={x} cy={y} r="9" /><rect x={x - 11} y={y + 7} width="22" height="40" rx="9" /></g>;
        })}
      </g>
      <ellipse cx="800" cy="520" rx="420" ry="70" fill={`url(#stage-${id})`} />
      <ellipse cx="800" cy="520" rx="300" ry="42" fill="none" stroke="#EC00C9" strokeWidth="3" opacity="0.7" />
      <ellipse cx="800" cy="520" rx="210" ry="28" fill="none" stroke="#F5F2FA" strokeWidth="2" opacity="0.5" strokeDasharray="10 12" />
      <rect width="1600" height="600" fill={`url(#fade-${id})`} />
    </svg>
  );
}

/* ------------------------------------------------------------------ icons */

const ICONS: Record<string, string> = {
  home: 'M4 11 L12 4 L20 11 V20 H14 V14 H10 V20 H4 Z',
  play: 'M7 4 L19 12 L7 20 Z',
  hq: 'M4 20 V8 L12 4 L20 8 V20 Z M9 20 V13 H15 V20',
  profile: 'M12 12 A4 4 0 1 0 12 4 A4 4 0 1 0 12 12 Z M4 20 Q12 12 20 20',
  brief: 'M6 3 H15 L19 7 V21 H6 Z M9 11 H16 M9 15 H16',
  room: 'M3 18 Q3 10 9 10 Q15 10 15 18 M14 12 Q16 8 19 9 Q22 10 21 17',
  decide: 'M5 12 L10 17 L19 7',
  news: 'M4 5 H17 V19 H6 Q4 19 4 17 Z M17 9 H20 V17 Q20 19 18 19 M7 9 H14 M7 13 H14',
  gamepad: 'M6 8 H18 Q22 8 22 13 Q22 18 18 17 L15 14 H9 L6 17 Q2 18 2 13 Q2 8 6 8 Z M7 11 V14 M5.5 12.5 H8.5 M16 11.5 H16.01 M18 13.5 H18.01',
  hourglass: 'M6 3 H18 M6 21 H18 M7 3 Q7 9 12 12 Q17 9 17 3 M7 21 Q7 15 12 12 Q17 15 17 21',
  person: 'M12 11 A4 4 0 1 0 12 3 A4 4 0 1 0 12 11 Z M4 21 Q4 14 12 14 Q20 14 20 21',
  bolt: 'M13 2 L4 14 H11 L10 22 L20 9 H13 Z',
  cap: 'M2 9 L12 4 L22 9 L12 14 Z M6 11 V16 Q12 20 18 16 V11 M22 9 V15',
  calendar: 'M4 6 H20 V20 H4 Z M4 10 H20 M8 3 V7 M16 3 V7 M8 14 H10 M12 14 H14 M16 14 H18',
  pulse: 'M3 12 H7 L9 6 L13 18 L15 12 H21',
  shield: 'M12 3 L20 6 V12 Q20 18 12 21 Q4 18 4 12 V6 Z',
  target: 'M12 21 A9 9 0 1 0 12 3 A9 9 0 1 0 12 21 Z M12 16 A4 4 0 1 0 12 8 A4 4 0 1 0 12 16 Z M12 12 H12.01',
  chart: 'M4 20 V10 M10 20 V4 M16 20 V13 M3 20 H21',
  trend: 'M3 17 L9 11 L13 15 L21 7 M15 7 H21 V13',
  heart: 'M12 20 Q3 14 3 8.5 Q3 4 7.5 4 Q10.5 4 12 7 Q13.5 4 16.5 4 Q21 4 21 8.5 Q21 14 12 20 Z',
  tag: 'M3 12 L12 3 H20 V11 L11 20 Z M16 7 H16.01',
  megaphone: 'M3 10 V14 H6 L14 19 V5 L6 10 Z M17 9 Q19 12 17 15',
  truck: 'M2 6 H14 V16 H2 Z M14 10 H19 L22 13 V16 H14 M6 19 A2 2 0 1 0 6 15 A2 2 0 1 0 6 19 M18 19 A2 2 0 1 0 18 15 A2 2 0 1 0 18 19',
  piggy: 'M5 11 Q5 6 11 6 H14 Q19 6 20 10 L22 10 V13 L20 14 Q19 17 16 18 V20 H13 V18 H10 V20 H7 V17 Q5 15 5 11 Z M15 9.5 H15.01',
  flask: 'M9 3 H15 M10 3 V9 L4 19 Q3.5 21 6 21 H18 Q20.5 21 20 19 L14 9 V3',
  factory: 'M3 21 V10 L9 13 V10 L15 13 V6 H20 V21 Z M7 17 H9 M12 17 H14 M17 17 H18',
  star: 'M12 3 L14.6 9 L21 9.4 L16 13.6 L17.6 20 L12 16.5 L6.4 20 L8 13.6 L3 9.4 L9.4 9 Z',
  trophy: 'M8 4 H16 V10 Q16 14 12 14 Q8 14 8 10 Z M8 6 H4 Q4 10 8 10 M16 6 H20 Q20 10 16 10 M12 14 V18 M8 20 H16',
  crown: 'M4 18 L5 8 L9.5 12 L12 6 L14.5 12 L19 8 L20 18 Z M4 21 H20',
  users: 'M9 11 A3.5 3.5 0 1 0 9 4 A3.5 3.5 0 1 0 9 11 Z M2 20 Q2 14 9 14 Q16 14 16 20 M16 4.5 A3.5 3.5 0 0 1 16 11 M18 14 Q22 15 22 20',
  search: 'M10.5 17 A6.5 6.5 0 1 0 10.5 4 A6.5 6.5 0 1 0 10.5 17 Z M15.5 15.5 L21 21',
  arrow: 'M5 12 H19 M13 6 L19 12 L13 18',
  sound: 'M4 9 H8 L13 5 V19 L8 15 H4 Z M16 9 Q18 12 16 15 M18.5 6.5 Q22.5 12 18.5 17.5',
  mute: 'M4 9 H8 L13 5 V19 L8 15 H4 Z M16 9 L21 15 M21 9 L16 15',
  check: 'M5 12 L10 17 L19 7',
  globe: 'M12 21 A9 9 0 1 0 12 3 A9 9 0 1 0 12 21 Z M3 12 H21 M12 3 Q16 8 16 12 Q16 16 12 21 Q8 16 8 12 Q8 8 12 3',
  scales: 'M12 4 V20 M6 20 H18 M5 8 H19 M5 8 L2 14 H8 Z M19 8 L16 14 H22 Z',
  book: 'M4 5 Q8 3 12 5 V20 Q8 18 4 20 Z M12 5 Q16 3 20 5 V20 Q16 18 12 20',
  recycle: 'M7 10 L4 15 H10 M17 14 L20 9 H14 M9 5 L12 3 L15 5',
};
export type IconName = keyof typeof ICONS;

export function Icon({ name, className }: { name: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className ?? 'icon'} fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
      <path d={ICONS[name] ?? ICONS.star} />
    </svg>
  );
}

/** Icon for a strategy, chosen from its first matching tag. */
export function tagIcon(tags: string[]): string {
  const map: [string, string][] = [['price', 'tag'], ['marketing', 'megaphone'], ['distribution', 'truck'], ['capacity', 'factory'], ['innovation', 'flask'],
    ['trust', 'shield'], ['quality', 'shield'], ['loyalty', 'heart'], ['conserve', 'piggy'], ['efficiency', 'piggy'], ['brand', 'star']];
  for (const [t, i] of map) if (tags.includes(t)) return i;
  return 'target';
}

/**
 * Real-company logo slot. Renders the owner-supplied file from /public/logos when the scenario
 * names one; otherwise renders nothing, so the company name in text is the identifier.
 * Logos are not redrawn in code.
 */
export function CompanyLogo({ logo, name, height = 40 }: { logo?: { file?: string; rights: string }; name: string; height?: number }) {
  if (!logo?.file) return null;
  return <img src={`${import.meta.env.BASE_URL}logos/${logo.file}`} alt={`${name} logo`} style={{ height, width: 'auto' }} />;
}
