import type { ShipmentStatus, VehicleStatus } from './types'

export const SHIPMENT_STATUS_LABEL: Record<ShipmentStatus, string> = {
  created: 'Created',
  assigned: 'Assigned',
  picked_up: 'Picked up',
  in_transit: 'In transit',
  out_for_delivery: 'Out for delivery',
  delivered: 'Delivered',
  cancelled: 'Cancelled',
}

/** Tailwind classes for each status pill. */
export const SHIPMENT_STATUS_STYLE: Record<ShipmentStatus, string> = {
  created: 'bg-ink-100 text-ink-600',
  assigned: 'bg-indigo-100 text-indigo-700',
  picked_up: 'bg-amber-100 text-amber-700',
  in_transit: 'bg-sky-100 text-sky-700',
  out_for_delivery: 'bg-violet-100 text-violet-700',
  delivered: 'bg-emerald-100 text-emerald-700',
  cancelled: 'bg-red-100 text-red-700',
}

/** The ordered "happy path" of a shipment, used to render the progress rail. */
export const SHIPMENT_FLOW: ShipmentStatus[] = [
  'created',
  'assigned',
  'picked_up',
  'in_transit',
  'out_for_delivery',
  'delivered',
]

/** Given the current status, which transitions may the operator trigger next. */
export const NEXT_STATUSES: Record<ShipmentStatus, ShipmentStatus[]> = {
  created: ['cancelled'],
  assigned: ['picked_up', 'cancelled'],
  picked_up: ['in_transit', 'cancelled'],
  in_transit: ['out_for_delivery', 'cancelled'],
  out_for_delivery: ['delivered'],
  delivered: [],
  cancelled: [],
}

export const VEHICLE_STATUS_LABEL: Record<VehicleStatus, string> = {
  available: 'Available',
  in_use: 'In use',
  maintenance: 'Maintenance',
}
export const VEHICLE_STATUS_STYLE: Record<VehicleStatus, string> = {
  available: 'bg-emerald-100 text-emerald-700',
  in_use: 'bg-sky-100 text-sky-700',
  maintenance: 'bg-amber-100 text-amber-700',
}

export const ROLE_LABEL: Record<string, string> = {
  admin: 'Administrator',
  dispatcher: 'Dispatcher',
  driver: 'Driver',
  customer: 'Customer',
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function relativeTime(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime()
  const mins = Math.round(diff / 60000)
  if (mins < 1) return 'just now'
  if (mins < 60) return `${mins}m ago`
  const hours = Math.round(mins / 60)
  if (hours < 24) return `${hours}h ago`
  const days = Math.round(hours / 24)
  return `${days}d ago`
}

export function initials(name: string): string {
  return name
    .split(' ')
    .map((p) => p[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase()
}
