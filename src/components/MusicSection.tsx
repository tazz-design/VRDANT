import Flora from './Flora'
// VRDANT's SoundCloud (the old fgbjni.s.gy/sc-vrdant short link led to a deleted account)
const SOUNDCLOUD_URL = 'https://soundcloud.com/vrdant_sounds'

export default function MusicSection() {
  return (
    <section id="music" className="relative isolate scroll-mt-20 py-24">
      <Flora side="right" />
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="section-label">Music</span>
            <h2 className="mt-3 font-heading text-3xl font-bold uppercase tracking-tight text-concrete-50 md:text-4xl">
              Press play
            </h2>
          </div>
        </div>

        {/* light green glow behind the player (the card's clipped corner would cut off a box-shadow) */}
        <div className="relative isolate mt-12 max-w-3xl">
          <div aria-hidden="true" className="glow-pulse pointer-events-none absolute -inset-4 -z-10 rounded-3xl bg-lime-500/15 blur-2xl" />
          <div
            className="relative overflow-hidden border border-fern-500/40 bg-concrete-900/70 backdrop-blur"
            style={{ clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 28px), calc(100% - 28px) 100%, 0 100%)' }}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-concrete-700/60 px-5 py-3">
              <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-concrete-300">
                <span className="h-2 w-2 animate-pulse rounded-full bg-lime-500 shadow-[0_0_10px_#70d020]" />
                Latest sets &middot; SoundCloud
              </span>
              <a
                href={SOUNDCLOUD_URL}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-xs uppercase tracking-[0.2em] text-lime-400 hover:text-lime-300"
              >
                Open on SoundCloud ↗
              </a>
            </div>
            <iframe
              title="VRDANT on SoundCloud"
              width="100%"
              height="320"
              allow="autoplay"
              loading="lazy"
              className="block border-0"
              src={`https://w.soundcloud.com/player/?url=${encodeURIComponent(SOUNDCLOUD_URL)}&color=%2370d020&auto_play=false&hide_related=true&show_comments=false&show_user=true&show_reposts=true&show_teaser=false&visual=false`}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
