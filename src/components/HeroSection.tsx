import VineOverlay from './VineOverlay'
import CodeRain from './CodeRain'
import GeoLattice from './GeoLattice'
import { DIGITAL } from '../theme'

export default function HeroSection() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-x-clip pb-14 pt-32"
    >
      {/* live photo backdrop (clipped; only the vines spill past the hero's edge) */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src="/images/gallery/show-1.jpg"
          alt="VRDANT performing live behind the decks"
          className="h-full w-full object-cover object-[50%_20%] grayscale-[25%] saturate-[1.1] contrast-110 brightness-[0.85]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-concrete-950/80 via-concrete-950/20 to-moss-950/80" />
        <div className="absolute inset-0 bg-gradient-to-t from-moss-950 via-transparent via-40% to-transparent" />
        <div className="absolute inset-0 bg-fern-600/15 mix-blend-color" />
        <div className="glow-drift absolute -left-40 top-1/3 h-[28rem] w-[28rem] rounded-full bg-lime-500/20 blur-3xl" />
        <div className="glow-drift absolute left-[calc(50%-20rem)] top-[38%] h-[22rem] w-[40rem] rounded-full bg-fern-500/15 blur-3xl [animation-delay:-3s]" />
        <div className="glow-drift absolute -right-32 bottom-0 h-[24rem] w-[24rem] rounded-full bg-fern-400/20 blur-3xl [animation-delay:-6s]" />
        {/* last step: melt the photo and glows at the bottom edge into the page backdrop colour (moss-950) */}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-moss-950" />
      </div>

      {/* sharp concrete panel, cut at an angle, being overtaken from below */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-moss-950/70"
        style={{ clipPath: 'polygon(0 20%, 100% 55%, 100% 100%, 0 100%)' }}
      />

      {/* digital layer the vines are overtaking: code rain down the sides (clear behind the text)
          and a hex lattice with circuit traces along the floor */}
      {DIGITAL && (
        <>
          <CodeRain
            className="absolute inset-0 h-full w-full opacity-25 [mask-image:linear-gradient(to_right,#000_0%,#000_10%,transparent_28%,transparent_72%,#000_90%,#000_100%),linear-gradient(to_bottom,#000_60%,transparent_96%)] [mask-composite:intersect] md:opacity-30"
            density={0.25}
          />
          <GeoLattice className="absolute inset-x-0 bottom-0 h-[55%] opacity-70" />
        </>
      )}

      {/* seam killer: everything above (photo, panel, code, lattice) melts into the page backdrop
          colour at the hero's bottom edge, so the hero flows into About with no visible line */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-moss-950" />

      {/* overgrowth: vines climbing the sides */}
      <VineOverlay variant="climb" delay={0.4} className="pointer-events-none absolute -left-8 bottom-0 hidden h-[78%] w-auto opacity-85 sm:block" />
      <VineOverlay variant="climb" flip delay={0.9} className="pointer-events-none absolute -right-8 bottom-0 hidden h-[70%] w-auto opacity-75 sm:block" />

      <div className="relative mx-auto flex w-full max-w-6xl flex-col items-center px-6 pt-[22svh] text-center">
        <span className="section-label mb-4 drop-shadow-[0_1px_6px_rgba(0,0,0,0.9)]">Austin, TX &middot; DJ &amp; Producer</span>

        <h1 className="relative isolate w-full">
          {DIGITAL && (
            <GeoLattice
              variant="rings"
              className="absolute left-1/2 top-[85%] -z-10 aspect-square h-[175%] -translate-x-1/2 -translate-y-1/2 opacity-60"
            />
          )}
          <img
            src="/images/logo-white-transparent.png"
            alt=""
            className="mx-auto aspect-[2/1] w-[min(42rem,100%,72svh)] object-cover drop-shadow-[0_0_50px_rgba(10,11,10,0.9)]"
          />
          <span className="sr-only">VRDANT, Austin, Texas DJ and producer</span>
        </h1>

        <p className="mt-5 max-w-xl text-balance font-body text-base text-concrete-200 drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)] md:text-lg">
          Lush. Flourishing. Unrefined. VRDANT takes sharp, modern sound and lets the green grow
          straight through it.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
          <a href="#music" className="btn-primary">
            Listen Now
          </a>
          <a href="#booking" className="btn-secondary">
            Book VRDANT
          </a>
        </div>
      </div>
    </section>
  )
}
