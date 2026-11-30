import VineOverlay from './VineOverlay'

export default function HeroSection() {
  return (
    <section id="top" className="relative overflow-hidden bg-concrete-950 pt-32">
      {/* live photo backdrop */}
      <div className="absolute inset-0">
        <img
          src="/images/gallery/show-1.jpg"
          alt="VRDANT performing live behind the decks"
          className="h-full w-full object-cover object-[50%_20%] grayscale-[45%] contrast-110 brightness-[0.65]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-concrete-950/90 via-concrete-950/40 to-moss-950/90" />
        <div className="absolute inset-0 bg-gradient-to-t from-moss-950 via-transparent to-transparent" />
        <div className="absolute inset-0 bg-fern-700/15 mix-blend-color" />
      </div>

      {/* sharp concrete panel, cut at an angle, being overtaken from below */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-moss-950/80"
        style={{ clipPath: 'polygon(0 20%, 100% 55%, 100% 100%, 0 100%)' }}
      />

      <VineOverlay className="pointer-events-none absolute -left-6 bottom-0 w-64 opacity-90 md:w-80" />
      <VineOverlay flip className="pointer-events-none absolute -right-6 bottom-6 w-56 opacity-80 md:w-72" />

      <div className="relative mx-auto flex max-w-6xl flex-col items-center px-6 pb-28 pt-10 text-center">
        <span className="section-label mb-6">Austin, TX &middot; DJ &amp; Producer</span>

        <h1 className="w-full max-w-xl md:max-w-2xl">
          <img
            src="/images/logo-white-transparent.png"
            alt=""
            className="w-full drop-shadow-[0_0_50px_rgba(10,11,10,0.9)]"
          />
          <span className="sr-only">VRDANT, Austin, Texas DJ and producer</span>
        </h1>

        <p className="mt-8 max-w-xl text-balance font-body text-base text-concrete-200 drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)] md:text-lg">
          Lush. Flourishing. Unrefined. VRDANT takes sharp, modern sound and lets the green grow
          straight through it.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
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
