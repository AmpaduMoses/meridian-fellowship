/** SVG fallback artwork for the three door covers. Decoration only: the door text is HTML in DoorCover. */
const SVG_PROPS = {
  className: 'am-door-cover__art',
  viewBox: '0 0 300 360',
  preserveAspectRatio: 'xMidYMid slice',
  'aria-hidden': true,
  focusable: false,
} as const

const FOXGLOVE_BELLS: readonly (readonly [number, number, number])[] = [
  [30, 14, 6],
  [24, 28, 8],
  [37, 36, 9],
  [24, 50, 10],
  [37, 58, 10],
]

/** Cream lace card, pressed foxglove, red wax drip. */
export function LuciaCover() {
  return (
    <svg {...SVG_PROPS} data-cover="lucia">
      <rect width="300" height="360" fill="#e9e0c8" />
      <rect x="14" y="14" width="272" height="332" fill="none" stroke="#b9a97f" strokeWidth="1.5" strokeDasharray="2 5" />
      <g fill="none" stroke="#cdbf98" strokeWidth="1.5">
        {Array.from({ length: 9 }, (_, i) => (
          <path key={i} d={`M${24 + i * 31} 24 q15.5 20 31 0`} />
        ))}
        {Array.from({ length: 9 }, (_, i) => (
          <path key={`b${i}`} d={`M${24 + i * 31} 336 q15.5 -20 31 0`} />
        ))}
      </g>
      <g transform="translate(176 150) scale(1.9) rotate(8 30 45)" opacity="0.92">
        <path d="M30 88 C28 60 32 40 30 8" fill="none" stroke="#4a5d3a" strokeWidth="2" />
        <path d="M30 70 C16 66 8 56 6 48 C18 50 26 58 30 70Z" fill="#5d7348" />
        {FOXGLOVE_BELLS.map(([cx, cy, r]) => (
          <g key={`${cx}-${cy}`}>
            <ellipse cx={cx} cy={cy} rx={r} ry={r * 1.25} fill="#a8508a" />
            <ellipse cx={cx} cy={cy + 2} rx={r * 0.5} ry={r * 0.6} fill="#f3dcec" />
          </g>
        ))}
      </g>
      <path
        d="M58 22 c14 -6 34 -2 38 14 c4 16 -8 22 -10 38 c-1 12 4 22 -2 28 c-7 7 -14 -2 -13 -12 c1 -12 -6 -18 -16 -22 c-14 -6 -12 -40 3 -46Z"
        fill="#8e1b1b"
      />
      <ellipse cx="68" cy="44" rx="10" ry="6" fill="#b32424" opacity="0.7" />
    </svg>
  )
}

/** Hollowed hymn book, blue biro, folded papers. */
export function MarthaCover() {
  return (
    <svg {...SVG_PROPS} data-cover="martha">
      <rect width="300" height="360" fill="#2a1e18" />
      <rect x="30" y="50" width="240" height="260" rx="6" fill="#3b2a22" stroke="#6e5a2e" strokeWidth="2" />
      <rect x="46" y="66" width="208" height="228" fill="#efe8d4" />
      <rect x="70" y="92" width="160" height="150" fill="#14100d" />
      <g transform="rotate(-6 150 190)">
        <rect x="88" y="120" width="70" height="86" fill="#f6f3e8" stroke="#cfc6a8" />
        <path d="M88 120 l70 86 M158 120 l-70 86" stroke="#d9d1b6" />
      </g>
      <g transform="rotate(9 190 200)">
        <rect x="150" y="140" width="60" height="76" fill="#eee8d2" stroke="#cfc6a8" />
        <path d="M150 164 h60" stroke="#d9d1b6" />
      </g>
      <g transform="rotate(-24 230 270)">
        <rect x="120" y="262" width="150" height="9" rx="4" fill="#1f3a8a" />
        <rect x="262" y="262" width="14" height="9" fill="#14100d" />
        <rect x="150" y="262" width="26" height="9" fill="#c9c9d6" opacity="0.6" />
      </g>
      <path d="M62 262 q18 -10 38 0 t38 0" fill="none" stroke="#1f3a8a" strokeWidth="2" opacity="0.7" />
    </svg>
  )
}

/** Manila folder, paperclip, coffee ring, red stamp. */
export function InvestigatorCover() {
  return (
    <svg {...SVG_PROPS} data-cover="investigator">
      <rect width="300" height="360" fill="#1d1816" />
      <path d="M20 60 h110 q10 0 14 10 l4 10 h132 v268 h-260Z" fill="#d9bf86" />
      <path d="M20 90 h260" stroke="#b79d62" strokeWidth="1.5" />
      <rect x="34" y="60" width="96" height="26" fill="#efe3bf" />
      <g fill="none" stroke="#8a8a94" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M228 70 v62 a9 9 0 0 1 -18 0 v-72 a14 14 0 0 1 28 0 v70" />
      </g>
      <circle cx="96" cy="250" r="44" fill="none" stroke="#6b4a2a" strokeWidth="6" opacity="0.35" />
      <circle cx="96" cy="250" r="38" fill="none" stroke="#6b4a2a" strokeWidth="2" opacity="0.3" />
      <g transform="rotate(-14 210 240)" opacity="0.9">
        <rect x="160" y="216" width="100" height="44" fill="none" stroke="#b32424" strokeWidth="4" />
        <rect x="167" y="223" width="86" height="30" fill="none" stroke="#b32424" strokeWidth="1.5" />
      </g>
    </svg>
  )
}
