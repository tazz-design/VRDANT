const PLATFORMS = [
  { name: 'SoundCloud', href: 'https://fgbjni.s.gy/sc-vrdant', note: 'Full-length DJ sets' },
]

export default function MusicSection() {
  return (
    <section id="music" className="relative scroll-mt-20 bg-moss-950 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="section-label">Music</span>
            <h2 className="mt-3 font-heading text-3xl font-bold uppercase tracking-tight text-concrete-50 md:text-4xl">
              Press play
            </h2>
          </div>
        </div>

        <div className="mt-12 grid max-w-md gap-5">
          {PLATFORMS.map((p) => (
            <a
              key={p.name}
              href={p.href}
              target="_blank"
              rel="noreferrer"
              className="group relative overflow-hidden border border-concrete-700/60 bg-concrete-900/60 p-6 transition-colors hover:border-lime-500/50"
              style={{ clipPath: 'polygon(0 0, 100% 0, 100% 88%, 88% 100%, 0 100%)' }}
            >
              <div className="absolute inset-0 origin-bottom-left scale-0 bg-fern-800/30 transition-transform duration-300 group-hover:scale-100" />
              <div className="relative">
                <h3 className="font-heading text-xl font-semibold text-concrete-50">{p.name}</h3>
                <p className="mt-2 font-body text-sm text-concrete-400">{p.note}</p>
                <span className="mt-6 inline-block font-mono text-xs uppercase tracking-[0.2em] text-lime-400">
                  Listen →
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
