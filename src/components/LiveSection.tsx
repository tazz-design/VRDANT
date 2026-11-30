export default function LiveSection() {
  return (
    <section id="live" className="relative scroll-mt-20 bg-concrete-900 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <span className="section-label">Live</span>
        <h2 className="mt-3 font-heading text-3xl font-bold uppercase tracking-tight text-concrete-50 md:text-4xl">
          From the booth
        </h2>

        <div
          className="relative mx-auto mt-12 aspect-[9/16] max-w-[280px] overflow-hidden sm:max-w-sm bg-concrete-800"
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
    </section>
  )
}
