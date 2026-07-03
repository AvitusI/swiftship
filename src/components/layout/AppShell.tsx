import { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../../lib/auth'
import { ROLE_LABEL, initials } from '../../lib/format'
import type { UserRole } from '../../lib/types'
import { Logo } from '../Logo'
import { Icon, type IconName } from '../ui/Icon'

interface NavItem {
  to: string
  label: string
  icon: IconName
  roles: UserRole[]
  end?: boolean
}

const ALL: UserRole[] = ['admin', 'dispatcher', 'driver', 'customer']

const NAV: NavItem[] = [
  { to: '/app', label: 'Shipments', icon: 'package', roles: ALL, end: true },
  {
    to: '/app/new',
    label: 'New shipment',
    icon: 'plus',
    roles: ['admin', 'dispatcher', 'customer'],
  },
  {
    to: '/app/vehicles',
    label: 'Fleet',
    icon: 'truck',
    roles: ['admin', 'dispatcher'],
  },
]

export function AppShell() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [mobileOpen, setMobileOpen] = useState(false)

  if (!user) return null
  const items = NAV.filter((i) => i.roles.includes(user.role))

  const sidebar = (
    <div className="flex h-full flex-col gap-6 p-4">
      <div className="px-2 pt-2">
        <Logo onDark size="sm" />
      </div>

      <nav className="flex flex-1 flex-col gap-1">
        {items.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              `nav-link ${isActive ? 'nav-link-active' : ''}`
            }
          >
            <Icon name={item.icon} size={18} />
            {item.label}
          </NavLink>
        ))}

        <div className="my-2 border-t border-white/10" />
        <NavLink
          to="/track"
          onClick={() => setMobileOpen(false)}
          className="nav-link"
        >
          <Icon name="search" size={18} />
          Public tracking
        </NavLink>
      </nav>

      <div className="rounded-xl bg-white/5 p-3">
        <div className="flex items-center gap-3">
          <div className="grid size-9 shrink-0 place-items-center rounded-full bg-brand-500 text-sm font-bold text-white">
            {initials(user.full_name)}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-white">
              {user.full_name}
            </p>
            <p className="truncate text-xs text-ink-300">
              {ROLE_LABEL[user.role]}
            </p>
          </div>
        </div>
        <button
          onClick={() => {
            logout()
            navigate('/login')
          }}
          className="btn btn-sm mt-3 w-full bg-white/5 text-ink-200 hover:bg-white/10"
        >
          <Icon name="logout" size={15} />
          Sign out
        </button>
      </div>
    </div>
  )

  return (
    <div className="min-h-svh bg-ink-50 lg:grid lg:grid-cols-[16rem_1fr]">
      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-svh bg-ink-950 lg:block">
        {sidebar}
      </aside>

      {/* Mobile top bar */}
      <div className="flex items-center justify-between border-b border-ink-100 bg-ink-950 px-4 py-3 lg:hidden">
        <Logo onDark size="sm" />
        <button
          onClick={() => setMobileOpen((o) => !o)}
          className="text-white"
          aria-label="Toggle menu"
        >
          <Icon name={mobileOpen ? 'x' : 'menu'} />
        </button>
      </div>
      {mobileOpen && (
        <div className="border-b border-white/10 bg-ink-950 lg:hidden">
          {sidebar}
        </div>
      )}

      <main className="min-w-0">
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-8 sm:py-10">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
