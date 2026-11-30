const SHOWS = [
  { date: 'Feb 2027', city: 'Austin, TX', venue: 'Flame Funktion', status: 'Debut set' },
]

export default function ShowsSection() {
  return (
    <section id="shows" className="relative scroll-mt-20 bg-concrete-950 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="section-label">Shows</span>
            <h2 className="mt-3 font-heading text-3xl font-bold uppercase tracking-tight text-concrete-50 md:text-4xl">
              Upcoming dates
            </h2>
          </div>
        </div>

        <div className="mt-10 divide-y divide-concrete-700/60 border-y border-concrete-700/60">
          {SHOWS.map((show, i) => (
            <div
              key={i}
              className="grid grid-cols-[auto_1fr_auto] items-center gap-4 py-5 md:grid-cols-[120px_1fr_auto_auto]"
            >
              <span className="font-mono text-sm uppercase tracking-wide text-fern-400">{show.date}</span>
              <div>
                <p className="font-heading font-semibold text-concrete-50">{show.venue}</p>
                <p className="font-body text-sm text-concrete-400">{show.city}</p>
              </div>
              <span className="hidden font-body text-sm text-concrete-500 md:block">{show.status}</span>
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
