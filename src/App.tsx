import { Navigate, Route, Routes } from 'react-router-dom'
import { AppShell } from './components/layout/AppShell'
import { ProtectedRoute } from './components/layout/ProtectedRoute'
import { Landing } from './pages/Landing'
import { Auth } from './pages/Auth'
import { Shipments } from './pages/Shipments'
import { ShipmentDetail } from './pages/ShipmentDetail'
import { NewShipment } from './pages/NewShipment'
import { Vehicles } from './pages/Vehicles'
import { Track } from './pages/Track'
import { NotFound } from './pages/NotFound'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Auth mode="login" />} />
      <Route path="/register" element={<Auth mode="register" />} />
      <Route path="/track" element={<Track />} />

      <Route element={<ProtectedRoute />}>
        <Route path="/app" element={<AppShell />}>
          <Route index element={<Shipments />} />
          <Route path="new" element={<NewShipment />} />
          <Route path="vehicles" element={<Vehicles />} />
          <Route path="shipments/:id" element={<ShipmentDetail />} />
        </Route>
      </Route>

      <Route path="/404" element={<NotFound />} />
      <Route path="*" element={<Navigate to="/404" replace />} />
    </Routes>
  )
}

export default App
