import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../lib/auth'
import { ApiError } from '../lib/api'
import { Logo } from '../components/Logo'
import { Field } from '../components/ui/Field'
import { Icon } from '../components/ui/Icon'
import { Spinner } from '../components/ui/Spinner'
import { useToast } from '../components/ui/Toast'

const DEMO = [
  { label: 'Dispatcher', email: 'dispatch@swiftship.io', password: 'dispatch12345' },
  { label: 'Driver', email: 'driver@swiftship.io', password: 'driver12345' },
  { label: 'Customer', email: 'customer@swiftship.io', password: 'customer12345' },
]

export function Auth({ mode }: { mode: 'login' | 'register' }) {
  const { login, register } = useAuth()
  const navigate = useNavigate()
  const toast = useToast()

  const [email, setEmail] = useState('')
  const [fullName, setFullName] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)

  const isLogin = mode === 'login'

  async function submit(e: FormEvent) {
    e.preventDefault()
    setBusy(true)
    try {
      if (isLogin) await login(email, password)
      else await register(email, fullName, password)
      navigate('/app')
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : 'Something went wrong')
    } finally {
      setBusy(false)
    }
  }

  async function quickLogin(demo: (typeof DEMO)[number]) {
    setBusy(true)
    try {
      await login(demo.email, demo.password)
      navigate('/app')
    } catch {
      toast.error('Demo login failed — is the API seeded and running?')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      {/* Brand panel */}
      <div className="relative hidden overflow-hidden bg-ink-950 lg:block">
        <div className="grid-hero absolute inset-0" />
        <div className="absolute -right-24 -top-24 size-96 rounded-full bg-brand-500/20 blur-3xl" />
        <div className="relative flex h-full flex-col justify-between p-12">
          <Link to="/">
            <Logo onDark />
          </Link>
          <div className="max-w-md">
            <h1 className="text-4xl font-bold leading-tight text-white">
              Every parcel, tracked from booking to doorstep.
            </h1>
            <p className="mt-4 text-ink-300">
              Dispatch drivers, follow the journey in real time, and give
              customers a live tracking link — all from one clean dashboard.
            </p>
          </div>
          <div className="flex gap-8 text-white">
            {[
              ['4', 'Roles'],
              ['7', 'Lifecycle stages'],
              ['1', 'Public tracking link'],
            ].map(([n, l]) => (
              <div key={l}>
                <p className="text-2xl font-bold text-brand-400">{n}</p>
                <p className="text-xs text-ink-300">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Form panel */}
      <div className="flex items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-sm">
          <div className="mb-8 lg:hidden">
            <Logo />
          </div>
          <h2 className="text-2xl font-bold text-ink-900">
            {isLogin ? 'Welcome back' : 'Create your account'}
          </h2>
          <p className="mt-1 text-sm text-ink-500">
            {isLogin
              ? 'Sign in to manage your shipments.'
              : 'Sign up as a customer to start shipping.'}
          </p>

          <form onSubmit={submit} className="mt-6 space-y-4">
            {!isLogin && (
              <Field
                label="Full name"
                name="full_name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Avitus Ibrahim"
                required
              />
            )}
            <Field
              label="Email"
              type="email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
            />
            <Field
              label="Password"
              type="password"
              name="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              minLength={8}
              hint={isLogin ? undefined : 'At least 8 characters'}
              required
            />
            <button
              type="submit"
              disabled={busy}
              className="btn btn-primary w-full"
            >
              {busy ? <Spinner size={16} /> : <Icon name="arrowRight" size={16} />}
              {isLogin ? 'Sign in' : 'Create account'}
            </button>
          </form>

          <p className="mt-4 text-center text-sm text-ink-500">
            {isLogin ? "Don't have an account? " : 'Already have an account? '}
            <Link
              to={isLogin ? '/register' : '/login'}
              className="font-semibold text-brand-600 hover:underline"
            >
              {isLogin ? 'Sign up' : 'Sign in'}
            </Link>
          </p>

          {isLogin && (
            <div className="mt-8">
              <div className="mb-3 flex items-center gap-3 text-xs font-medium text-ink-400">
                <span className="h-px flex-1 bg-ink-200" />
                TRY A DEMO ROLE
                <span className="h-px flex-1 bg-ink-200" />
              </div>
              <div className="grid grid-cols-3 gap-2">
                {DEMO.map((d) => (
                  <button
                    key={d.email}
                    onClick={() => quickLogin(d)}
                    disabled={busy}
                    className="btn btn-outline btn-sm flex-col gap-0.5 py-2"
                  >
                    <span className="font-semibold">{d.label}</span>
                  </button>
                ))}
              </div>
              <p className="mt-2 text-center text-xs text-ink-400">
                Requires the API running &amp; seeded.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
