import Flora from './Flora'
export default function BookingSection() {
  return (
    <section id="booking" className="relative isolate scroll-mt-20 overflow-x-clip py-24">
      <Flora side="right" hang={false} />
      {/* soft moss wash from above (was a hard-edged angled panel) */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-transparent via-moss-900/40 to-transparent" />

      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <span className="section-label">Booking</span>
        <h2 className="mt-3 font-heading text-3xl font-bold uppercase tracking-tight text-concrete-50 md:text-4xl">
          Bring VRDANT to your event
        </h2>
        <p className="mt-4 font-body text-concrete-300">
          Clubs, festivals and private events in Austin and across Central Texas &mdash; send the details and VRDANT&rsquo;s team will follow up.
        </p>

        <form
          className="mt-10 grid gap-4 text-left md:grid-cols-2"
          onSubmit={(e) => e.preventDefault()}
        >
          <label className="flex flex-col gap-2">
            <span className="font-mono text-xs uppercase tracking-wide text-concrete-400">Name</span>
            <input
              type="text"
              name="name"
              autoComplete="name"
              className="border border-concrete-600/60 bg-concrete-950/60 px-4 py-3 font-body text-concrete-50 outline-none focus:border-lime-500"
              placeholder="Your name"
            />
          </label>

          <label className="flex flex-col gap-2">
            <span className="font-mono text-xs uppercase tracking-wide text-concrete-400">Email</span>
            <input
              type="email"
              name="email"
              autoComplete="email"
              className="border border-concrete-600/60 bg-concrete-950/60 px-4 py-3 font-body text-concrete-50 outline-none focus:border-lime-500"
              placeholder="you@example.com"
            />
          </label>

          <label className="flex flex-col gap-2 md:col-span-2">
            <span className="font-mono text-xs uppercase tracking-wide text-concrete-400">Event details</span>
            <textarea
              name="details"
              rows={4}
              className="border border-concrete-600/60 bg-concrete-950/60 px-4 py-3 font-body text-concrete-50 outline-none focus:border-lime-500"
              placeholder="Venue, date, event type, budget range..."
            />
          </label>

          <div className="md:col-span-2">
            <button type="submit" className="btn-primary w-full md:w-auto">
              Send Inquiry
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}
