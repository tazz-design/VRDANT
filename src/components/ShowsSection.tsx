import Flora from './Flora'
const SHOWS = [
  { date: 'Feb 2027', city: 'Austin, TX', venue: 'Flame Funktion', status: 'Debut set' },
  { date: 'Apr 2027', city: 'Austin, TX', venue: 'Flowstorm', status: '' },
]

export default function ShowsSection() {
  return (
    <section id="shows" className="relative isolate scroll-mt-20 py-24">
      <Flora side="left" />
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="section-label">Shows</span>
            <h2 className="mt-3 font-heading text-3xl font-bold uppercase tracking-tight text-concrete-50 md:text-4xl">
              Upcoming dates
            </h2>
          </div>
        </div>

        <div className="mt-10 grid gap-4">
          {SHOWS.map((show, i) => (
            <div
              key={i}
              className="group relative grid grid-cols-[auto_1fr_auto] items-center gap-4 border border-fern-500/50 bg-concrete-900/70 px-5 py-5 shadow-[0_0_24px_-8px_rgba(112,208,32,0.35)] backdrop-blur-sm transition-colors hover:border-lime-400/80 hover:shadow-[0_0_32px_-6px_rgba(112,208,32,0.55)] md:grid-cols-[120px_1fr_auto_auto] md:px-7"
            >
              {/* lime accent bar and corner brackets */}
              <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1 bg-verdant-gradient" />
              <span aria-hidden="true" className="absolute -left-px -top-px h-3 w-3 border-l-2 border-t-2 border-lime-400" />
              <span aria-hidden="true" className="absolute -bottom-px -right-px h-3 w-3 border-b-2 border-r-2 border-lime-400" />

              <span className="font-mono text-sm uppercase tracking-wide text-lime-400">{show.date}</span>
              <div>
                <p className="font-heading font-semibold text-concrete-50">{show.venue}</p>
                <p className="font-body text-sm text-concrete-400">{show.city}</p>
              </div>
              <span className="hidden font-body text-sm text-concrete-400 md:block">{show.status}</span>
              <a
                href="#booking"
                className="justify-self-end font-heading text-xs font-semibold uppercase tracking-wide text-lime-400 hover:text-lime-300"
              >
                Info →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
