/**
 * Original product illustrations, one per kind of business, so each side of a battle
 * stands on something related to what it sells. Generic objects only: never a real
 * logo, packaging, livery or product design. The company name is typeset on a plate.
 */
import { useId, type ReactElement } from 'react';
import type { PropKind } from './productMap';
export { INDUSTRY_PROP, type PropKind } from './productMap';


export const PROP_LABEL: Record<PropKind, string> = {
  plane: 'airliner', car: 'car', racecar: 'race car', motorcycle: 'motorcycle', ship: 'cruise ship', rocket: 'rocket',
  parcel: 'parcel', deliverybag: 'delivery bag', 'phone-grid': 'phone with apps', 'phone-pin': 'phone with a map pin',
  'phone-heart': 'phone with a heart', 'phone-play': 'phone with a video', 'phone-pay': 'phone with a payment',
  tv: 'television', clapper: 'film clapperboard', 'laptop-chat': 'laptop with a chat', browser: 'browser window',
  desktop: 'desktop computer', server: 'computer cabinet', controller: 'game controller', burger: 'burger', sub: 'sub sandwich',
  bucket: 'chicken bucket', drumstick: 'chicken wings basket', pizza: 'pizza slice', taco: 'taco', coffee: 'coffee cup',
  pint: 'ice cream pint', chocolate: 'chocolate bar', cereal: 'cereal box', beerbottle: 'beer bottle', bag: 'shopping bag',
  hanger: 'dress on a hanger', jeans: 'jeans', jacket: 'outdoor jacket', glasses: 'eyeglasses', smartglasses: 'smart glasses',
  lipstick: 'lipstick', guitar: 'electric guitar', record: 'vinyl record', newspaper: 'newspaper', football: 'football',
  belt: 'championship belt', hotel: 'hotel building', house: 'house', pillbottle: 'pharmacy bottle', vial: 'vaccine vial',
  ferris: 'ferris wheel', blocks: 'toy blocks', comic: 'comic book', helmet: 'racing helmet',
  gavel: 'auction gavel', diamond: 'diamond', rumbottle: 'rum bottle', yogurt: 'yogurt cup', office: 'office tower',
  dice: 'pair of dice', coin: 'digital coin', actioncam: 'action camera',
};

const L = '#f5f2fa';
const D = '#1a0a2b';
const K = '#0b0412';

type Draw = (b: string, m: string, c: string) => ReactElement;

const phone = (screen: (c: string) => ReactElement): Draw => (b, _m, c) => (
  <g>
    <rect x="30" y="34" width="60" height="148" rx="12" fill={b} />
    <rect x="35" y="44" width="50" height="128" rx="5" fill={D} />
    <rect x="52" y="38" width="16" height="3" rx="1.5" fill={K} />
    {screen(c)}
  </g>
);

const SHAPES: Record<PropKind, Draw> = {
  plane: (b, m) => (
    <g>
      <path d="M56 140 L8 162 L8 172 L56 160 Z M64 140 L112 162 L112 172 L64 160 Z" fill={b} />
      <path d="M57 186 L38 198 L38 204 L58 199 Z M63 186 L82 198 L82 204 L62 199 Z" fill={b} />
      <path d="M60 30 Q68 34 68 54 L68 186 Q68 206 60 210 Q52 206 52 186 L52 54 Q52 34 60 30 Z" fill={m} />
      <rect x="28" y="158" width="8" height="16" rx="3" fill={D} /><rect x="84" y="158" width="8" height="16" rx="3" fill={D} />
      <path d="M55 46 Q60 40 65 46 L65 52 L55 52 Z" fill={D} />
    </g>
  ),
  car: (b, m) => (
    <g>
      <path d="M6 150 Q6 132 22 128 L36 104 Q42 96 54 96 L78 96 Q90 96 96 106 L106 126 Q114 130 114 146 L114 158 Q114 164 108 164 L12 164 Q6 164 6 158 Z" fill={b} />
      <path d="M40 108 Q44 102 52 102 L58 102 L58 126 L32 126 Z M64 102 L78 102 Q86 102 90 110 L96 126 L64 126 Z" fill={D} opacity="0.85" />
      <rect x="8" y="140" width="10" height="6" rx="2" fill={L} /><rect x="104" y="140" width="8" height="6" rx="2" fill="#ff5470" />
      {[30, 90].map((x) => <g key={x}><circle cx={x} cy="164" r="15" fill={K} /><circle cx={x} cy="164" r="7" fill={m} /></g>)}
    </g>
  ),
  racecar: (b, m) => (
    <g>
      <rect x="22" y="36" width="76" height="12" rx="3" fill={b} />
      <path d="M54 48 L66 48 L72 110 L74 170 L46 170 L48 110 Z" fill={b} />
      <path d="M40 112 L80 112 L82 168 L38 168 Z" fill={b} />
      <ellipse cx="60" cy="124" rx="7" ry="10" fill={D} /><circle cx="60" cy="122" r="5" fill={m} />
      <rect x="28" y="176" width="64" height="14" rx="3" fill={b} /><rect x="56" y="168" width="8" height="10" fill={D} />
      {[[26, 62], [94, 62], [24, 150], [96, 150]].map(([x, y]) => <rect key={`${x}${y}`} x={x! - 10} y={y! - 14} width="20" height="30" rx="6" fill={K} />)}
    </g>
  ),
  motorcycle: (b, m) => (
    <g>
      {[28, 94].map((x) => <g key={x}><circle cx={x} cy="150" r="22" fill="none" stroke={K} strokeWidth="8" /><circle cx={x} cy="150" r="6" fill={m} /></g>)}
      <path d="M28 150 L50 118 L84 118 L94 150" fill="none" stroke={m} strokeWidth="5" />
      <path d="M46 104 Q62 94 80 104 L86 118 L48 120 Z" fill={b} />
      <path d="M50 118 Q44 108 30 110 L26 118 Z" fill={K} />
      <rect x="58" y="120" width="22" height="18" rx="4" fill={m} />
      <path d="M82 104 L90 84 L100 82" fill="none" stroke={K} strokeWidth="5" strokeLinecap="round" />
    </g>
  ),
  ship: (b, m) => (
    <g>
      <path d="M4 140 L116 140 L104 172 Q60 180 16 172 Z" fill={b} />
      <rect x="20" y="118" width="84" height="22" rx="3" fill={L} />
      <rect x="30" y="100" width="66" height="18" rx="3" fill={L} opacity="0.9" />
      <rect x="44" y="84" width="40" height="16" rx="3" fill={L} opacity="0.8" />
      <rect x="70" y="62" width="14" height="22" rx="2" fill={b} />
      <g fill={D}>{[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => <rect key={i} x={24 + i * 9} y="126" width="5" height="5" rx="1" />)}{[0, 1, 2, 3, 4, 5].map((i) => <rect key={`u${i}`} x={36 + i * 10} y="106" width="5" height="5" rx="1" />)}</g>
      <path d="M0 180 Q15 174 30 180 T60 180 T90 180 T120 180" fill="none" stroke={m} strokeWidth="3" />
    </g>
  ),
  rocket: (b, m) => (
    <g>
      <path d="M60 22 Q82 50 80 110 L80 176 L40 176 L40 110 Q38 50 60 22 Z" fill={m} />
      <path d="M60 22 Q72 36 76 54 L44 54 Q48 36 60 22 Z" fill={b} />
      <path d="M40 140 L20 176 L20 190 L40 182 Z M80 140 L100 176 L100 190 L80 182 Z" fill={b} />
      <circle cx="60" cy="88" r="10" fill={D} stroke={b} strokeWidth="3" />
      <rect x="40" y="120" width="40" height="8" fill={b} opacity="0.8" />
      <path d="M46 182 L74 182 L68 206 Q60 218 52 206 Z" fill="#ffb347" opacity="0.9" />
    </g>
  ),
  parcel: (b, m) => (
    <g>
      <path d="M60 60 L108 82 L108 162 L60 186 L12 162 L12 82 Z" fill={b} />
      <path d="M60 60 L108 82 L60 104 L12 82 Z" fill={L} opacity="0.35" />
      <path d="M60 104 L60 186" stroke={D} strokeWidth="2" opacity="0.5" />
      <path d="M36 71 L84 93 L84 114 L76 110 L76 97 L28 75 Z" fill={m} />
      <rect x="20" y="130" width="28" height="18" rx="2" fill={L} transform="skewY(24) translate(0 -24)" opacity="0.9" />
    </g>
  ),
  deliverybag: (b, m) => (
    <g>
      <path d="M42 70 Q42 50 60 50 Q78 50 78 70" fill="none" stroke={K} strokeWidth="6" />
      <rect x="16" y="70" width="88" height="110" rx="10" fill={b} />
      <rect x="16" y="70" width="88" height="22" rx="10" fill={m} opacity="0.6" />
      <path d="M40 130 L80 130 M60 110 L60 150" stroke={L} strokeWidth="8" strokeLinecap="round" opacity="0.85" />
    </g>
  ),
  'phone-grid': phone((c) => <g>{[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => <rect key={i} x={40 + (i % 3) * 14} y={56 + Math.floor(i / 3) * 16} width="10" height="10" rx="3" fill={i % 2 ? c : L} opacity="0.9" />)}<rect x="40" y="112" width="38" height="40" rx="4" fill={c} opacity="0.45" /></g>),
  'phone-pin': phone((c) => <g><path d="M38 70 L82 90 M38 130 L82 100 M50 48 L56 170" stroke={L} strokeWidth="2" opacity="0.3" /><path d="M60 82 Q74 82 74 96 Q74 108 60 124 Q46 108 46 96 Q46 82 60 82 Z" fill={c} /><circle cx="60" cy="96" r="5" fill={L} /><rect x="40" y="146" width="40" height="16" rx="5" fill={L} opacity="0.9" /></g>),
  'phone-heart': phone((c) => <g><path d="M60 128 Q36 110 38 92 Q40 78 52 80 Q58 81 60 88 Q62 81 68 80 Q80 78 82 92 Q84 110 60 128 Z" fill={c} /><circle cx="46" cy="150" r="7" fill={L} opacity="0.85" /><circle cx="74" cy="150" r="7" fill={c} opacity="0.85" /></g>),
  'phone-play': phone((c) => <g><rect x="38" y="60" width="44" height="72" rx="4" fill={c} opacity="0.5" /><path d="M54 84 L70 96 L54 108 Z" fill={L} /><circle cx="76" cy="146" r="5" fill={L} /><circle cx="76" cy="160" r="5" fill={L} opacity="0.7" /></g>),
  'phone-pay': phone((c) => <g><rect x="38" y="62" width="44" height="28" rx="4" fill={c} /><rect x="42" y="78" width="16" height="4" rx="2" fill={L} opacity="0.8" /><circle cx="60" cy="124" r="16" fill="none" stroke={c} strokeWidth="4" /><path d="M52 124 L58 130 L69 117" fill="none" stroke={L} strokeWidth="4" strokeLinecap="round" /></g>),
  tv: (b, m, c) => (
    <g>
      <path d="M44 56 L58 74 M76 56 L62 74" stroke={m} strokeWidth="3" strokeLinecap="round" />
      <rect x="6" y="74" width="108" height="84" rx="8" fill={b} />
      <rect x="13" y="81" width="94" height="68" rx="4" fill={D} />
      <path d="M13 130 Q40 110 60 126 Q80 140 107 120 L107 149 L13 149 Z" fill={c} opacity="0.55" />
      <circle cx="84" cy="98" r="8" fill={L} opacity="0.85" />
      <rect x="44" y="158" width="32" height="8" fill={m} /><rect x="30" y="166" width="60" height="6" rx="3" fill={m} />
    </g>
  ),
  clapper: (b, m) => (
    <g>
      <g transform="rotate(-14 14 80)">
        <rect x="14" y="62" width="96" height="20" rx="3" fill={L} />
        <g fill={K}>{[0, 1, 2, 3].map((i) => <path key={i} d={`M${22 + i * 24} 62 L${34 + i * 24} 62 L${26 + i * 24} 82 L${14 + i * 24} 82 Z`} />)}</g>
      </g>
      <rect x="14" y="86" width="96" height="20" fill={L} />
      <g fill={K}>{[0, 1, 2, 3].map((i) => <path key={i} d={`M${22 + i * 24} 86 L${34 + i * 24} 86 L${26 + i * 24} 106 L${14 + i * 24} 106 Z`} />)}</g>
      <rect x="14" y="106" width="96" height="74" rx="4" fill={b} />
      <g stroke={L} strokeWidth="2" opacity="0.6"><line x1="22" y1="130" x2="102" y2="130" /><line x1="22" y1="152" x2="102" y2="152" /><line x1="62" y1="130" x2="62" y2="174" /></g>
      <circle cx="14" cy="84" r="4" fill={m} />
    </g>
  ),
  'laptop-chat': (b, m, c) => (
    <g>
      <rect x="16" y="64" width="88" height="70" rx="6" fill={b} />
      <rect x="22" y="70" width="76" height="58" rx="3" fill={D} />
      <rect x="28" y="78" width="40" height="12" rx="6" fill={L} opacity="0.85" />
      <rect x="52" y="96" width="40" height="12" rx="6" fill={c} />
      <rect x="28" y="114" width="30" height="8" rx="4" fill={L} opacity="0.6" />
      <path d="M6 136 L114 136 L106 150 L14 150 Z" fill={m} />
    </g>
  ),
  browser: (b, m, c) => (
    <g>
      <rect x="8" y="58" width="104" height="94" rx="8" fill={b} />
      <rect x="8" y="58" width="104" height="18" rx="8" fill={m} />
      {[18, 28, 38].map((x) => <circle key={x} cx={x} cy="67" r="3.5" fill={D} />)}
      <rect x="48" y="62" width="56" height="10" rx="5" fill={L} />
      <rect x="14" y="80" width="92" height="66" rx="3" fill={D} />
      <circle cx="60" cy="110" r="20" fill="none" stroke={c} strokeWidth="4" />
      <path d="M40 110 L80 110 M60 90 Q48 110 60 130 Q72 110 60 90" fill="none" stroke={L} strokeWidth="2" opacity="0.8" />
      <rect x="44" y="152" width="32" height="12" fill={m} /><rect x="30" y="164" width="60" height="6" rx="3" fill={m} />
    </g>
  ),
  desktop: (b, m, c) => (
    <g>
      <rect x="10" y="50" width="100" height="82" rx="6" fill={b} />
      <rect x="17" y="57" width="86" height="64" rx="3" fill={D} />
      <rect x="24" y="64" width="30" height="22" rx="2" fill={c} opacity="0.7" /><rect x="60" y="64" width="36" height="8" rx="2" fill={L} opacity="0.5" />
      <rect x="60" y="78" width="28" height="8" rx="2" fill={L} opacity="0.35" />
      <rect x="48" y="132" width="24" height="16" fill={m} /><rect x="34" y="148" width="52" height="6" rx="3" fill={m} />
      <rect x="18" y="164" width="84" height="16" rx="3" fill={m} />
      <g fill={D} opacity="0.5">{[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => <rect key={i} x={22 + i * 9} y="168" width="6" height="3" />)}</g>
    </g>
  ),
  server: (b, m, c) => (
    <g>
      <rect x="22" y="34" width="76" height="152" rx="5" fill={b} />
      {[0, 1, 2, 3, 4].map((i) => <g key={i}><rect x="30" y={44 + i * 28} width="60" height="20" rx="2" fill={D} /><circle cx="38" cy={54 + i * 28} r="3" fill={i % 2 ? c : '#7CFFB2'} /><rect x="48" y={51 + i * 28} width="34" height="5" rx="2" fill={m} /></g>)}
    </g>
  ),
  controller: (b, m, c) => (
    <g>
      <path d="M30 86 L90 86 Q112 86 114 116 L116 146 Q116 164 102 162 Q92 160 86 146 L80 134 L40 134 L34 146 Q28 160 18 162 Q4 164 4 146 L6 116 Q8 86 30 86 Z" fill={b} />
      <path d="M24 108 L32 108 L32 100 L40 100 L40 108 L48 108 L48 116 L40 116 L40 124 L32 124 L32 116 L24 116 Z" fill={D} />
      {[[88, 102], [100, 112], [76, 112], [88, 122]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="5" fill={i === 0 ? L : D} />)}
      <circle cx="48" cy="134" r="8" fill={D} /><circle cx="72" cy="134" r="8" fill={D} />
      <rect x="54" y="98" width="12" height="5" rx="2" fill={m} />
      <path d="M30 86 Q60 80 90 86" fill="none" stroke={c} strokeWidth="2" opacity="0" />
    </g>
  ),
  burger: (b) => (
    <g>
      <path d="M14 100 Q14 56 60 56 Q106 56 106 100 Z" fill="#E7A03C" />
      <g fill="#fff3d6">{[[40, 70], [62, 66], [80, 76], [52, 84], [72, 88]].map(([x, y]) => <ellipse key={`${x}${y}`} cx={x} cy={y} rx="3" ry="1.6" />)}</g>
      <path d="M10 104 Q20 96 30 104 T50 104 T70 104 T90 104 T110 104 L108 112 L12 112 Z" fill="#5FBF4A" />
      <rect x="10" y="110" width="100" height="10" rx="3" fill={b} />
      <rect x="12" y="120" width="96" height="18" rx="7" fill="#5a2e1a" />
      <path d="M14 144 L106 144 Q106 168 60 168 Q14 168 14 144 Z" fill="#E7A03C" />
    </g>
  ),
  sub: (b) => (
    <g>
      <path d="M8 116 Q8 92 34 92 L86 92 Q112 92 112 116 Z" fill="#E7B46A" />
      <path d="M8 118 Q20 110 30 118 T50 118 T70 118 T90 118 T112 118 L112 126 L8 126 Z" fill="#5FBF4A" />
      <rect x="8" y="124" width="104" height="10" fill={b} />
      <rect x="8" y="132" width="104" height="8" fill="#F4D35E" />
      <path d="M8 140 L112 140 Q112 158 86 158 L34 158 Q8 158 8 140 Z" fill="#E7B46A" />
      <path d="M30 100 L36 104 M60 98 L66 102 M88 100 L94 104" stroke="#fff3d6" strokeWidth="2" />
    </g>
  ),
  bucket: (b) => (
    <g>
      {[[34, 58], [52, 48], [70, 50], [86, 60], [60, 64], [42, 70], [78, 72]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx="14" ry="11" fill="#C9772E" />)}
      <path d="M14 76 L106 76 L94 186 L26 186 Z" fill={L} />
      {[0, 1, 2].map((i) => <path key={i} d={`M${24 + i * 28} 76 L${38 + i * 28} 76 L${36 + i * 24} 186 L${28 + i * 24} 186 Z`} fill={b} />)}
      <rect x="10" y="72" width="100" height="10" rx="4" fill={L} />
    </g>
  ),
  drumstick: (b) => (
    <g>
      <path d="M10 120 L110 120 L98 180 L22 180 Z" fill={b} />
      <path d="M10 120 L110 120 L106 132 L14 132 Z" fill={L} opacity="0.4" />
      {[[36, 98, -30], [62, 92, 10], [86, 100, 40]].map(([x, y, r], i) => (
        <g key={i} transform={`rotate(${r} ${x} ${y})`}>
          <ellipse cx={x} cy={y! + 6} rx="15" ry="20" fill="#C0462B" />
          <rect x={x! - 3} y={y! - 30} width="6" height="18" rx="2" fill="#fff3d6" />
          <circle cx={x! - 4} cy={y! - 32} r="4" fill="#fff3d6" /><circle cx={x! + 4} cy={y! - 32} r="4" fill="#fff3d6" />
        </g>
      ))}
    </g>
  ),
  pizza: (b) => (
    <g>
      <path d="M60 196 L14 62 Q60 40 106 62 Z" fill="#F4C55A" />
      <path d="M14 62 Q60 40 106 62 L102 72 Q60 52 18 72 Z" fill="#C9772E" />
      {[[50, 90], [72, 100], [58, 126], [64, 156], [44, 116]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="8" fill={b} />)}
      <path d="M40 140 Q46 150 40 160" stroke="#fff3d6" strokeWidth="3" fill="none" />
    </g>
  ),
  taco: (b) => (
    <g>
      <path d="M8 150 Q10 76 60 76 Q110 76 112 150 Z" fill="#F2C14E" />
      <path d="M18 112 Q22 90 40 86 Q30 100 32 114 Z" fill="#5FBF4A" />
      <path d="M24 100 Q40 84 60 84 Q80 84 96 100 L96 106 Q60 92 24 106 Z" fill="#5FBF4A" />
      {[[42, 96], [64, 92], [82, 100]].map(([x, y], i) => <rect key={i} x={x} y={y} width="8" height="8" rx="2" fill={b} />)}
      <path d="M8 150 Q10 76 60 76" fill="none" stroke="#C99231" strokeWidth="4" />
    </g>
  ),
  coffee: (b, m) => (
    <g>
      <rect x="28" y="46" width="64" height="14" rx="4" fill={L} />
      <path d="M32 40 L88 40 L90 48 L30 48 Z" fill={L} opacity="0.85" />
      <path d="M30 60 L90 60 L80 190 L40 190 Z" fill={L} />
      <path d="M34 100 L86 100 L83 142 L37 142 Z" fill={b} />
      <circle cx="60" cy="121" r="12" fill={L} opacity="0.85" />
      <path d="M50 30 Q46 20 52 12 M64 30 Q60 20 66 12" stroke={m} strokeWidth="3" fill="none" strokeLinecap="round" />
    </g>
  ),
  pint: (b, m) => (
    <g>
      <ellipse cx="60" cy="66" rx="42" ry="12" fill={m} />
      <path d="M18 70 L102 70 L94 184 Q60 194 26 184 Z" fill={b} />
      <rect x="26" y="104" width="68" height="44" rx="6" fill={L} opacity="0.92" />
      <path d="M44 132 Q44 116 60 116 Q76 116 76 132 Z" fill="#F7C6D9" /><path d="M48 132 L60 144 L72 132 Z" fill="#C9772E" />
      <ellipse cx="60" cy="62" rx="42" ry="10" fill={L} opacity="0.5" />
    </g>
  ),
  chocolate: (b, m) => (
    <g>
      <g transform="rotate(-12 60 120)">
        <rect x="24" y="40" width="72" height="150" rx="4" fill="#5a2e1a" />
        <g fill="#7a4126">{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <rect key={i} x={30 + (i % 2) * 32} y={46 + Math.floor(i / 2) * 22} width="26" height="18" rx="2" />)}</g>
        <path d="M22 118 L98 112 L98 192 Q60 196 22 192 Z" fill={b} />
        <path d="M22 118 L98 112 L98 120 L22 126 Z" fill={m} />
      </g>
    </g>
  ),
  cereal: (b, m) => (
    <g>
      <path d="M22 40 L92 40 L104 50 L104 192 L22 192 Z" fill={b} />
      <path d="M92 40 L104 50 L104 192 L92 192 Z" fill={K} opacity="0.35" />
      <path d="M30 150 Q30 176 57 176 Q84 176 84 150 Z" fill={L} />
      {[[40, 146], [52, 142], [64, 146], [74, 143], [46, 136], [60, 134]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="5" fill="#F2C14E" />)}
      <rect x="30" y="54" width="54" height="30" rx="4" fill={L} opacity="0.9" />
      <rect x="22" y="40" width="70" height="6" fill={m} opacity="0.5" />
    </g>
  ),
  beerbottle: (b, m) => (
    <g>
      <rect x="51" y="20" width="18" height="10" rx="2" fill={m} />
      <path d="M52 30 L68 30 L68 72 Q86 86 86 112 L86 200 Q86 210 76 210 L44 210 Q34 210 34 200 L34 112 Q34 86 52 72 Z" fill="#5a2e1a" />
      <rect x="34" y="128" width="52" height="54" rx="3" fill={b} />
      <rect x="38" y="134" width="44" height="6" rx="2" fill={L} opacity="0.6" />
      <path d="M40 96 L44 92 L44 200 L40 200 Z" fill="#fff" opacity="0.25" />
    </g>
  ),
  bag: (b, m) => (
    <g>
      <path d="M44 70 Q44 42 60 42 Q76 42 76 70" fill="none" stroke={m} strokeWidth="5" />
      <path d="M20 70 L100 70 L106 190 L14 190 Z" fill={b} />
      <path d="M20 70 L100 70 L100 80 L20 80 Z" fill={K} opacity="0.25" />
      <circle cx="44" cy="80" r="3" fill={K} /><circle cx="76" cy="80" r="3" fill={K} />
      <rect x="34" y="118" width="52" height="34" rx="4" fill={L} opacity="0.9" />
    </g>
  ),
  hanger: (b, m) => (
    <g>
      <path d="M60 46 Q60 34 68 34 Q74 36 72 42 Q70 48 62 52" fill="none" stroke={m} strokeWidth="4" strokeLinecap="round" />
      <path d="M60 52 L16 76 L104 76 Z" fill="none" stroke={m} strokeWidth="4" strokeLinejoin="round" />
      <path d="M42 76 L78 76 L74 98 L94 196 L26 196 L46 98 Z" fill={b} />
      <path d="M42 76 Q60 92 78 76" fill={K} opacity="0.3" />
      <rect x="44" y="98" width="32" height="6" rx="3" fill={L} opacity="0.7" />
    </g>
  ),
  jeans: (b, m) => (
    <g>
      <path d="M26 40 L94 40 L102 196 L70 196 L60 92 L50 196 L18 196 Z" fill={b} />
      <rect x="26" y="40" width="68" height="14" fill={K} opacity="0.25" />
      <path d="M60 54 L60 92" stroke={m} strokeWidth="3" />
      <path d="M32 60 Q40 74 52 64 M88 60 Q80 74 68 64" fill="none" stroke={m} strokeWidth="2.5" />
      <g fill={m}><circle cx="60" cy="47" r="3" /><circle cx="34" cy="58" r="2" /><circle cx="86" cy="58" r="2" /></g>
    </g>
  ),
  jacket: (b, m) => (
    <g>
      <path d="M46 40 L74 40 L98 56 L116 150 L100 154 L92 112 L92 190 L28 190 L28 112 L20 154 L4 150 L22 56 Z" fill={b} />
      <path d="M46 40 Q60 56 74 40 L70 34 L50 34 Z" fill={K} opacity="0.5" />
      <path d="M60 50 L60 190" stroke={m} strokeWidth="3" />
      {[80, 108, 136, 164].map((y) => <path key={y} d={`M28 ${y} L92 ${y}`} stroke={K} strokeWidth="2" opacity="0.3" />)}
    </g>
  ),
  glasses: (b, m) => (
    <g>
      <path d="M6 100 L18 96 M114 100 L102 96" stroke={m} strokeWidth="5" strokeLinecap="round" />
      <rect x="14" y="90" width="40" height="34" rx="12" fill={D} stroke={b} strokeWidth="7" />
      <rect x="66" y="90" width="40" height="34" rx="12" fill={D} stroke={b} strokeWidth="7" />
      <path d="M54 102 Q60 96 66 102" fill="none" stroke={b} strokeWidth="6" />
      <path d="M22 98 L32 98 L24 114 Z M74 98 L84 98 L76 114 Z" fill="#fff" opacity="0.3" />
    </g>
  ),
  smartglasses: (b, m, c) => (
    <g>
      <path d="M6 100 L18 96 M114 100 L102 96" stroke={m} strokeWidth="6" strokeLinecap="round" />
      <rect x="12" y="88" width="44" height="36" rx="10" fill={D} stroke={b} strokeWidth="9" />
      <rect x="64" y="88" width="44" height="36" rx="10" fill={D} stroke={b} strokeWidth="9" />
      <rect x="54" y="98" width="12" height="7" fill={b} />
      <circle cx="16" cy="86" r="4" fill={c} stroke={L} strokeWidth="1.5" /><circle cx="104" cy="86" r="4" fill={L} />
      <path d="M72 96 L88 96" stroke={c} strokeWidth="3" opacity="0.9" />
    </g>
  ),
  lipstick: (b, m) => (
    <g>
      <path d="M48 70 L72 60 L72 100 L48 100 Z" fill={b} />
      <rect x="44" y="100" width="32" height="26" rx="2" fill={m} />
      <rect x="40" y="126" width="40" height="70" rx="4" fill={K} />
      <rect x="40" y="126" width="40" height="8" fill={b} />
    </g>
  ),
  guitar: (b, m) => (
    <g>
      <rect x="55" y="20" width="10" height="100" fill="#5a2e1a" />
      <rect x="52" y="12" width="16" height="22" rx="3" fill={K} />
      {[16, 24, 32].map((y) => <g key={y}><circle cx="48" cy={y - 2} r="3" fill={m} /><circle cx="72" cy={y - 2} r="3" fill={m} /></g>)}
      <path d="M46 122 Q40 108 30 112 Q18 118 24 140 Q28 152 24 164 Q18 184 36 198 Q60 212 84 198 Q102 184 96 164 Q92 152 96 140 Q102 118 90 112 Q80 108 74 122 Q60 128 46 122 Z" fill={b} />
      <rect x="46" y="140" width="28" height="7" rx="2" fill={m} /><rect x="46" y="164" width="28" height="7" rx="2" fill={m} />
      <rect x="50" y="182" width="20" height="6" rx="2" fill={K} />
      {[0, 1, 2].map((i) => <line key={i} x1={57 + i * 3} y1="30" x2={57 + i * 3} y2="186" stroke={L} strokeWidth="0.8" opacity="0.8" />)}
    </g>
  ),
  record: (b, m) => (
    <g>
      <rect x="10" y="56" width="80" height="120" rx="3" fill={b} transform="rotate(-6 50 116)" />
      <circle cx="74" cy="116" r="44" fill={K} />
      {[38, 32, 26].map((r) => <circle key={r} cx="74" cy="116" r={r} fill="none" stroke={m} strokeOpacity="0.25" />)}
      <circle cx="74" cy="116" r="14" fill={b} /><circle cx="74" cy="116" r="3" fill={L} />
    </g>
  ),
  newspaper: (b, m) => (
    <g>
      <rect x="14" y="44" width="92" height="140" rx="2" fill={L} />
      <rect x="22" y="52" width="76" height="16" fill={K} />
      <rect x="22" y="72" width="76" height="3" fill={b} />
      <rect x="22" y="82" width="44" height="34" fill={b} opacity="0.75" />
      {[0, 1, 2, 3].map((i) => <rect key={i} x="70" y={82 + i * 9} width="28" height="4" fill={m} opacity="0.7" />)}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => <g key={`l${i}`}><rect x="22" y={124 + i * 8} width="34" height="4" fill={m} opacity="0.6" /><rect x="64" y={124 + i * 8} width="34" height="4" fill={m} opacity="0.6" /></g>)}
    </g>
  ),
  football: (b) => (
    <g transform="rotate(-30 60 116)">
      <ellipse cx="60" cy="116" rx="54" ry="32" fill={b} />
      <path d="M14 104 Q8 116 14 128 M106 104 Q112 116 106 128" stroke={L} strokeWidth="4" fill="none" />
      <path d="M36 116 L84 116" stroke={L} strokeWidth="4" />
      {[42, 50, 58, 66, 74].map((x) => <path key={x} d={`M${x} 109 L${x} 123`} stroke={L} strokeWidth="3" />)}
    </g>
  ),
  belt: (b, m) => (
    <g>
      <rect x="2" y="104" width="116" height="26" rx="6" fill={K} />
      <path d="M60 70 L94 84 L94 150 L60 166 L26 150 L26 84 Z" fill={m} />
      <path d="M60 82 L84 92 L84 142 L60 154 L36 142 L36 92 Z" fill={b} />
      <circle cx="60" cy="118" r="14" fill={m} />
      {[10, 18, 102, 110].map((x) => <circle key={x} cx={x} cy="117" r="4" fill={m} />)}
    </g>
  ),
  hotel: (b, m) => (
    <g>
      <rect x="26" y="34" width="68" height="160" fill={b} />
      <rect x="20" y="28" width="80" height="10" fill={m} />
      <g fill={L}>{Array.from({ length: 18 }, (_, i) => <rect key={i} x={34 + (i % 3) * 20} y={48 + Math.floor(i / 3) * 20} width="12" height="12" rx="1" opacity={i % 4 ? 0.85 : 0.4} />)}</g>
      <rect x="48" y="168" width="24" height="26" fill={D} />
      <path d="M38 168 L82 168 L86 160 L34 160 Z" fill={m} />
    </g>
  ),
  house: (b, m) => (
    <g>
      <path d="M60 52 L112 102 L100 102 L100 186 L20 186 L20 102 L8 102 Z" fill={b} />
      <path d="M60 52 L112 102 L104 108 L60 66 L16 108 L8 102 Z" fill={m} />
      <rect x="50" y="140" width="20" height="46" rx="2" fill={D} />
      <rect x="28" y="116" width="16" height="16" rx="2" fill={L} opacity="0.9" /><rect x="76" y="116" width="16" height="16" rx="2" fill={L} opacity="0.9" />
      <circle cx="66" cy="164" r="2" fill={m} />
    </g>
  ),
  pillbottle: (b, m) => (
    <g>
      <rect x="32" y="40" width="56" height="28" rx="4" fill={L} />
      {[38, 46, 54, 62, 70, 78].map((x) => <rect key={x} x={x} y="44" width="3" height="20" fill={m} opacity="0.4" />)}
      <rect x="28" y="68" width="64" height="124" rx="8" fill="#E8913A" opacity="0.9" />
      <rect x="32" y="92" width="56" height="70" rx="3" fill={L} />
      <path d="M52 108 L68 108 L68 118 L78 118 L78 134 L68 134 L68 144 L52 144 L52 134 L42 134 L42 118 L52 118 Z" fill={b} />
    </g>
  ),
  vial: (b, m) => (
    <g>
      <rect x="42" y="40" width="36" height="20" rx="3" fill={b} />
      <rect x="46" y="60" width="28" height="12" fill={m} />
      <path d="M40 72 L80 72 L80 186 Q80 196 70 196 L50 196 Q40 196 40 186 Z" fill={L} opacity="0.35" />
      <path d="M42 120 L78 120 L78 186 Q78 194 70 194 L50 194 Q42 194 42 186 Z" fill={b} opacity="0.7" />
      <rect x="40" y="96" width="40" height="22" fill={L} />
      <rect x="44" y="102" width="20" height="4" fill={D} opacity="0.6" />
      <path d="M46 80 L50 78 L50 186 L46 186 Z" fill="#fff" opacity="0.5" />
    </g>
  ),
  ferris: (b, m) => (
    <g>
      <path d="M60 110 L30 196 M60 110 L90 196" stroke={m} strokeWidth="5" />
      <circle cx="60" cy="110" r="52" fill="none" stroke={b} strokeWidth="5" />
      {Array.from({ length: 8 }, (_, i) => { const a = (i * Math.PI) / 4; const x = 60 + 52 * Math.cos(a); const y = 110 + 52 * Math.sin(a); return <g key={i}><line x1="60" y1="110" x2={x} y2={y} stroke={b} strokeWidth="2" opacity="0.7" /><rect x={x - 7} y={y - 2} width="14" height="12" rx="3" fill={i % 2 ? L : b} /></g>; })}
      <circle cx="60" cy="110" r="7" fill={m} />
      <rect x="20" y="194" width="80" height="6" rx="3" fill={m} />
    </g>
  ),
  blocks: (b, m) => (
    <g>
      {[[16, 140, b], [64, 140, '#F2C14E'], [40, 92, '#5FBF4A']].map(([x, y, f], i) => (
        <g key={i}><rect x={x as number} y={y as number} width="44" height="44" rx="4" fill={f as string} /><rect x={(x as number) + 6} y={(y as number) + 6} width="32" height="32" rx="3" fill="none" stroke={L} strokeWidth="2.5" opacity="0.8" /></g>
      ))}
      <path d="M33 175 L38 150 L43 175 M35 166 L41 166" stroke={L} strokeWidth="3" fill="none" />
      <circle cx="86" cy="162" r="9" fill="none" stroke={K} strokeWidth="3" opacity="0.7" />
      <path d="M56 104 L56 124 L66 124" stroke={L} strokeWidth="3" fill="none" />
      <circle cx="62" cy="64" r="12" fill={m} />
    </g>
  ),
  comic: (b, m) => (
    <g>
      <rect x="18" y="40" width="84" height="150" rx="3" fill={b} />
      <rect x="18" y="40" width="84" height="22" fill={K} />
      <path d="M60 82 L66 100 L86 96 L72 110 L84 126 L64 120 L60 140 L54 120 L34 126 L46 110 L32 96 L52 100 Z" fill="#F2C14E" />
      <rect x="26" y="150" width="68" height="30" rx="2" fill={L} opacity="0.9" />
      <rect x="22" y="66" width="6" height="120" fill={m} opacity="0.4" />
    </g>
  ),
  helmet: (b, m) => (
    <g>
      <path d="M18 140 Q14 70 64 64 Q108 64 108 120 L108 150 Q108 162 96 162 L30 162 Q18 162 18 140 Z" fill={b} />
      <path d="M48 104 Q50 92 70 92 L106 96 L106 124 L56 124 Q48 124 48 116 Z" fill={D} />
      <path d="M60 98 L100 100" stroke={L} strokeWidth="3" opacity="0.4" />
      <path d="M22 136 L104 136" stroke={m} strokeWidth="4" />
    </g>
  ),
  gavel: (b, m) => (
    <g>
      <rect x="18" y="168" width="84" height="16" rx="4" fill={m} />
      <ellipse cx="60" cy="168" rx="38" ry="6" fill={D} opacity="0.5" />
      <g transform="rotate(-35 60 100)">
        <rect x="56" y="90" width="9" height="92" rx="4" fill="#7a4126" />
        <rect x="28" y="62" width="64" height="32" rx="8" fill={b} />
        <rect x="24" y="66" width="8" height="24" rx="3" fill={m} /><rect x="88" y="66" width="8" height="24" rx="3" fill={m} />
      </g>
    </g>
  ),
  diamond: (b, m) => (
    <g>
      <path d="M60 196 L8 92 L30 60 L90 60 L112 92 Z" fill={b} />
      <path d="M8 92 L112 92 M30 60 L44 92 L60 196 L76 92 L90 60 M44 92 L60 60 L76 92" fill="none" stroke={L} strokeWidth="2" opacity="0.6" />
      <path d="M30 60 L60 60 L44 92 L8 92 Z" fill="#fff" opacity="0.35" />
      <path d="M96 40 L100 50 L110 54 L100 58 L96 68 L92 58 L82 54 L92 50 Z" fill={L} opacity="0.85" />
      <circle cx="24" cy="44" r="3" fill={m} />
    </g>
  ),
  rumbottle: (b, m) => (
    <g>
      <rect x="49" y="22" width="22" height="16" rx="3" fill={m} />
      <path d="M52 38 L68 38 L68 66 Q92 74 92 100 L92 200 Q92 212 80 212 L40 212 Q28 212 28 200 L28 100 Q28 74 52 66 Z" fill="#7a3b12" opacity="0.92" />
      <rect x="28" y="120" width="64" height="64" rx="4" fill={L} />
      <rect x="34" y="128" width="52" height="14" rx="2" fill={b} />
      <circle cx="60" cy="162" r="11" fill="none" stroke={b} strokeWidth="3" />
      <path d="M36 82 L42 78 L42 200 L36 200 Z" fill="#fff" opacity="0.25" />
    </g>
  ),
  yogurt: (b, m) => (
    <g>
      <ellipse cx="60" cy="72" rx="44" ry="10" fill={m} />
      <path d="M16 74 L104 74 L92 182 Q60 192 28 182 Z" fill={L} />
      <path d="M20 108 L100 108 L96 150 L24 150 Z" fill={b} />
      <circle cx="44" cy="129" r="7" fill="#F7C6D9" /><circle cx="62" cy="124" r="6" fill="#C0462B" /><circle cx="76" cy="132" r="7" fill="#5B2C83" opacity="0.8" />
      <ellipse cx="60" cy="70" rx="44" ry="8" fill={L} opacity="0.6" />
    </g>
  ),
  office: (b, m) => (
    <g>
      <path d="M34 40 L86 54 L86 196 L34 196 Z" fill={b} />
      <path d="M86 54 L104 64 L104 196 L86 196 Z" fill={D} opacity="0.55" />
      <g fill={L}>{Array.from({ length: 24 }, (_, i) => <rect key={i} x={40 + (i % 4) * 11} y={60 + Math.floor(i / 4) * 21} width="7" height="14" opacity={i % 5 === 0 ? 0.9 : 0.35} />)}</g>
      <rect x="16" y="150" width="22" height="46" fill={m} />
      <rect x="50" y="176" width="20" height="20" fill={D} />
    </g>
  ),
  dice: (b) => (
    <g>
      <g transform="rotate(-14 42 140)">
        <rect x="10" y="108" width="62" height="62" rx="12" fill={b} />
        {[[24, 122], [58, 122], [41, 139], [24, 156], [58, 156]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="5" fill={L} />)}
      </g>
      <g transform="rotate(18 82 88)">
        <rect x="52" y="58" width="58" height="58" rx="12" fill={L} />
        {[[66, 72], [96, 102], [81, 87]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="5" fill={K} />)}
      </g>
    </g>
  ),
  coin: (b, m) => (
    <g>
      <ellipse cx="60" cy="128" rx="48" ry="48" fill={m} />
      <ellipse cx="60" cy="124" rx="48" ry="48" fill={b} />
      <circle cx="60" cy="124" r="38" fill="none" stroke={L} strokeWidth="3" opacity="0.7" />
      <path d="M60 98 L82 111 L82 137 L60 150 L38 137 L38 111 Z M60 98 L60 124 L82 137 M60 124 L38 137" fill="none" stroke={L} strokeWidth="4" strokeLinejoin="round" />
      {[[14, 60], [104, 70], [20, 186], [102, 180]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3" fill={L} opacity="0.6" />)}
    </g>
  ),
  actioncam: (b, m, c) => (
    <g>
      <rect x="20" y="84" width="80" height="62" rx="10" fill={b} />
      <rect x="20" y="84" width="80" height="12" rx="6" fill={m} opacity="0.7" />
      <circle cx="44" cy="120" r="18" fill={K} /><circle cx="44" cy="120" r="11" fill={c} opacity="0.75" /><circle cx="40" cy="116" r="4" fill={L} opacity="0.8" />
      <rect x="70" y="106" width="22" height="16" rx="3" fill={D} />
      <rect x="74" y="78" width="16" height="6" rx="2" fill="#ff5470" />
      <path d="M46 146 L46 170 L74 170 L74 146" fill="none" stroke={m} strokeWidth="6" />
    </g>
  ),
};


/** Company plate under the art: the supplied logo on a light chip when there is one, else the typeset name. */
export function NamePlate({ name, color, logo }: { name: string; color: string; logo?: string }) {
  const label = name.toUpperCase();
  const size = label.length > 16 ? 8 : label.length > 12 ? 9.5 : label.length > 8 ? 11 : 13;
  if (logo) return (
    <g>
      <rect x="8" y="194" width="104" height="30" rx="9" fill="#f5f2fa" stroke={color} strokeWidth="1.5" />
      <image href={logo} x="14" y="197" width="92" height="24" preserveAspectRatio="xMidYMid meet" />
    </g>
  );
  return (
    <g>
      <rect x="6" y="202" width="108" height="18" rx="9" fill={K} stroke={color} strokeWidth="1.5" />
      <text x="60" y="215" textAnchor="middle" fontFamily="Barlow, sans-serif" fontWeight="900" fontStyle="italic" fontSize={size} fill="#f5f2fa">{label}</text>
    </g>
  );
}

export function ProductProp({ kind, color, name, className, logo }: { kind: PropKind; color: string; name: string; className?: string; logo?: string }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 120 230" className={className} role="img" aria-label={`${name} ${PROP_LABEL[kind]}, illustration${logo ? `, with the ${name} logo` : ''}`}>
      <defs>
        <linearGradient id={`pb-${id}`} x1="0" x2="1">
          <stop offset="0" stopColor="#1a0a2b" /><stop offset="0.2" stopColor={color} /><stop offset="0.42" stopColor="#ffffff" stopOpacity="0.7" />
          <stop offset="0.56" stopColor={color} /><stop offset="1" stopColor="#0d0517" />
        </linearGradient>
        <linearGradient id={`pm-${id}`} x1="0" x2="1"><stop offset="0" stopColor="#5d5866" /><stop offset="0.45" stopColor="#f2f1f5" /><stop offset="1" stopColor="#4a4552" /></linearGradient>
        <radialGradient id={`pg-${id}`} cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor={color} stopOpacity="0.55" /><stop offset="1" stopColor={color} stopOpacity="0" /></radialGradient>
      </defs>
      <ellipse cx="60" cy="116" rx="66" ry="104" fill={`url(#pg-${id})`} />
      <ellipse cx="60" cy="222" rx="44" ry="5" fill="#000" opacity="0.55" />
      <g transform="translate(6 4) scale(0.9)">{SHAPES[kind](`url(#pb-${id})`, `url(#pm-${id})`, color)}</g>
      <NamePlate name={name} color={color} logo={logo} />
    </svg>
  );
}
