import { useEffect, useState, type FormEvent } from 'react'
import { api, ApiError } from '../lib/api'
import type { Vehicle, VehicleStatus } from '../lib/types'
import { VEHICLE_STATUS_LABEL } from '../lib/format'
import { VehicleBadge } from '../components/ui/StatusBadge'
import { PageLoader } from '../components/ui/Spinner'
import { Field } from '../components/ui/Field'
import { Icon } from '../components/ui/Icon'
import { useToast } from '../components/ui/Toast'

const STATUSES: VehicleStatus[] = ['available', 'in_use', 'maintenance']

export function Vehicles() {
  const toast = useToast()
  const [vehicles, setVehicles] = useState<Vehicle[] | null>(null)
  const [plate, setPlate] = useState('')
  const [model, setModel] = useState('')
  const [capacity, setCapacity] = useState('')
  const [busy, setBusy] = useState(false)

  async function load() {
    setVehicles(await api.get<Vehicle[]>('/vehicles'))
  }
  useEffect(() => {
    void load()
  }, [])

  async function addVehicle(e: FormEvent) {
    e.preventDefault()
    setBusy(true)
    try {
      await api.post('/vehicles', {
        plate_number: plate,
        model,
        capacity_kg: Number(capacity),
      })
      toast.success('Vehicle added')
      setPlate('')
      setModel('')
      setCapacity('')
      await load()
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : 'Could not add vehicle')
    } finally {
      setBusy(false)
    }
  }

  async function cycleStatus(v: Vehicle) {
    const next = STATUSES[(STATUSES.indexOf(v.status) + 1) % STATUSES.length]
    try {
      await api.patch(`/vehicles/${v.id}`, { status: next })
      await load()
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : 'Update failed')
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-ink-900">Fleet</h1>
      <p className="mt-1 text-sm text-ink-500">
        Vehicles available for dispatch. Capacity is checked against parcel
        weight on assignment.
      </p>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_20rem]">
        {/* List */}
        <div>
          {!vehicles && <PageLoader label="Loading fleet" />}
          {vehicles && vehicles.length === 0 && (
            <div className="card grid place-items-center gap-2 py-16 text-center text-ink-500">
              <div className="grid size-14 place-items-center rounded-2xl bg-ink-50 text-ink-300">
                <Icon name="truck" size={26} />
              </div>
              <p className="font-semibold text-ink-800">No vehicles yet</p>
              <p className="text-sm">Add your first one to start dispatching.</p>
            </div>
          )}
          {vehicles && vehicles.length > 0 && (
            <div className="card divide-y divide-ink-100 overflow-hidden">
              {vehicles.map((v) => (
                <div key={v.id} className="flex items-center gap-4 px-5 py-4">
                  <div className="grid size-11 shrink-0 place-items-center rounded-xl bg-ink-900 text-white">
                    <Icon name="truck" size={20} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono font-semibold text-ink-900">
                      {v.plate_number}
                    </p>
                    <p className="truncate text-sm text-ink-500">
                      {v.model} · {v.capacity_kg} kg
                    </p>
                  </div>
                  <button
                    onClick={() => cycleStatus(v)}
                    title="Click to cycle status"
                    className="transition hover:opacity-80"
                  >
                    <VehicleBadge status={v.status} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Add form */}
        <form onSubmit={addVehicle} className="card h-fit space-y-4 p-5">
          <h2 className="font-semibold text-ink-900">Add a vehicle</h2>
          <Field
            label="Plate number"
            value={plate}
            onChange={(e) => setPlate(e.target.value)}
            placeholder="T123 ABC"
            required
          />
          <Field
            label="Model"
            value={model}
            onChange={(e) => setModel(e.target.value)}
            placeholder="Isuzu NPR"
            required
          />
          <Field
            label="Capacity (kg)"
            type="number"
            min="0"
            step="1"
            value={capacity}
            onChange={(e) => setCapacity(e.target.value)}
            placeholder="1000"
            required
          />
          <button disabled={busy} className="btn btn-primary w-full">
            <Icon name="plus" size={16} /> Add vehicle
          </button>
          <p className="text-xs text-ink-400">
            Tip: click a status pill to cycle{' '}
            {STATUSES.map((s) => VEHICLE_STATUS_LABEL[s]).join(' → ')}.
          </p>
        </form>
      </div>
    </div>
  )
}
