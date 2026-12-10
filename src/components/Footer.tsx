export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-b from-transparent to-concrete-950 pb-12 pt-24">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 text-center md:flex-row md:justify-between md:text-left">
        <img
          src="/images/logo-outline.png"
          alt="VRDANT"
          className="aspect-[2/1] h-24 w-auto object-cover opacity-90 drop-shadow-[0_0_18px_rgba(112,208,32,0.35)] md:h-32"
        />

        <p className="font-mono text-xs uppercase tracking-wide text-concrete-600">
          Austin, Texas &middot; Central Texas
          <br />
          &copy; {new Date().getFullYear()} VRDANT. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
