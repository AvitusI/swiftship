import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Logo } from '../components/Logo'
import { Icon } from '../components/ui/Icon'
import { SHIPMENT_STATUS_LABEL } from '../lib/format'

const CITIES = [
  'Dar es Salaam',
  'Morogoro',
  'Dodoma',
  'Arusha',
  'Mwanza',
  'Mbeya',
  'Tanga',
  'Zanzibar',
]

export function Landing() {
  const navigate = useNavigate()
  const [trackNo, setTrackNo] = useState('')

  return (
    <div className="min-h-svh bg-white">
      {/* Nav */}
      <header className="border-b border-ink-100">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Logo />
          <nav className="flex items-center gap-1 sm:gap-2">
            <Link to="/track" className="btn btn-ghost btn-sm hidden sm:inline-flex">
              Track a parcel
            </Link>
            <Link to="/login" className="btn btn-ghost btn-sm">
              Sign in
            </Link>
            <Link to="/register" className="btn btn-dark btn-sm">
              Get started
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="grid-light absolute inset-0 [mask-image:linear-gradient(to_bottom,white,transparent)]" />
        <div className="absolute -bottom-24 -left-24 size-80 rounded-full bg-brand-200/40 blur-3xl" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:py-24">
          {/* Copy */}
          <div>
            <p className="flex items-center gap-2.5 text-sm font-semibold tracking-wide text-brand-700">
              <span className="h-px w-8 bg-brand-500" />
              REAL-TIME DELIVERY TRACKING
            </p>
            <h1 className="mt-5 font-display text-5xl font-bold leading-[1.02] tracking-tight text-ink-900 sm:text-6xl">
              Know where every parcel is
              <span className="relative whitespace-nowrap text-brand-600">
                {' '}before
                <svg
                  className="absolute -bottom-1 left-0 w-full"
                  viewBox="0 0 120 8"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2 5.5C30 2 90 2 118 5.5"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    className="text-brand-300"
                  />
                </svg>
              </span>{' '}
              your customer asks.
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink-500">
              SwiftShip puts dispatchers, drivers and customers on one shared
              view of every delivery — from the first pickup scan in Dar es
              Salaam to the signature at the door in Arusha.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link to="/register" className="btn btn-primary">
                Start shipping <Icon name="arrowRight" size={16} />
              </Link>
              <Link to="/login" className="btn btn-outline">
                Explore the demo
              </Link>
            </div>

            {/* Public track */}
            <form
              onSubmit={(e) => {
                e.preventDefault()
                if (trackNo.trim())
                  navigate(`/track?n=${encodeURIComponent(trackNo.trim())}`)
              }}
              className="mt-8 flex max-w-md items-center gap-2 rounded-xl border border-ink-200 bg-white p-1.5 shadow-card"
            >
              <Icon name="search" size={17} className="ml-2.5 text-ink-400" />
              <input
                value={trackNo}
                onChange={(e) => setTrackNo(e.target.value)}
                placeholder="Track a parcel — e.g. SS-1A2B3C4D"
                className="flex-1 bg-transparent text-sm text-ink-900 placeholder-ink-400 outline-none"
              />
              <button className="btn btn-dark btn-sm">Track</button>
            </form>
          </div>

          {/* Product preview */}
          <div className="relative">
            <ShipmentPreview />
          </div>
        </div>
      </section>

      {/* City marquee */}
      <section className="border-y border-ink-100 bg-ink-950 py-4">
        <div className="flex items-center gap-6 overflow-hidden">
          <div className="flex shrink-0 animate-marquee items-center gap-6 whitespace-nowrap">
            {[...CITIES, ...CITIES].map((c, i) => (
              <span key={i} className="flex items-center gap-6">
                <span className="font-display text-sm font-semibold uppercase tracking-widest text-ink-300">
                  {c}
                </span>
                <Icon name="truck" size={14} className="text-brand-500" />
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Bento features */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold text-ink-900 sm:text-4xl">
            The whole operation, on one board
          </h2>
          <p className="mt-3 text-ink-500">
            Everything a courier team needs — access control, a strict parcel
            lifecycle, and tracking anyone can follow.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {/* Lifecycle — wide */}
          <div className="card p-7 md:col-span-2">
            <div className="flex items-center gap-2 text-brand-700">
              <Icon name="route" size={18} />
              <span className="text-sm font-semibold">Validated lifecycle</span>
            </div>
            <h3 className="mt-3 text-xl font-bold text-ink-900">
              A parcel can never skip a step
            </h3>
            <p className="mt-1.5 text-sm text-ink-500">
              A state machine enforces every stage. Illegal jumps are rejected at
              the API — the UI only ever offers what's actually allowed next.
            </p>
            <div className="mt-6 flex items-center gap-1.5 overflow-x-auto pb-1">
              {(['created', 'assigned', 'picked_up', 'in_transit', 'out_for_delivery', 'delivered'] as const).map(
                (s, i, arr) => (
                  <div key={s} className="flex flex-1 items-center gap-1.5">
                    <div className="flex min-w-max flex-col items-center gap-1.5">
                      <div
                        className={`grid size-7 place-items-center rounded-full text-xs ${
                          i <= 3 ? 'bg-brand-500 text-white' : 'bg-ink-100 text-ink-400'
                        }`}
                      >
                        {i <= 3 ? <Icon name="check" size={13} /> : i + 1}
                      </div>
                      <span className="text-[10px] font-medium text-ink-500">
                        {SHIPMENT_STATUS_LABEL[s]}
                      </span>
                    </div>
                    {i < arr.length - 1 && (
                      <div
                        className={`h-0.5 flex-1 rounded ${i < 3 ? 'bg-brand-500' : 'bg-ink-100'}`}
                      />
                    )}
                  </div>
                ),
              )}
            </div>
          </div>

          {/* Roles */}
          <div className="card p-7">
            <div className="flex items-center gap-2 text-brand-700">
              <Icon name="shield" size={18} />
              <span className="text-sm font-semibold">Role-based access</span>
            </div>
            <h3 className="mt-3 text-xl font-bold text-ink-900">
              Everyone sees their slice
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {['Admin', 'Dispatcher', 'Driver', 'Customer'].map((r) => (
                <span
                  key={r}
                  className="badge bg-ink-50 text-ink-700 ring-1 ring-ink-100"
                >
                  <Icon name="user" size={12} /> {r}
                </span>
              ))}
            </div>
            <p className="mt-4 text-sm text-ink-500">
              Customers see their own parcels, drivers see their runs, staff see
              it all.
            </p>
          </div>

          {/* Public tracking */}
          <div className="card p-7">
            <div className="flex items-center gap-2 text-brand-700">
              <Icon name="search" size={18} />
              <span className="text-sm font-semibold">Public tracking</span>
            </div>
            <h3 className="mt-3 text-xl font-bold text-ink-900">
              A link, no login
            </h3>
            <div className="mt-4 flex items-center gap-2 rounded-lg border border-ink-200 bg-ink-50 px-3 py-2">
              <Icon name="package" size={15} className="text-ink-400" />
              <span className="font-mono text-sm text-ink-700">SS-8F3A1C7B</span>
              <span className="ml-auto badge bg-sky-100 text-sky-700">
                In transit
              </span>
            </div>
            <p className="mt-4 text-sm text-ink-500">
              Recipients follow along with sensitive details hidden.
            </p>
          </div>

          {/* Audit — wide */}
          <div className="card p-7 md:col-span-2">
            <div className="flex items-center gap-2 text-brand-700">
              <Icon name="clock" size={18} />
              <span className="text-sm font-semibold">Immutable history</span>
            </div>
            <h3 className="mt-3 text-xl font-bold text-ink-900">
              Every scan, timestamped forever
            </h3>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              {[
                ['In transit', 'Morogoro · 10:24'],
                ['Picked up', 'Dar es Salaam · 08:10'],
                ['Assigned', 'Warehouse · 07:55'],
              ].map(([t, m]) => (
                <div
                  key={t}
                  className="rounded-xl border border-ink-100 bg-ink-50 p-3"
                >
                  <div className="flex items-center gap-1.5 text-sm font-semibold text-ink-800">
                    <span className="size-1.5 rounded-full bg-brand-500" /> {t}
                  </div>
                  <p className="mt-1 text-xs text-ink-400">{m}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Route steps */}
      <section className="bg-ink-50 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="font-display text-3xl font-bold text-ink-900">
            How a parcel moves
          </h2>
          <div className="relative mt-12 grid gap-8 md:grid-cols-3">
            {/* dashed connector */}
            <div
              className="absolute left-0 right-0 top-6 hidden border-t-2 border-dashed border-ink-200 md:block"
              aria-hidden="true"
            />
            {[
              ['pin', 'Book', 'A customer creates a shipment and instantly gets a tracking number.'],
              ['truck', 'Dispatch', 'A dispatcher assigns a driver and a vehicle with enough capacity.'],
              ['check', 'Deliver', 'The driver scans each stage from the road until the parcel arrives.'],
            ].map(([icon, title, body], i) => (
              <div key={title} className="relative">
                <div className="relative z-10 grid size-12 place-items-center rounded-2xl bg-ink-900 text-white shadow-card">
                  <Icon name={icon as 'pin'} size={22} />
                  <span className="absolute -right-1.5 -top-1.5 grid size-5 place-items-center rounded-full bg-brand-500 text-[10px] font-bold text-white">
                    {i + 1}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-bold text-ink-900">{title}</h3>
                <p className="mt-1.5 max-w-xs text-sm text-ink-500">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="relative overflow-hidden rounded-3xl bg-ink-950 px-8 py-14">
          <div className="grid-hero absolute inset-0" />
          <div className="absolute -right-16 -top-16 size-64 rounded-full bg-brand-500/20 blur-3xl" />
          <div className="relative flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-display text-3xl font-bold text-white">
                Try the whole thing in a minute
              </h2>
              <p className="mt-2 max-w-md text-ink-300">
                Jump into the demo dashboard as a dispatcher, driver or
                customer — no setup.
              </p>
            </div>
            <Link to="/register" className="btn btn-primary shrink-0">
              Create your account <Icon name="arrowRight" size={16} />
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-ink-100">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
          <Logo size="sm" />
          <p className="text-sm text-ink-400">
            Built with FastAPI + React · a portfolio project by Avitus Ibrahim.
          </p>
        </div>
      </footer>
    </div>
  )
}

/** A realistic "live shipment" widget — shows off the actual product language. */
function ShipmentPreview() {
  return (
    <div className="relative">
      {/* stacked card behind for depth */}
      <div className="absolute -right-3 -top-3 h-full w-full rounded-2xl border border-ink-100 bg-white/60" />

      <div className="relative card overflow-hidden p-5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-ink-400">Live shipment</span>
          <span className="badge bg-emerald-50 text-emerald-600">
            <span className="size-1.5 rounded-full bg-emerald-500" /> On schedule
          </span>
        </div>

        <div className="mt-2 flex items-center justify-between">
          <span className="font-mono text-lg font-bold text-ink-900">
            SS-8F3A1C7B
          </span>
          <span className="badge bg-sky-100 text-sky-700">In transit</span>
        </div>

        {/* Route */}
        <div className="mt-5">
          <div className="flex items-center justify-between text-xs font-medium text-ink-500">
            <span className="flex items-center gap-1">
              <Icon name="pin" size={12} className="text-brand-600" /> Dar es Salaam
            </span>
            <span className="flex items-center gap-1">
              Arusha <Icon name="pin" size={12} className="text-ink-400" />
            </span>
          </div>
          <div className="relative mt-2 h-8">
            <div className="absolute top-1/2 left-1 right-1 h-0.5 -translate-y-1/2 rounded bg-ink-100" />
            <div className="absolute top-1/2 left-1 h-0.5 w-[62%] -translate-y-1/2 rounded bg-brand-500" />
            <div className="absolute left-0 top-1/2 size-3 -translate-y-1/2 rounded-full bg-brand-500 ring-4 ring-brand-100" />
            <div className="absolute right-0 top-1/2 size-3 -translate-y-1/2 rounded-full border-2 border-ink-300 bg-white" />
            <div className="animate-truck absolute top-1/2 grid size-7 -translate-y-1/2 place-items-center rounded-lg bg-ink-900 text-white shadow-card">
              <Icon name="truck" size={14} />
            </div>
          </div>
          <p className="mt-1 text-right text-xs text-ink-400">
            ETA tomorrow · 4:30 PM
          </p>
        </div>

        <div className="my-4 border-t border-ink-100" />

        {/* Mini timeline */}
        <ul className="space-y-3">
          {[
            ['In transit', 'Morogoro · 10:24', true],
            ['Picked up', 'Dar es Salaam · 08:10', false],
          ].map(([t, m, active]) => (
            <li key={t as string} className="flex items-center gap-3">
              <span
                className={`grid size-6 shrink-0 place-items-center rounded-full ${
                  active ? 'bg-brand-500 text-white' : 'bg-ink-100 text-ink-400'
                }`}
              >
                <Icon name={active ? 'bolt' : 'check'} size={12} />
              </span>
              <span className="text-sm font-semibold text-ink-800">{t}</span>
              <span className="ml-auto text-xs text-ink-400">{m}</span>
            </li>
          ))}
        </ul>

        <div className="mt-4 flex items-center gap-2 rounded-xl bg-ink-50 p-2.5">
          <div className="grid size-8 place-items-center rounded-full bg-brand-500 text-xs font-bold text-white">
            NM
          </div>
          <div className="text-sm">
            <p className="font-semibold text-ink-800">Neema Mushi</p>
            <p className="text-xs text-ink-400">Recipient · +255 700 111 222</p>
          </div>
        </div>
      </div>
    </div>
  )
}
