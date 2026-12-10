import Flora from './Flora'
export default function LiveSection() {
  return (
    <section id="live" className="relative isolate scroll-mt-20 py-24">
      <Flora side="right" />
      <div className="mx-auto max-w-6xl px-6">
        <span className="section-label">Live</span>
        <h2 className="mt-3 font-heading text-3xl font-bold uppercase tracking-tight text-concrete-50 md:text-4xl">
          From the booth
        </h2>

        {/* green glow pooling under and behind the video */}
        <div className="relative isolate mx-auto mt-12 max-w-[280px] sm:max-w-sm">
          <div aria-hidden="true" className="glow-pulse pointer-events-none absolute -inset-x-10 -bottom-12 top-1/3 -z-10 rounded-full bg-lime-500/30 blur-3xl" />
          <div aria-hidden="true" className="glow-pulse pointer-events-none absolute -bottom-8 left-[-15%] -z-10 h-16 w-[130%] rounded-[50%] bg-lime-400/45 blur-2xl [animation-delay:-2s]" />
          <div
            className="relative aspect-[9/16] w-full overflow-hidden bg-concrete-800"
            style={{ clipPath: 'polygon(0 0, 100% 0, 100% 92%, 88% 100%, 0 100%)' }}
          >
            <video
              src="/videos/live-1.mp4"
              poster="/videos/live-1-poster.jpg"
              aria-label="VRDANT live on the decks under projected visuals"
              className="h-full w-full object-cover"
              autoPlay
              muted
              loop
              playsInline
              controls
              preload="metadata"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
