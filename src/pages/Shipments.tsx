import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../lib/api'
import { useAuth } from '../lib/auth'
import type { Shipment, ShipmentStatus } from '../lib/types'
import { SHIPMENT_STATUS_LABEL, formatDate, relativeTime } from '../lib/format'
import { StatusBadge } from '../components/ui/StatusBadge'
import { PageLoader } from '../components/ui/Spinner'
import { Icon } from '../components/ui/Icon'

const FILTERS: (ShipmentStatus | 'all')[] = [
  'all',
  'created',
  'assigned',
  'in_transit',
  'out_for_delivery',
  'delivered',
]

export function Shipments() {
  const { user } = useAuth()
  const [shipments, setShipments] = useState<Shipment[] | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [filter, setFilter] = useState<ShipmentStatus | 'all'>('all')

  useEffect(() => {
    api
      .get<Shipment[]>('/shipments')
      .then(setShipments)
      .catch((e) => setError(e.message))
  }, [])

  const filtered = useMemo(
    () =>
      shipments?.filter((s) => filter === 'all' || s.status === filter) ?? [],
    [shipments, filter],
  )

  const heading =
    user?.role === 'driver'
      ? 'Your assigned deliveries'
      : user?.role === 'customer'
        ? 'Your shipments'
        : 'All shipments'

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-ink-900">{heading}</h1>
          <p className="mt-1 text-sm text-ink-500">
            {shipments
              ? `${shipments.length} total`
              : 'Loading your shipments…'}
          </p>
        </div>
        {user && ['admin', 'dispatcher', 'customer'].includes(user.role) && (
          <Link to="/app/new" className="btn btn-primary">
            <Icon name="plus" size={16} /> New shipment
          </Link>
        )}
      </div>

      {/* Filters */}
      <div className="mt-6 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
              filter === f
                ? 'bg-ink-900 text-white'
                : 'bg-white text-ink-600 ring-1 ring-ink-200 hover:bg-ink-50'
            }`}
          >
            {f === 'all' ? 'All' : SHIPMENT_STATUS_LABEL[f]}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="mt-6">
        {error && (
          <div className="card border-red-100 bg-red-50 p-6 text-sm text-red-700">
            {error}
          </div>
        )}
        {!shipments && !error && <PageLoader label="Loading shipments" />}
        {shipments && filtered.length === 0 && (
          <div className="card grid place-items-center gap-3 py-16 text-center">
            <div className="grid size-14 place-items-center rounded-2xl bg-ink-50 text-ink-300">
              <Icon name="package" size={26} />
            </div>
            <div>
              <p className="font-semibold text-ink-800">No shipments here</p>
              <p className="text-sm text-ink-500">
                {filter === 'all'
                  ? 'Nothing has been booked yet.'
                  : 'Try a different filter.'}
              </p>
            </div>
          </div>
        )}

        {filtered.length > 0 && (
          <div className="card divide-y divide-ink-100 overflow-hidden">
            {filtered.map((s) => (
              <Link
                key={s.id}
                to={`/app/shipments/${s.id}`}
                className="flex items-center gap-4 px-5 py-4 transition-colors hover:bg-ink-50"
              >
                <div className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600">
                  <Icon name="package" size={20} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-sm font-semibold text-ink-900">
                      {s.tracking_number}
                    </span>
                  </div>
                  <p className="mt-0.5 truncate text-sm text-ink-500">
                    {s.description}
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 truncate text-xs text-ink-400">
                    <Icon name="pin" size={13} />
                    {s.origin_address} → {s.destination_address}
                  </p>
                </div>
                <div className="hidden shrink-0 text-right sm:block">
                  <StatusBadge status={s.status} />
                  <p
                    className="mt-1.5 text-xs text-ink-400"
                    title={formatDate(s.updated_at)}
                  >
                    {relativeTime(s.updated_at)}
                  </p>
                </div>
                <Icon
                  name="arrowRight"
                  size={16}
                  className="shrink-0 text-ink-300"
                />
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
