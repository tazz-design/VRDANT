import VineOverlay from './VineOverlay'
import CodeRain from './CodeRain'
import GeoLattice from './GeoLattice'
import { DIGITAL } from '../theme'

// faint leaf-outline wallpaper tile; it pans slowly so the backdrop never sits still
const LEAF_TILE = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240' fill='none' stroke='#7cc257' stroke-width='1.1'>
    <path d='M30 60c14-16 40-16 52 0-12 12-38 12-52 0z'/><path d='M30 60h52'/>
    <path d='M150 30c10-20 34-24 48-10-8 16-32 22-48 10z'/><path d='M150 30l48-10'/>
    <path d='M120 150c16-12 42-8 50 10-14 10-40 6-50-10z'/><path d='M120 150l50 10'/>
    <path d='M20 190c6-20 30-30 46-20-4 18-28 28-46 20z'/><path d='M20 190l46-20'/>
    <path d='M190 200c4-18 24-28 40-20-2 16-22 28-40 20z'/><path d='M190 200l40-20'/>
    <circle cx='100' cy='100' r='2' fill='#a8e84c' stroke='none'/><circle cx='210' cy='110' r='1.6' fill='#a8e84c' stroke='none'/>
  </svg>`,
)}")`

type FloraProps = {
  /** which wall the bigger growth favours, so neighbouring sections alternate */
  side?: 'left' | 'right'
  /** hanging tendrils from the section's top edge */
  hang?: boolean
}

/**
 * Ambient greenery behind a section: drifting green glows, a slow leaf wallpaper,
 * and vines growing up the walls. It runs 10rem past the section's bottom and fades out there,
 * so it blends into the next section instead of stopping at a hard edge. With DIGITAL on, the main vine climbs through a strip of
 * code rain and a hex/circuit lattice glows along the floor. Place as the first child of a `relative isolate` section.
 */
export default function Flora({ side = 'left', hang = true }: FloraProps) {
  const left = side === 'left'
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -bottom-40 -z-10 overflow-x-clip">
      <div
        className="absolute inset-0 overflow-hidden opacity-[0.14]"
        style={{
          maskImage: `radial-gradient(ellipse 70% 80% at ${left ? '10%' : '90%'} 60%, #000 10%, transparent 75%)`,
          WebkitMaskImage: `radial-gradient(ellipse 70% 80% at ${left ? '10%' : '90%'} 60%, #000 10%, transparent 75%)`,
        }}
      >
        <div
          className="leaf-pattern absolute -left-[240px] -top-[240px] bottom-0 right-0"
          style={{ backgroundImage: LEAF_TILE, backgroundSize: '240px 240px' }}
        />
      </div>
      <div
        className={`glow-drift absolute top-1/4 h-[26rem] w-[26rem] rounded-full bg-fern-500/25 blur-3xl ${
          left ? '-left-40' : '-right-40'
        }`}
      />
      <div
        className={`glow-drift absolute bottom-0 h-[20rem] w-[20rem] rounded-full bg-lime-500/15 blur-3xl [animation-delay:-8s] ${
          left ? 'right-[15%]' : 'left-[15%]'
        }`}
      />

      {DIGITAL && (
        <>
          <CodeRain
            size={14}
            density={0.4}
            fps={20}
            className={`absolute inset-y-0 h-full w-[34%] opacity-40 md:w-[24%] md:opacity-50 ${
              left
                ? 'left-0 [mask-image:linear-gradient(to_right,#000_40%,transparent),linear-gradient(to_bottom,transparent,#000_20%,#000_80%,transparent)] [mask-composite:intersect]'
                : 'right-0 [mask-image:linear-gradient(to_left,#000_40%,transparent),linear-gradient(to_bottom,transparent,#000_20%,#000_80%,transparent)] [mask-composite:intersect]'
            }`}
          />
          <GeoLattice className="absolute inset-x-0 bottom-0 h-[60%] opacity-45" />
        </>
      )}

      <VineOverlay
        variant="climb"
        flip={!left}
        className={`absolute bottom-40 h-[40%] max-h-[620px] w-auto opacity-40 md:h-[85%] md:opacity-80 ${left ? '-left-10' : '-right-10'}`}
      />
      <VineOverlay
        variant="climb"
        flip={left}
        delay={0.8}
        className={`absolute bottom-40 hidden h-[40%] max-h-[340px] w-auto opacity-55 md:block ${left ? '-right-10' : '-left-10'}`}
      />
      {hang && (
        <>
          <VineOverlay
            variant="hang"
            flip={!left}
            delay={0.4}
            className={`absolute -top-3 w-24 opacity-60 md:w-32 ${left ? 'right-[12%]' : 'left-[12%]'}`}
          />
          <VineOverlay
            variant="hang"
            delay={1.1}
            className={`absolute -top-5 hidden w-20 opacity-35 lg:block ${left ? 'right-[34%]' : 'left-[34%]'}`}
          />
        </>
      )}
    </div>
  )
}
