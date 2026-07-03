import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { api, ApiError } from '../lib/api'
import type { Shipment } from '../lib/types'
import { Field, TextAreaField } from '../components/ui/Field'
import { Icon } from '../components/ui/Icon'
import { Spinner } from '../components/ui/Spinner'
import { useToast } from '../components/ui/Toast'

const EMPTY = {
  description: '',
  weight_kg: '',
  origin_address: '',
  destination_address: '',
  recipient_name: '',
  recipient_phone: '',
}

export function NewShipment() {
  const navigate = useNavigate()
  const toast = useToast()
  const [form, setForm] = useState(EMPTY)
  const [busy, setBusy] = useState(false)

  function set<K extends keyof typeof EMPTY>(key: K, value: string) {
    setForm((f) => ({ ...f, [key]: value }))
  }

  async function submit(e: FormEvent) {
    e.preventDefault()
    setBusy(true)
    try {
      const created = await api.post<Shipment>('/shipments', {
        ...form,
        weight_kg: Number(form.weight_kg),
      })
      toast.success(`Shipment ${created.tracking_number} booked`)
      navigate(`/app/shipments/${created.id}`)
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : 'Could not create')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="text-2xl font-bold text-ink-900">Book a shipment</h1>
      <p className="mt-1 text-sm text-ink-500">
        We'll generate a tracking number and start the timeline automatically.
      </p>

      <form onSubmit={submit} className="card mt-6 space-y-5 p-6">
        <TextAreaField
          label="What are you shipping?"
          name="description"
          value={form.description}
          onChange={(e) => set('description', e.target.value)}
          placeholder="e.g. Two crates of coffee beans"
          required
        />
        <div className="grid gap-5 sm:grid-cols-2">
          <Field
            label="Weight (kg)"
            name="weight_kg"
            type="number"
            min="0"
            step="0.1"
            value={form.weight_kg}
            onChange={(e) => set('weight_kg', e.target.value)}
            placeholder="12.5"
            required
          />
          <Field
            label="Recipient phone"
            name="recipient_phone"
            value={form.recipient_phone}
            onChange={(e) => set('recipient_phone', e.target.value)}
            placeholder="+255 700 000 000"
            required
          />
        </div>
        <Field
          label="Recipient name"
          name="recipient_name"
          value={form.recipient_name}
          onChange={(e) => set('recipient_name', e.target.value)}
          placeholder="Neema Recipient"
          required
        />
        <div className="grid gap-5 sm:grid-cols-2">
          <Field
            label="Origin"
            name="origin_address"
            value={form.origin_address}
            onChange={(e) => set('origin_address', e.target.value)}
            placeholder="Mabibo, Dar es Salaam"
            required
          />
          <Field
            label="Destination"
            name="destination_address"
            value={form.destination_address}
            onChange={(e) => set('destination_address', e.target.value)}
            placeholder="Mount Meru, Arusha"
            required
          />
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={() => navigate('/app')}
            className="btn btn-ghost"
          >
            Cancel
          </button>
          <button disabled={busy} className="btn btn-primary" type="submit">
            {busy ? <Spinner size={16} /> : <Icon name="plus" size={16} />}
            Book shipment
          </button>
        </div>
      </form>
    </div>
  )
}
