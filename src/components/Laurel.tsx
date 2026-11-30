interface LaurelProps { flip?: boolean; className?: string }

// Cubic bezier stem, bottom -> top
const P = [[38, 106], [8, 88], [4, 40], [30, 6]] as const
const LEAVES = 9

function bez(t: number) {
  const m = 1 - t
  const x = m ** 3 * P[0][0] + 3 * m * m * t * P[1][0] + 3 * m * t * t * P[2][0] + t ** 3 * P[3][0]
  const y = m ** 3 * P[0][1] + 3 * m * m * t * P[1][1] + 3 * m * t * t * P[2][1] + t ** 3 * P[3][1]
  const dx = 3 * m * m * (P[1][0] - P[0][0]) + 6 * m * t * (P[2][0] - P[1][0]) + 3 * t * t * (P[3][0] - P[2][0])
  const dy = 3 * m * m * (P[1][1] - P[0][1]) + 6 * m * t * (P[2][1] - P[1][1]) + 3 * t * t * (P[3][1] - P[2][1])
  return { x, y, angle: (Math.atan2(dy, dx) * 180) / Math.PI }
}

/** Gold laurel branch with paired pointed leaves. `flip` mirrors it for the right-hand side. */
export default function Laurel({ flip = false, className = '' }: LaurelProps) {
  const id = `laurel-${flip ? 'r' : 'l'}`
  return (
    <svg viewBox="0 0 50 110" className={className} style={flip ? { transform: 'scaleX(-1)' } : undefined} aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F6E2AC" />
          <stop offset="55%" stopColor="#D4AA52" />
          <stop offset="100%" stopColor="#8F6F32" />
        </linearGradient>
      </defs>
      <path d={`M${P[0]} C ${P[1]} ${P[2]} ${P[3]}`} fill="none" stroke={`url(#${id})`} strokeWidth="1.4" />
      {Array.from({ length: LEAVES }, (_, i) => {
        const t = 0.1 + (i / (LEAVES - 1)) * 0.82
        const { x, y, angle } = bez(t)
        const s = 1 - (i / (LEAVES - 1)) * 0.35
        const leaf = 'M0 0 C 3.5 -4.6, 11 -4.6, 17 0 C 11 4.6, 3.5 4.6, 0 0 Z'
        return (
          <g key={i} fill={`url(#${id})`}>
            <path d={leaf} transform={`translate(${x} ${y}) rotate(${angle - 38}) scale(${s})`} />
            <path d={leaf} transform={`translate(${x} ${y}) rotate(${angle + 38}) scale(${s * 0.92})`} opacity="0.92" />
          </g>
        )
      })}
      <path d={leafTop()} fill={`url(#${id})`} />
    </svg>
  )
}

function leafTop() {
  const { x, y, angle } = bez(1)
  return `M${x} ${y} l${Math.cos((angle * Math.PI) / 180) * 7} ${Math.sin((angle * Math.PI) / 180) * 7} l-1.6 1.6 z`
}
