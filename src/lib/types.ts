export type UserRole = 'admin' | 'dispatcher' | 'driver' | 'customer'

export type ShipmentStatus =
  | 'created'
  | 'assigned'
  | 'picked_up'
  | 'in_transit'
  | 'out_for_delivery'
  | 'delivered'
  | 'cancelled'

export type VehicleStatus = 'available' | 'in_use' | 'maintenance'

export interface User {
  id: number
  email: string
  full_name: string
  role: UserRole
  is_active: boolean
  created_at: string
}

export interface Vehicle {
  id: number
  plate_number: string
  model: string
  capacity_kg: number
  status: VehicleStatus
  created_at: string
}

export interface TrackingEvent {
  id: number
  status: ShipmentStatus
  location: string | null
  note: string | null
  created_at: string
}

export interface Shipment {
  id: number
  tracking_number: string
  description: string
  weight_kg: number
  origin_address: string
  destination_address: string
  recipient_name: string
  recipient_phone: string
  status: ShipmentStatus
  customer_id: number
  driver_id: number | null
  vehicle_id: number | null
  created_at: string
  updated_at: string
}

export interface ShipmentDetail extends Shipment {
  events: TrackingEvent[]
}

export interface PublicTracking {
  tracking_number: string
  status: ShipmentStatus
  destination_address: string
  recipient_name: string
  events: TrackingEvent[]
}
