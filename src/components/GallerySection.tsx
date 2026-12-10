import Flora from './Flora'
const PHOTOS = [
  { src: '/images/gallery/press-moon.jpg', alt: 'VRDANT looking up at the moon at dusk', wide: true },
  { src: '/images/gallery/show-1.jpg', alt: 'VRDANT performing live' },
  { src: '/images/gallery/press-profile.jpg', alt: 'VRDANT in profile against dark foliage' },
  { src: '/images/gallery/show-2.jpg', alt: 'VRDANT performing live' },
  { src: '/images/gallery/press-mural.jpg', alt: 'VRDANT in front of a colorful mural' },
  { src: '/images/gallery/show-3.jpg', alt: 'VRDANT performing live' },
  { src: '/images/gallery/press-ledge.jpg', alt: 'VRDANT sitting on a concrete ledge at sunset' },
]

const CLIPS = [
  'polygon(0 0, 100% 0, 100% 100%, 15% 100%)',
  'polygon(0 0, 100% 0, 100% 85%, 85% 100%, 0 100%)',
  undefined,
]

export default function GallerySection() {
  return (
    <section id="gallery" className="relative isolate scroll-mt-20 overflow-x-clip py-24">
      <Flora side="left" />
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="section-label">Gallery</span>
            <h2 className="mt-3 font-heading text-3xl font-bold uppercase tracking-tight text-concrete-50 md:text-4xl">
              Press &amp; live shots
            </h2>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
          {PHOTOS.map((p, i) => (
            <div
              key={p.src}
              className={`relative overflow-hidden bg-concrete-800 ${p.wide ? 'col-span-2 aspect-[2/1]' : 'aspect-square'}`}
              style={{ clipPath: CLIPS[i % CLIPS.length] }}
            >
              <img
                src={p.src}
                alt={p.alt}
                className="h-full w-full object-cover grayscale-[55%] contrast-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-moss-950/80 via-fern-800/10 to-transparent mix-blend-multiply" />
              <div className="absolute inset-0 bg-lime-500/10 mix-blend-color" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
