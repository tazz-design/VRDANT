import VineOverlay from './VineOverlay'
import { useEffect, useState } from 'react'

const LINKS = [
  { href: '#about', label: 'About' },
  { href: '#music', label: 'Music' },
  { href: '#shows', label: 'Shows' },
  { href: '#live', label: 'Live' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#booking', label: 'Booking' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 backdrop-blur transition-colors duration-300 ${
        scrolled ? 'bg-concrete-950/90' : 'bg-concrete-950/75'
      }`}
    >
      {/* glowing green edge that separates the bar from the page; hero vines hang from it */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-lime-600/70 to-transparent" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -bottom-3 h-3 bg-gradient-to-b from-lime-600/15 to-transparent" />
      {/* small vines creeping sideways along the bar's edge, out from each corner */}
      <VineOverlay variant="runner" delay={0.3} className="pointer-events-none absolute left-0 top-[calc(100%-18px)] w-[min(34vw,420px)] opacity-80" />
      <VineOverlay variant="runner" flip delay={0.6} className="pointer-events-none absolute right-0 top-[calc(100%-18px)] w-[min(34vw,420px)] opacity-80" />
      <div className="relative mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <a href="#top" className="flex items-center gap-2">
          <img
            src="/images/logo-white-transparent.png"
            alt="VRDANT"
            className="aspect-[2/1] h-11 w-auto object-cover drop-shadow-[0_0_12px_rgba(112,208,32,0.35)] md:h-14"
          />
          <span className="sr-only">VRDANT</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-heading text-sm font-medium uppercase tracking-wide text-concrete-200 transition-colors hover:text-lime-400"
            >
              {link.label}
            </a>
          ))}
          <a href="#booking" className="btn-primary !px-5 !py-2 text-xs">
            Book VRDANT
          </a>
        </nav>

        <button
          className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <span className={`h-0.5 w-6 bg-concrete-100 transition-transform ${open ? 'translate-y-2 rotate-45' : ''}`} />
          <span className={`h-0.5 w-6 bg-concrete-100 transition-opacity ${open ? 'opacity-0' : ''}`} />
          <span className={`h-0.5 w-6 bg-concrete-100 transition-transform ${open ? '-translate-y-2 -rotate-45' : ''}`} />
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-concrete-700/60 bg-concrete-950 px-6 py-4 md:hidden">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="py-2 font-heading text-sm font-medium uppercase tracking-wide text-concrete-200 hover:text-lime-400"
            >
              {link.label}
            </a>
          ))}
          <a href="#booking" onClick={() => setOpen(false)} className="btn-primary mt-2 text-xs">
            Book VRDANT
          </a>
        </nav>
      )}
    </header>
  )
}
