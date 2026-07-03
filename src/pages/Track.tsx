import { useEffect, useState, type FormEvent } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { api, ApiError } from '../lib/api'
import type { PublicTracking } from '../lib/types'
import { SHIPMENT_STATUS_LABEL, formatDate } from '../lib/format'
import { Logo } from '../components/Logo'
import { StatusBadge } from '../components/ui/StatusBadge'
import { Icon } from '../components/ui/Icon'
import { Spinner } from '../components/ui/Spinner'

export function Track() {
  const [params, setParams] = useSearchParams()
  const [value, setValue] = useState(params.get('n') ?? '')
  const [result, setResult] = useState<PublicTracking | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  async function lookup(n: string) {
    setBusy(true)
    setError(null)
    setResult(null)
    try {
      setResult(await api.get<PublicTracking>(`/track/${encodeURIComponent(n)}`))
    } catch (e) {
      setError(
        e instanceof ApiError && e.status === 404
          ? `No shipment found for “${n}”.`
          : e instanceof ApiError
            ? e.message
            : 'Lookup failed',
      )
    } finally {
      setBusy(false)
    }
  }

  useEffect(() => {
    const n = params.get('n')
    if (n) void lookup(n)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function submit(e: FormEvent) {
    e.preventDefault()
    const n = value.trim()
    if (!n) return
    setParams({ n })
    void lookup(n)
  }

  return (
    <div className="min-h-svh bg-ink-50">
      <header className="mx-auto flex max-w-3xl items-center justify-between px-6 py-5">
        <Link to="/">
          <Logo />
        </Link>
        <Link to="/login" className="btn btn-ghost btn-sm">
          Sign in
        </Link>
      </header>

      <main className="mx-auto max-w-2xl px-6 py-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-ink-900">Track your parcel</h1>
          <p className="mt-2 text-ink-500">
            Enter the tracking number from your shipment confirmation.
          </p>
        </div>

        <form
          onSubmit={submit}
          className="mx-auto mt-6 flex max-w-md items-center gap-2 rounded-xl border border-ink-200 bg-white p-2 shadow-card"
        >
          <Icon name="search" size={18} className="ml-2 text-ink-400" />
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="SS-1A2B3C4D"
            className="flex-1 bg-transparent font-mono text-sm text-ink-900 uppercase placeholder-ink-400 outline-none"
          />
          <button disabled={busy} className="btn btn-primary btn-sm">
            {busy ? <Spinner size={14} /> : 'Track'}
          </button>
        </form>

        {error && (
          <div className="mx-auto mt-6 max-w-md rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-center text-sm text-amber-800">
            {error}
          </div>
        )}

        {result && (
          <div className="card mt-8 overflow-hidden">
            <div className="border-b border-ink-100 bg-ink-950 p-6 text-white">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-ink-300">Tracking number</p>
                  <p className="font-mono text-lg font-bold">
                    {result.tracking_number}
                  </p>
                </div>
                <StatusBadge status={result.status} />
              </div>
              <div className="mt-4 flex items-center gap-2 text-sm text-ink-300">
                <Icon name="pin" size={15} />
                To {result.recipient_name} · {result.destination_address}
              </div>
            </div>

            <ol className="p-6">
              {[...result.events].reverse().map((ev, i, arr) => (
                <li key={ev.id} className="relative flex gap-4 pb-6 last:pb-0">
                  {i < arr.length - 1 && (
                    <span className="absolute left-[11px] top-6 h-full w-px bg-ink-100" />
                  )}
                  <span
                    className={`relative z-10 mt-0.5 grid size-6 shrink-0 place-items-center rounded-full ${
                      i === 0 ? 'bg-brand-500 text-white' : 'bg-ink-100 text-ink-400'
                    }`}
                  >
                    <Icon name={i === 0 ? 'bolt' : 'check'} size={13} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-ink-900">
                      {SHIPMENT_STATUS_LABEL[ev.status]}
                    </p>
                    {ev.note && <p className="text-sm text-ink-500">{ev.note}</p>}
                    <p className="mt-0.5 flex items-center gap-2 text-xs text-ink-400">
                      <span>{formatDate(ev.created_at)}</span>
                      {ev.location && (
                        <span className="inline-flex items-center gap-1">
                          <Icon name="pin" size={12} /> {ev.location}
                        </span>
                      )}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        )}
      </main>
    </div>
  )
}
