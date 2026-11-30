export default function Footer() {
  return (
    <footer className="border-t border-concrete-800 bg-concrete-950 py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 text-center md:flex-row md:justify-between md:text-left">
        <img src="/images/logo-outline.png" alt="VRDANT" className="h-10 w-auto opacity-80" />

        <p className="font-mono text-xs uppercase tracking-wide text-concrete-600">
          Austin, Texas &middot; Central Texas
          <br />
          &copy; {new Date().getFullYear()} VRDANT. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
