import { useEffect, useId, useRef, useState, type CSSProperties } from 'react'

/** Flat-top hexagon outline centred on (cx, cy). */
function hex(cx: number, cy: number, r: number) {
  const h = (Math.sqrt(3) / 2) * r
  return `M${cx - r} ${cy} L${cx - r / 2} ${cy - h} L${cx + r / 2} ${cy - h} L${cx + r} ${cy} L${cx + r / 2} ${cy + h} L${cx - r / 2} ${cy + h} Z`
}

// circuit traces (45° turns, like a PCB) that run up from the bottom edge into the scene
const TRACES: { d: string; end: [number, number] }[] = [
  { d: 'M60 600 V470 L110 420 H230 L270 380 V300', end: [270, 300] },
  { d: 'M180 600 V520 L220 480 H340', end: [340, 480] },
  { d: 'M420 600 V540 L460 500 H520 L560 460 V400', end: [560, 400] },
  { d: 'M780 600 V500 L740 460 H660', end: [660, 460] },
  { d: 'M960 600 V450 L1000 410 H1080 L1120 370 V280', end: [1120, 280] },
  { d: 'M1140 600 V530 L1100 490 H990', end: [990, 490] },
]

type GeoLatticeProps = {
  className?: string
  /** 'grid': hex lattice + circuit traces. 'rings': nested rotating hexagons (a crest behind a logo). */
  variant?: 'grid' | 'rings'
}

/**
 * Green geometric layer that sits with the vines: a faint hexagon lattice with circuit traces
 * that draw themselves in when scrolled into view (then nodes glow), or rotating hexagon rings.
 * All continuous motion is CSS transform/opacity on HTML wrappers, so it stays on the compositor.
 */
export default function GeoLattice({ className = '', variant = 'grid' }: GeoLatticeProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(false)
  const id = useId().replace(/:/g, '')

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setShown(true)
        io.disconnect()
      }
    })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  if (variant === 'rings') {
    return (
      <div ref={ref} aria-hidden="true" className={`geo ${shown ? 'geo--shown' : ''} pointer-events-none ${className}`}>
        <div className="geo-spin absolute inset-0">
          <svg viewBox="-210 -210 420 420" className="h-full w-full overflow-visible">
            <path d={hex(0, 0, 200)} fill="none" stroke="#70d020" strokeWidth="1.2" strokeOpacity="0.55" />
            <path d={hex(0, 0, 186)} fill="none" stroke="#a8e84c" strokeWidth="1" strokeOpacity="0.35" strokeDasharray="2 10" />
            {[0, 60, 120, 180, 240, 300].map((a) => (
              <circle key={a} cx={200 * Math.cos((a * Math.PI) / 180)} cy={200 * Math.sin((a * Math.PI) / 180)} r="3.5" fill="#a8e84c" />
            ))}
          </svg>
        </div>
        <div className="geo-spin geo-spin--rev absolute inset-[14%]">
          <svg viewBox="-210 -210 420 420" className="h-full w-full overflow-visible">
            <path d={hex(0, 0, 200)} transform="rotate(30)" fill="none" stroke="#5a9c3a" strokeWidth="1.4" strokeOpacity="0.5" strokeDasharray="28 14" />
          </svg>
        </div>
      </div>
    )
  }

  return (
    <div ref={ref} aria-hidden="true" className={`geo ${shown ? 'geo--shown' : ''} pointer-events-none ${className}`}>
      <svg viewBox="0 0 1200 600" preserveAspectRatio="xMidYMax slice" className="geo-breathe h-full w-full">
        <defs>
          <pattern id={`hex-${id}`} width="84" height="48.5" patternUnits="userSpaceOnUse">
            <path
              d={[hex(0, 0, 28), hex(84, 0, 28), hex(0, 48.5, 28), hex(84, 48.5, 28), hex(42, 24.25, 28)].join(' ')}
              fill="none"
              stroke="#5a9c3a"
              strokeWidth="0.8"
            />
          </pattern>
          {/* soft pool of visibility, faded on every edge so it never ends in a hard line */}
          <radialGradient id={`fade-${id}`} cx="50%" cy="65%" r="60%">
            <stop offset="0%" stopColor="#fff" stopOpacity="1" />
            <stop offset="100%" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`vfade-${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fff" stopOpacity="0" />
            <stop offset="30%" stopColor="#fff" stopOpacity="1" />
            <stop offset="75%" stopColor="#fff" stopOpacity="1" />
            <stop offset="100%" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <mask id={`mask-${id}`}>
            <rect width="1200" height="600" fill={`url(#fade-${id})`} />
          </mask>
          <mask id={`vmask-${id}`}>
            <rect width="1200" height="600" fill={`url(#vfade-${id})`} />
          </mask>
        </defs>

        <g mask={`url(#mask-${id})`}>
          <g mask={`url(#vmask-${id})`}>
          <rect width="1200" height="600" fill={`url(#hex-${id})`} opacity="0.5" />
          {TRACES.map((t, i) => (
            <g key={i}>
              <path
                className="geo-trace"
                d={t.d}
                pathLength={1}
                fill="none"
                stroke="#70d020"
                strokeWidth="1.6"
                strokeLinejoin="round"
                style={{ '--d': `${0.2 + i * 0.25}s` } as CSSProperties}
              />
              <circle
                className="geo-node"
                cx={t.end[0]}
                cy={t.end[1]}
                r="4"
                fill="#a8e84c"
                style={{ '--d': `${1.6 + i * 0.25}s` } as CSSProperties}
              />
            </g>
          ))}
          </g>
        </g>
      </svg>
    </div>
  )
}
