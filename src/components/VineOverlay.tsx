type VineOverlayProps = {
  className?: string
  flip?: boolean
}

/**
 * Decorative fern/vine cluster with drip details, echoing the emblem artwork.
 * Pure SVG so it can tint and scale freely over any sharp-edged panel.
 */
function Leaf({ transform, fill }: { transform: string; fill: string }) {
  return (
    <path
      d="M0 0 C 10 -6, 26 -6, 34 0 C 26 4, 10 4, 0 0 Z"
      fill={fill}
      transform={transform}
    />
  )
}

export default function VineOverlay({ className = '', flip = false }: VineOverlayProps) {
  return (
    <svg
      viewBox="0 0 300 160"
      className={className}
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
      aria-hidden="true"
    >
      {/* main stems */}
      <path
        d="M20 10 C 60 20, 70 50, 110 55 C 150 60, 170 40, 210 48 C 240 54, 250 70, 280 68"
        fill="none"
        stroke="#305417"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M30 5 C 50 40, 90 45, 100 75 C 108 95, 95 115, 100 140"
        fill="none"
        stroke="#243d12"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* leaf clusters */}
      <Leaf transform="translate(40,18) rotate(-20) scale(0.8)" fill="#5a9c3a" />
      <Leaf transform="translate(55,30) rotate(25) scale(0.65)" fill="#7cc257" />
      <Leaf transform="translate(85,48) rotate(-10) scale(0.9)" fill="#407020" />
      <Leaf transform="translate(115,52) rotate(40) scale(0.7)" fill="#5a9c3a" />
      <Leaf transform="translate(140,46) rotate(-30) scale(0.85)" fill="#7cc257" />
      <Leaf transform="translate(170,44) rotate(15) scale(0.6)" fill="#9ed47a" />
      <Leaf transform="translate(200,50) rotate(-18) scale(0.75)" fill="#407020" />
      <Leaf transform="translate(230,58) rotate(30) scale(0.65)" fill="#5a9c3a" />
      <Leaf transform="translate(70,20) rotate(60) scale(0.5)" fill="#a8e84c" />

      {/* hanging drips, matching the emblem's moss-drip accents */}
      <path d="M100 60 C 96 78, 96 92, 100 104 C 104 92, 104 78, 100 60 Z" fill="#70d020" opacity="0.9" />
      <path d="M150 50 C 147 64, 147 74, 150 84 C 153 74, 153 64, 150 50 Z" fill="#5a9c3a" opacity="0.85" />
      <path d="M215 52 C 211 68, 211 80, 215 92 C 219 80, 219 68, 215 52 Z" fill="#70d020" opacity="0.8" />
      <circle cx="100" cy="108" r="3" fill="#a8e84c" />
      <circle cx="150" cy="88" r="2.4" fill="#a8e84c" />
    </svg>
  )
}
