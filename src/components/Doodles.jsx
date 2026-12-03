// Sticker drawings for the About cards: my own clean vector takes on each mark,
// with a white die-cut edge traced from the drawing itself.

const INK = '#1d1a17'
const S = { stroke: INK, strokeWidth: 2.6, strokeLinecap: 'round', strokeLinejoin: 'round' }
const block = (x, y, k = 1) => (
  <g key={`${x}-${y}`} transform={`translate(${x} ${y}) scale(${k})`}>
    <path d="M10 0 H34 L24 13 H0 Z" fill="#f6c94c" />
    <path d="M0 13 H24 L32 27 H8 Z" fill="#d9a531" />
  </g>
)

const DOODLES = {
  // Cognitive science: a pink brain with a little spark of an idea
  brain: {
    w: 116, h: 100,
    art: (
      <>
        <path d="M58 14 C44 4 25 10 23 26 C9 28 4 44 12 54 C4 66 12 84 28 84 C32 94 50 96 58 88 C66 96 84 94 88 84 C104 84 112 66 104 54 C112 44 107 28 93 26 C91 10 72 4 58 14 Z" fill="#f8b9cb" {...S} strokeWidth="3" />
        <path d="M58 16 V87" fill="none" {...S} />
        <path d="M33 32 q11 4 9 15 M24 56 q12 -5 19 6 M36 71 q8 -9 16 -2 M83 32 q-11 4 -9 15 M92 56 q-12 -5 -19 6 M80 71 q-8 -9 -16 -2" fill="none" {...S} />
        <path d="M104 0 l2.6 7 7 2.6 -7 2.6 -2.6 7 -2.6 -7 -7 -2.6 7 -2.6 Z" fill="#f2c94c" {...S} strokeWidth="1.8" />
        <path d="M14 6 l1.6 4.4 4.4 1.6 -4.4 1.6 -1.6 4.4 -1.6 -4.4 -4.4 -1.6 4.4 -1.6 Z" fill="#7b61ff" />
      </>
    ),
  },
  // Data science: a little chart card on graph paper
  chart: {
    w: 108, h: 100,
    art: (
      <>
        <g transform="rotate(-4 54 50)">
          <rect x="6" y="8" width="96" height="84" rx="10" fill="#fff" {...S} strokeWidth="3" />
          <path d="M18 24 H92 M18 40 H92 M18 56 H92 M18 72 H92" stroke="#dfe3ea" strokeWidth="1.4" />
          <rect x="22" y="56" width="11" height="24" rx="2.5" fill="#2b2bf2" />
          <rect x="39" y="44" width="11" height="36" rx="2.5" fill="#0f7b5f" />
          <rect x="56" y="50" width="11" height="30" rx="2.5" fill="#ff5a36" />
          <rect x="73" y="30" width="11" height="50" rx="2.5" fill="#f2c94c" />
          <path d="M18 81 H92" {...S} />
          <path d="M24 46 L44 32 L60 40 L82 18" fill="none" {...S} strokeWidth="2.4" />
          {[[24, 46], [44, 32], [60, 40]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="3.4" fill="#fff" {...S} strokeWidth="2" />)}
          <path d="M74 18 H83 V27" fill="none" {...S} strokeWidth="2.4" />
        </g>
      </>
    ),
  },
  // Design innovation: a pencil drawing a bezier curve, pen-tool handles and all
  pen: {
    w: 116, h: 104,
    art: (
      <g transform="translate(0 12)">
        <path d="M10 78 L34 22 M100 22 L70 88" stroke="#9aa0aa" strokeWidth="1.6" strokeDasharray="3 3" />
        <circle cx="34" cy="22" r="4" fill="#fff" stroke="#9aa0aa" strokeWidth="1.6" />
        <circle cx="70" cy="88" r="4" fill="#fff" stroke="#9aa0aa" strokeWidth="1.6" />
        <path d="M10 78 C34 22 70 88 100 22" fill="none" stroke="#7b61ff" strokeWidth="5" strokeLinecap="round" />
        <rect x="4" y="72" width="12" height="12" rx="2" fill="#fff" {...S} strokeWidth="2.2" />
        <rect x="94" y="16" width="12" height="12" rx="2" fill="#fff" {...S} strokeWidth="2.2" />
        <g transform="translate(52 55) rotate(36)">
          <path d="M0 0 L-7 -15 H7 Z" fill="#f1d2a6" {...S} strokeWidth="2.2" />
          <path d="M0 0 L-2.6 -5.6 H2.6 Z" fill={INK} />
          <rect x="-7" y="-58" width="14" height="43" fill="#f2c94c" {...S} strokeWidth="2.2" />
          <path d="M0 -58 V-15" stroke="#d9a531" strokeWidth="2" />
          <rect x="-7" y="-66" width="14" height="8" fill="#c9cdd3" {...S} strokeWidth="2.2" />
          <rect x="-7" y="-76" width="14" height="10" rx="3" fill="#f49ac1" {...S} strokeWidth="2.2" />
        </g>
      </g>
    ),
  },
  // UC Berkeley: a cartoon bear in a CAL cap on a gold disc
  oski: {
    w: 116, h: 116,
    art: (
      <>
        <circle cx="58" cy="58" r="56" fill="#f5c84c" />
        <g transform="translate(9 12) scale(.82)">
          <circle cx="27" cy="34" r="16" fill="#9b6a33" {...S} strokeWidth="3" /><circle cx="27" cy="34" r="8" fill={INK} />
          <circle cx="93" cy="34" r="16" fill="#9b6a33" {...S} strokeWidth="3" /><circle cx="93" cy="34" r="8" fill={INK} />
          <ellipse cx="60" cy="70" rx="44" ry="40" fill="#ad7a3d" {...S} strokeWidth="3" />
          <ellipse cx="60" cy="88" rx="23" ry="16" fill="#cf9b5f" />
          <ellipse cx="45" cy="66" rx="9" ry="11" fill="#fff" {...S} /><ellipse cx="75" cy="66" rx="9" ry="11" fill="#fff" {...S} />
          <circle cx="49" cy="69" r="5.2" fill={INK} /><circle cx="79" cy="69" r="5.2" fill={INK} />
          <circle cx="50.5" cy="67" r="1.5" fill="#fff" /><circle cx="80.5" cy="67" r="1.5" fill="#fff" />
          <path d="M34 53 q9 -6 18 3 M86 53 q-9 -6 -18 3" fill="none" {...S} strokeWidth="3.4" />
          <ellipse cx="60" cy="81" rx="7.5" ry="5.5" fill={INK} />
          <path d="M44 91 q16 13 32 0" fill="none" {...S} strokeWidth="3" />
          <path d="M37 32 Q60 10 86 25 L82 45 Q60 36 40 47 Z" fill="#203c6b" {...S} strokeWidth="3" />
          <ellipse cx="62" cy="20" rx="9" ry="3.5" fill="#203c6b" {...S} transform="rotate(-10 62 20)" />
          <text x="47" y="42" fontFamily="Poppins, sans-serif" fontWeight="700" fontSize="13" fill="#f2c94c" transform="rotate(-9 60 38)">CAL</text>
        </g>
      </>
    ),
  },
  // Privy: ball-and-shadow mark + wordmark
  privy: {
    w: 150, h: 62,
    art: (
      <>
        <rect x="0" y="0" width="150" height="62" rx="16" fill="#0b0c1c" />
        <circle cx="30" cy="27" r="11.5" fill="#fff" />
        <ellipse cx="30" cy="45" rx="9.5" ry="2.4" fill="#fff" />
        <text x="50" y="42" fontFamily="Poppins, sans-serif" fontWeight="700" fontSize="31" fill="#fff" letterSpacing="-0.5">privy</text>
      </>
    ),
  },
  // DevEval: rounded D + orange dot
  deveval: {
    w: 92, h: 92,
    art: (
      <>
        <rect x="0" y="0" width="92" height="92" rx="22" fill="#111311" />
        <path d="M30 50 V27 H48 A19.5 19.5 0 0 1 48 66" fill="none" stroke="#f4f1ea" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="30" cy="66" r="7" fill="#ea6a33" />
      </>
    ),
  },
  // UX @ Berkeley: U + X drawn as hollow beams
  ux: {
    w: 92, h: 92,
    art: (
      <>
        <rect x="0" y="0" width="92" height="92" rx="14" fill="#232323" />
        <g fill="none" strokeLinecap="square" strokeLinejoin="miter">
          <path d="M24 22 V70 H50" stroke="#f1ead8" strokeWidth="12" />
          <path d="M24 22 V70 H50" stroke="#232323" strokeWidth="4.5" />
          <path d="M44 70 L72 22 M48 34 L72 70" stroke="#f1ead8" strokeWidth="11" />
          <path d="M44 70 L72 22 M48 34 L72 70" stroke="#232323" strokeWidth="4" />
        </g>
      </>
    ),
  },
  // Web Development @ Berkeley: WDB wordmark tag
  wdb: {
    w: 104, h: 52,
    art: (
      <>
        <rect x="0" y="0" width="104" height="52" rx="12" fill="#101010" />
        <text x="52" y="35" textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight="700" fontSize="25" fill="#fff" letterSpacing="-1">WDB</text>
      </>
    ),
  },
  // Blockchain at Berkeley: gold blocks + lockup
  blockchain: {
    w: 196, h: 76,
    art: (
      <>
        <rect x="0" y="0" width="196" height="76" rx="16" fill="#0b0b0b" />
        {block(26, 9, 0.78)}{block(10, 36, 0.78)}{block(40, 36, 0.78)}
        <path d="M31 29 l-6 8 m0 0 v-4 m0 4 h4 M45 29 l6 8 m0 0 h-4 m4 0 v-4" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" fill="none" />
        <text x="76" y="37" fontFamily="Poppins, sans-serif" fontWeight="600" fontSize="14" fill="#fff" letterSpacing="2.4">BLOCKCHAIN</text>
        <text x="100" y="54" fontFamily="Poppins, sans-serif" fontWeight="500" fontSize="9.5" fill="#f2c94c" letterSpacing="2">AT BERKELEY</text>
      </>
    ),
  },
}

export function Doodle({ id }) {
  const d = DOODLES[id]
  const pad = 8
  const vw = d.w + pad * 2, vh = d.h + pad * 2
  return (
    <svg className="doodle" viewBox={`${-pad} ${-pad} ${vw} ${vh}`} style={{ width: `calc(var(--h) * ${(vw / vh).toFixed(3)})`, height: 'var(--h)' }} aria-hidden="true">
      <g className="cut">{d.art}</g>
      <g>{d.art}</g>
    </svg>
  )
}
