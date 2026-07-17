import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { KeyRound } from 'lucide-react'
import { DEMO_EMAIL, DEMO_PASSWORD, login } from '../lib/auth'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (login(email, password)) navigate('/')
    else setError('Invalid credentials — use the demo account below.')
  }

  const inputStyle = {
    background: 'var(--surface-page)',
    borderColor: 'var(--hairline)',
    color: 'var(--text-primary)',
  } as const

  return (
    <div className="grid min-h-screen place-items-center p-4">
      <div className="w-full max-w-sm">
        <div className="mb-6 flex items-center justify-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-xl text-base font-bold" style={{ background: 'var(--accent)', color: 'var(--accent-ink)' }}>
            A
          </span>
          <span className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>
            Acme Admin
          </span>
        </div>
        <form
          onSubmit={submit}
          className="space-y-4 rounded-xl border p-5"
          style={{ background: 'var(--surface-card)', borderColor: 'var(--hairline)' }}
        >
          <label className="block">
            <span className="mb-1 block text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
              Email
            </span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="username"
              className="w-full rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2"
              style={inputStyle}
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
              Password
            </span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              className="w-full rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2"
              style={inputStyle}
            />
          </label>
          {error && (
            <p className="text-sm" style={{ color: 'var(--critical)' }} role="alert">
              {error}
            </p>
          )}
          <button
            type="submit"
            className="w-full rounded-lg py-2 text-sm font-semibold"
            style={{ background: 'var(--accent)', color: 'var(--accent-ink)' }}
          >
            Sign in
          </button>
          <button
            type="button"
            onClick={() => {
              setEmail(DEMO_EMAIL)
              setPassword(DEMO_PASSWORD)
              setError('')
            }}
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border py-2 text-sm font-medium"
            style={{ borderColor: 'var(--hairline)', color: 'var(--text-secondary)' }}
          >
            <KeyRound size={14} aria-hidden />
            Fill demo credentials
          </button>
          <p className="text-center text-xs" style={{ color: 'var(--text-muted)' }}>
            Demo auth against local mock data — no backend, nothing leaves the browser.
          </p>
        </form>
      </div>
    </div>
  )
}
