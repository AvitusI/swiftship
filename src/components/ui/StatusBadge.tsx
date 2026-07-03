import type { ShipmentStatus, VehicleStatus } from '../../lib/types'
import {
  SHIPMENT_STATUS_LABEL,
  SHIPMENT_STATUS_STYLE,
  VEHICLE_STATUS_LABEL,
  VEHICLE_STATUS_STYLE,
} from '../../lib/format'

export function StatusBadge({ status }: { status: ShipmentStatus }) {
  return (
    <span className={`badge ${SHIPMENT_STATUS_STYLE[status]}`}>
      <span className="size-1.5 rounded-full bg-current opacity-70" />
      {SHIPMENT_STATUS_LABEL[status]}
    </span>
  )
}

export function VehicleBadge({ status }: { status: VehicleStatus }) {
  return (
    <span className={`badge ${VEHICLE_STATUS_STYLE[status]}`}>
      {VEHICLE_STATUS_LABEL[status]}
    </span>
  )
}
