import Flora from './Flora'
export default function AboutSection() {
  return (
    <section id="about" className="relative isolate scroll-mt-20 py-24">
      <Flora side="left" />
      <div className="mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-[auto_1fr] md:items-center">
        <div className="relative mx-auto w-64 shrink-0 md:w-80">
          <div
            className="aspect-[2/3] overflow-hidden bg-concrete-800"
            style={{ clipPath: 'polygon(0 0, 100% 0, 100% 92%, 88% 100%, 0 100%)' }}
          >
            <img
              src="/images/about-portrait.jpg"
              alt="Austin DJ VRDANT seated on a picnic table in front of a graffiti wall"
              className="h-full w-full object-cover"
            />
          </div>
          <img
            src="/images/emblem-crest-vines.png"
            alt="VRDANT emblem: a concrete crest overtaken by ferns and vines"
            className="absolute -right-5 -top-5 w-24 rounded-sm shadow-lg md:w-28"
          />
        </div>

        <div>
          <span className="section-label">About</span>
          <h2 className="mt-3 font-heading text-3xl font-bold uppercase tracking-tight text-concrete-50 md:text-4xl">
            Concrete doesn&rsquo;t stand a chance
          </h2>

          <p className="mt-5 max-w-2xl font-body leading-relaxed text-concrete-300">
            VRDANT builds sets the way moss takes a building: slow, then all at once. Rigid,
            structured rhythms get pulled apart by something greener and more alive underneath
            dark dub and trap foundations with organic, flourishing texture growing through every
            crack. Naive to genre lines, VRDANT lets the vines decide where the set goes next.
          </p>

          <p className="mt-4 max-w-2xl font-body leading-relaxed text-concrete-400">
            Based in Austin, Texas, VRDANT plays club nights, warehouse parties, festival stages and
            private events across Central Texas, from Austin, Round Rock and San Marcos down to San
            Antonio. Booking is open for dates throughout Texas.
          </p>
        </div>
      </div>
    </section>
  )
}
