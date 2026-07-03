import { useCallback, useEffect, useState, type FormEvent } from 'react'
import { Link, useParams } from 'react-router-dom'
import { api, ApiError } from '../lib/api'
import { useAuth } from '../lib/auth'
import type {
  ShipmentDetail as ShipmentDetailT,
  ShipmentStatus,
  User,
  Vehicle,
} from '../lib/types'
import {
  NEXT_STATUSES,
  SHIPMENT_FLOW,
  SHIPMENT_STATUS_LABEL,
  formatDate,
} from '../lib/format'
import { StatusBadge } from '../components/ui/StatusBadge'
import { PageLoader } from '../components/ui/Spinner'
import { Icon } from '../components/ui/Icon'
import { useToast } from '../components/ui/Toast'

export function ShipmentDetail() {
  const { id } = useParams()
  const { user } = useAuth()
  const toast = useToast()
  const [shipment, setShipment] = useState<ShipmentDetailT | null>(null)
  const [error, setError] = useState<string | null>(null)

  const load = useCallback(async () => {
    try {
      setShipment(await api.get<ShipmentDetailT>(`/shipments/${id}`))
    } catch (e) {
      setError(e instanceof ApiError ? e.message : 'Failed to load')
    }
  }, [id])

  useEffect(() => {
    void load()
  }, [load])

  if (error)
    return (
      <div className="card border-red-100 bg-red-50 p-6 text-sm text-red-700">
        {error} · <Link to="/app" className="font-semibold underline">Back</Link>
      </div>
    )
  if (!shipment) return <PageLoader label="Loading shipment" />

  const isStaff = user?.role === 'admin' || user?.role === 'dispatcher'
  const isAssignedDriver =
    user?.role === 'driver' && shipment.driver_id === user.id
  const canAdvance = isStaff || isAssignedDriver

  return (
    <div>
      <Link
        to="/app"
        className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-ink-500 hover:text-ink-800"
      >
        <Icon name="arrowRight" size={15} className="rotate-180" /> All shipments
      </Link>

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="font-mono text-2xl font-bold text-ink-900">
              {shipment.tracking_number}
            </h1>
            <CopyButton value={shipment.tracking_number} toastFn={toast.success} />
          </div>
          <p className="mt-1 text-ink-600">{shipment.description}</p>
        </div>
        <StatusBadge status={shipment.status} />
      </div>

      {/* Progress rail */}
      <ProgressRail status={shipment.status} />

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_20rem]">
        {/* Timeline */}
        <div className="card p-6">
          <h2 className="font-semibold text-ink-900">Tracking history</h2>
          <ol className="mt-5 space-y-0">
            {[...shipment.events].reverse().map((ev, i, arr) => (
              <li key={ev.id} className="relative flex gap-4 pb-6 last:pb-0">
                {i < arr.length - 1 && (
                  <span className="absolute left-[11px] top-6 h-full w-px bg-ink-100" />
                )}
                <span
                  className={`relative z-10 mt-0.5 grid size-6 shrink-0 place-items-center rounded-full ${
                    i === 0
                      ? 'bg-brand-500 text-white'
                      : 'bg-ink-100 text-ink-400'
                  }`}
                >
                  <Icon name={i === 0 ? 'bolt' : 'check'} size={13} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-ink-900">
                    {SHIPMENT_STATUS_LABEL[ev.status]}
                  </p>
                  {ev.note && (
                    <p className="text-sm text-ink-500">{ev.note}</p>
                  )}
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

        {/* Side column */}
        <div className="space-y-6">
          <DetailCard shipment={shipment} />
          {canAdvance && (
            <AdvancePanel
              status={shipment.status}
              onDone={load}
              shipmentId={shipment.id}
            />
          )}
          {isStaff && shipment.status === 'created' && (
            <AssignPanel shipmentId={shipment.id} onDone={load} />
          )}
        </div>
      </div>
    </div>
  )
}

function ProgressRail({ status }: { status: ShipmentStatus }) {
  if (status === 'cancelled')
    return (
      <div className="mt-6 flex items-center gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
        <Icon name="ban" size={16} /> This shipment was cancelled.
      </div>
    )
  const currentIdx = SHIPMENT_FLOW.indexOf(status)
  return (
    <div className="mt-6 flex items-center gap-1.5 overflow-x-auto pb-1">
      {SHIPMENT_FLOW.map((s, i) => {
        const done = i <= currentIdx
        return (
          <div key={s} className="flex flex-1 items-center gap-1.5">
            <div className="flex min-w-max flex-col items-center gap-1.5">
              <div
                className={`grid size-7 place-items-center rounded-full text-xs ${
                  done ? 'bg-brand-500 text-white' : 'bg-ink-100 text-ink-400'
                }`}
              >
                {done ? <Icon name="check" size={14} /> : i + 1}
              </div>
              <span
                className={`text-[10px] font-medium ${done ? 'text-ink-700' : 'text-ink-400'}`}
              >
                {SHIPMENT_STATUS_LABEL[s]}
              </span>
            </div>
            {i < SHIPMENT_FLOW.length - 1 && (
              <div
                className={`h-0.5 flex-1 rounded ${i < currentIdx ? 'bg-brand-500' : 'bg-ink-100'}`}
              />
            )}
          </div>
        )
      })}
    </div>
  )
}

function DetailCard({ shipment }: { shipment: ShipmentDetailT }) {
  const rows: [string, string][] = [
    ['Recipient', shipment.recipient_name],
    ['Phone', shipment.recipient_phone],
    ['Weight', `${shipment.weight_kg} kg`],
    ['Origin', shipment.origin_address],
    ['Destination', shipment.destination_address],
    ['Booked', formatDate(shipment.created_at)],
  ]
  return (
    <div className="card p-5">
      <h2 className="font-semibold text-ink-900">Details</h2>
      <dl className="mt-3 space-y-2.5">
        {rows.map(([k, v]) => (
          <div key={k} className="flex justify-between gap-4 text-sm">
            <dt className="shrink-0 text-ink-400">{k}</dt>
            <dd className="text-right font-medium text-ink-800">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

function AdvancePanel({
  status,
  shipmentId,
  onDone,
}: {
  status: ShipmentStatus
  shipmentId: number
  onDone: () => Promise<void>
}) {
  const toast = useToast()
  const options = NEXT_STATUSES[status]
  const [next, setNext] = useState<ShipmentStatus | ''>('')
  const [location, setLocation] = useState('')
  const [note, setNote] = useState('')
  const [busy, setBusy] = useState(false)

  if (options.length === 0)
    return (
      <div className="card flex items-center gap-2 p-5 text-sm text-ink-500">
        <Icon name="check" size={16} className="text-emerald-500" />
        This shipment has reached a final state.
      </div>
    )

  async function submit(e: FormEvent) {
    e.preventDefault()
    if (!next) return
    setBusy(true)
    try {
      await api.post(`/shipments/${shipmentId}/events`, {
        status: next,
        location: location || null,
        note: note || null,
      })
      toast.success(`Updated to “${SHIPMENT_STATUS_LABEL[next]}”`)
      setNext('')
      setLocation('')
      setNote('')
      await onDone()
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : 'Update failed')
    } finally {
      setBusy(false)
    }
  }

  return (
    <form onSubmit={submit} className="card space-y-3 p-5">
      <h2 className="font-semibold text-ink-900">Push an update</h2>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button
            key={o}
            type="button"
            onClick={() => setNext(o)}
            className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
              next === o
                ? o === 'cancelled'
                  ? 'bg-red-500 text-white'
                  : 'bg-brand-500 text-white'
                : 'bg-ink-50 text-ink-600 ring-1 ring-ink-200 hover:bg-ink-100'
            }`}
          >
            {SHIPMENT_STATUS_LABEL[o]}
          </button>
        ))}
      </div>
      <input
        className="input"
        placeholder="Location (optional)"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
      />
      <input
        className="input"
        placeholder="Note (optional)"
        value={note}
        onChange={(e) => setNote(e.target.value)}
      />
      <button
        disabled={!next || busy}
        className="btn btn-primary w-full"
        type="submit"
      >
        <Icon name="bolt" size={15} /> Add update
      </button>
    </form>
  )
}

function AssignPanel({
  shipmentId,
  onDone,
}: {
  shipmentId: number
  onDone: () => Promise<void>
}) {
  const toast = useToast()
  const [drivers, setDrivers] = useState<User[]>([])
  const [vehicles, setVehicles] = useState<Vehicle[]>([])
  const [driverId, setDriverId] = useState('')
  const [vehicleId, setVehicleId] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    api.get<User[]>('/users?role=driver').then(setDrivers).catch(() => {})
    api.get<Vehicle[]>('/vehicles').then(setVehicles).catch(() => {})
  }, [])

  const available = vehicles.filter((v) => v.status === 'available')

  async function submit(e: FormEvent) {
    e.preventDefault()
    if (!driverId || !vehicleId) return
    setBusy(true)
    try {
      await api.patch(`/shipments/${shipmentId}/assign`, {
        driver_id: Number(driverId),
        vehicle_id: Number(vehicleId),
      })
      toast.success('Driver & vehicle assigned')
      await onDone()
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : 'Assignment failed')
    } finally {
      setBusy(false)
    }
  }

  return (
    <form onSubmit={submit} className="card space-y-3 p-5">
      <h2 className="font-semibold text-ink-900">Assign for dispatch</h2>
      <div>
        <label className="label">Driver</label>
        <select
          className="input"
          value={driverId}
          onChange={(e) => setDriverId(e.target.value)}
        >
          <option value="">Select a driver…</option>
          {drivers.map((d) => (
            <option key={d.id} value={d.id}>
              {d.full_name}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className="label">Vehicle</label>
        <select
          className="input"
          value={vehicleId}
          onChange={(e) => setVehicleId(e.target.value)}
        >
          <option value="">Select a vehicle…</option>
          {available.map((v) => (
            <option key={v.id} value={v.id}>
              {v.plate_number} · {v.model} ({v.capacity_kg}kg)
            </option>
          ))}
        </select>
        {available.length === 0 && (
          <p className="mt-1 text-xs text-amber-600">
            No available vehicles — add one under Fleet.
          </p>
        )}
      </div>
      <button
        disabled={!driverId || !vehicleId || busy}
        className="btn btn-primary w-full"
      >
        <Icon name="truck" size={15} /> Assign & dispatch
      </button>
    </form>
  )
}

function CopyButton({
  value,
  toastFn,
}: {
  value: string
  toastFn: (m: string) => void
}) {
  return (
    <button
      onClick={() => {
        void navigator.clipboard.writeText(value)
        toastFn('Tracking number copied')
      }}
      className="text-ink-400 transition-colors hover:text-ink-700"
      aria-label="Copy tracking number"
    >
      <Icon name="copy" size={16} />
    </button>
  )
}
