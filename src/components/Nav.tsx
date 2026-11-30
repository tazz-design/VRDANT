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
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? 'bg-concrete-950/90 backdrop-blur border-b border-concrete-700/60' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-2">
          <img src="/images/logo-white-on-black.png" alt="VRDANT" className="h-9 w-9 rounded-sm" />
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
