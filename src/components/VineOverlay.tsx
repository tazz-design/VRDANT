import { useEffect, useRef, useState, type CSSProperties } from 'react'

type Pt = [number, number]
/** A stem is a chain of cubic curves: a start point, then [control, control, end] triples. */
type Stem = { pts: Pt[]; width: number; color: string; leaves: number; drips?: number[] }
type Shape = { viewBox: string; origin: string; stems: Stem[] }

export type VineVariant = 'sprawl' | 'hang' | 'climb' | 'runner'

const SHAPES: Record<VineVariant, Shape> = {
  // low, wide cluster that creeps along a ledge
  sprawl: {
    viewBox: '0 0 300 160',
    origin: '20px 10px',
    stems: [
      { pts: [[20, 10], [60, 20], [70, 50], [110, 55], [150, 60], [170, 40], [210, 48], [240, 54], [250, 70], [280, 68]], width: 3, color: '#305417', leaves: 13, drips: [0.36, 0.64] },
      { pts: [[30, 5], [50, 40], [90, 45], [100, 75], [108, 95], [95, 115], [100, 140]], width: 2.5, color: '#243d12', leaves: 7, drips: [1] },
    ],
  },
  // tendrils dangling from an edge above
  hang: {
    viewBox: '0 0 200 340',
    origin: '100px 0px',
    stems: [
      { pts: [[100, 0], [80, 60], [130, 110], [105, 170], [85, 220], [120, 260], [100, 320]], width: 3, color: '#305417', leaves: 14, drips: [1] },
      { pts: [[100, 0], [140, 40], [160, 90], [150, 150], [142, 190], [165, 215], [158, 250]], width: 2.2, color: '#243d12', leaves: 9, drips: [1] },
      { pts: [[100, 0], [60, 30], [40, 80], [52, 130]], width: 2, color: '#28401d', leaves: 5, drips: [1] },
    ],
  },
  // thin runner that creeps sideways along an edge
  runner: {
    viewBox: '0 0 420 44',
    origin: '0px 18px',
    stems: [
      { pts: [[0, 18], [60, 8], [110, 30], [170, 20], [230, 10], [280, 30], [340, 22], [370, 18], [395, 14], [418, 20]], width: 2, color: '#407020', leaves: 22, drips: [0.3, 0.72] },
      { pts: [[0, 22], [50, 34], [100, 14], [150, 26], [180, 32], [205, 20], [225, 26]], width: 1.4, color: '#305417', leaves: 9 },
    ],
  },
  // a tall vine climbing up from the ground
  climb: {
    viewBox: '0 0 180 420',
    origin: '90px 420px',
    stems: [
      { pts: [[90, 420], [40, 360], [130, 300], [85, 240], [45, 185], [120, 130], [80, 60], [70, 30], [90, 15], [100, 5]], width: 3.2, color: '#305417', leaves: 18 },
      { pts: [[90, 420], [140, 380], [150, 330], [120, 290], [100, 260], [150, 230], [140, 190]], width: 2.2, color: '#243d12', leaves: 8, drips: [1] },
    ],
  },
}

const LEAF_COLORS = ['#5a9c3a', '#7cc257', '#407020', '#9ed47a', '#5a9c3a', '#a8e84c']
const GROW_SECONDS = 2.4

function toPath(pts: Pt[]) {
  let d = `M${pts[0][0]} ${pts[0][1]}`
  for (let i = 1; i < pts.length; i += 3) {
    d += ` C${pts[i][0]} ${pts[i][1]} ${pts[i + 1][0]} ${pts[i + 1][1]} ${pts[i + 2][0]} ${pts[i + 2][1]}`
  }
  return d
}

/** Point and heading (degrees) at t ∈ [0, 1] along the whole stem. */
function pointAt(pts: Pt[], t: number) {
  const n = (pts.length - 1) / 3
  const s = Math.min(Math.floor(t * n), n - 1)
  const u = t * n - s
  const [p0, p1, p2, p3] = [pts[s * 3], pts[s * 3 + 1], pts[s * 3 + 2], pts[s * 3 + 3]]
  const m = 1 - u
  const x = m ** 3 * p0[0] + 3 * m * m * u * p1[0] + 3 * m * u * u * p2[0] + u ** 3 * p3[0]
  const y = m ** 3 * p0[1] + 3 * m * m * u * p1[1] + 3 * m * u * u * p2[1] + u ** 3 * p3[1]
  const dx = 3 * m * m * (p1[0] - p0[0]) + 6 * m * u * (p2[0] - p1[0]) + 3 * u * u * (p3[0] - p2[0])
  const dy = 3 * m * m * (p1[1] - p0[1]) + 6 * m * u * (p2[1] - p1[1]) + 3 * u * u * (p3[1] - p2[1])
  return { x, y, angle: (Math.atan2(dy, dx) * 180) / Math.PI }
}

/** Stable pseudo-random 0..1, so leaves look organic but never reshuffle between renders. */
const rand = (seed: number) => {
  const v = Math.sin(seed * 12.9898) * 43758.5453
  return v - Math.floor(v)
}

type VineOverlayProps = {
  className?: string
  style?: CSSProperties
  flip?: boolean
  variant?: VineVariant
  /** seconds to wait (after scrolling into view) before this vine starts growing */
  delay?: number
}

/**
 * Animated vine: stems draw themselves in when scrolled into view, leaves unfurl along them,
 * moss drips form and shed droplets, and the whole plant keeps swaying afterwards.
 *
 * Smoothness: once grown, nothing inside the SVG animates. The continuous motion (sway, bend,
 * falling drops) is CSS transforms on HTML layers, which the browser runs on the compositor
 * without repainting the vine, and it pauses whenever the vine is off-screen.
 */
export default function VineOverlay({ className = '', style, flip = false, variant = 'sprawl', delay = 0 }: VineOverlayProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [grown, setGrown] = useState(false)
  const [live, setLive] = useState(false)
  const shape = SHAPES[variant]
  const [, , vw, vh] = shape.viewBox.split(' ').map(Number)
  const [ox, oy] = shape.origin.split(' ').map((v) => parseFloat(v))
  const originX = ((flip ? vw - ox : ox) / vw) * 100
  const originY = (oy / vh) * 100

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        setLive(entry.isIntersecting)
        if (entry.isIntersecting) setGrown(true)
      },
      { threshold: 0.05 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // each vine gets its own tempo and phase so a wall of them never moves in lockstep
  const seed = delay * 7 + vw / 37 + (flip ? 3 : 0)
  const sway = 6.5 + rand(seed) * 3.5
  const origin = `${originX.toFixed(2)}% ${originY.toFixed(2)}%`

  const drops: { x: number; y: number; d: number }[] = []

  const paths = shape.stems.map((stem, si) => {
    const stemDelay = delay + si * 0.35
    return (
      <g key={si}>
        <path
          className="vine-stem"
          d={toPath(stem.pts)}
          pathLength={1}
          fill="none"
          stroke={stem.color}
          strokeWidth={stem.width}
          strokeLinecap="round"
          style={{ '--d': `${stemDelay}s` } as CSSProperties}
        />

        {Array.from({ length: stem.leaves }, (_, li) => {
          const t = (li + 0.6) / (stem.leaves + 0.3)
          const p = pointAt(stem.pts, t)
          const side = li % 2 ? 1 : -1
          const r = rand(si * 31 + li * 7 + 1)
          const rot = p.angle + side * (40 + r * 30)
          const scale = 0.5 + r * 0.45
          return (
            <g key={li} transform={`translate(${p.x.toFixed(1)},${p.y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${scale.toFixed(2)})`}>
              <path
                className="vine-leaf"
                d="M0 0 C 10 -6, 26 -6, 34 0 C 26 4, 10 4, 0 0 Z"
                fill={LEAF_COLORS[(li + si) % LEAF_COLORS.length]}
                style={{ '--d': `${stemDelay + t * GROW_SECONDS * 0.9}s` } as CSSProperties}
              />
            </g>
          )
        })}

        {stem.drips?.map((dt, di) => {
          const p = pointAt(stem.pts, dt)
          const len = 0.8 + rand(si * 13 + di) * 0.5
          const dripDelay = stemDelay + dt * GROW_SECONDS
          drops.push({ x: flip ? vw - p.x : p.x, y: p.y + 40 * len, d: dripDelay + 1.2 + di * 0.9 + rand(seed + di) })
          return (
            <g key={`d${di}`} transform={`translate(${p.x.toFixed(1)},${p.y.toFixed(1)}) scale(${len.toFixed(2)})`}>
              <path
                className="vine-drip"
                d="M0 0 C -4 14, -4 26, 0 38 C 4 26, 4 14, 0 0 Z"
                fill="#70d020"
                opacity="0.9"
                style={{ '--d': `${dripDelay}s` } as CSSProperties}
              />
            </g>
          )
        })}
      </g>
    )
  })

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`vine ${grown ? 'vine--grown' : ''} ${live ? 'vine--live' : ''} ${className}`}
      style={
        {
          ...style,
          aspectRatio: `${vw} / ${vh}`,
          transformOrigin: origin,
          '--sway': `${sway.toFixed(2)}s`,
          '--phase': `${(-rand(seed + 1) * sway).toFixed(2)}s`,
        } as CSSProperties
      }
    >
      <svg viewBox={shape.viewBox} className="vine-svg" style={{ transformOrigin: origin }}>
        <g transform={flip ? `translate(${vw} 0) scale(-1 1)` : undefined}>{paths}</g>
      </svg>
      {drops.map((drop, i) => (
        <span
          key={i}
          className="vine-drop"
          style={
            {
              left: `${((drop.x / vw) * 100).toFixed(2)}%`,
              top: `${((drop.y / vh) * 100).toFixed(2)}%`,
              '--dd': `${drop.d.toFixed(2)}s`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  )
}
