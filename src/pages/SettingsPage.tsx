import { useState } from 'react'
import { Check } from 'lucide-react'

interface Form {
  name: string
  email: string
  company: string
  notifyProduct: boolean
  notifyBilling: boolean
  notifyDigest: boolean
}

const initial: Form = {
  name: 'Demo User',
  email: 'demo@admin.dev',
  company: 'Acme Inc.',
  notifyProduct: true,
  notifyBilling: true,
  notifyDigest: false,
}

export default function SettingsPage() {
  const [form, setForm] = useState<Form>(initial)
  const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({})
  const [saved, setSaved] = useState(false)

  const set = <K extends keyof Form>(key: K, value: Form[K]) => {
    setForm((f) => ({ ...f, [key]: value }))
    setSaved(false)
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const next: typeof errors = {}
    if (!form.name.trim()) next.name = 'Name is required.'
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) next.email = 'Enter a valid email address.'
    setErrors(next)
    if (Object.keys(next).length === 0) setSaved(true)
  }

  const inputStyle = {
    background: 'var(--surface-page)',
    borderColor: 'var(--hairline)',
    color: 'var(--text-primary)',
  } as const

  const field = (label: string, key: 'name' | 'email' | 'company', type = 'text') => (
    <label className="block">
      <span className="mb-1 block text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
        {label}
      </span>
      <input
        type={type}
        value={form[key]}
        onChange={(e) => set(key, e.target.value)}
        aria-invalid={!!errors[key]}
        className="w-full rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2"
        style={{ ...inputStyle, borderColor: errors[key] ? 'var(--critical)' : 'var(--hairline)' }}
      />
      {errors[key] && (
        <span className="mt-1 block text-xs" style={{ color: 'var(--critical)' }}>
          {errors[key]}
        </span>
      )}
    </label>
  )

  const toggle = (label: string, hint: string, key: 'notifyProduct' | 'notifyBilling' | 'notifyDigest') => (
    <label className="flex cursor-pointer items-start gap-3">
      <input
        type="checkbox"
        checked={form[key]}
        onChange={(e) => set(key, e.target.checked)}
        className="mt-0.5 h-4 w-4 accent-(--accent)"
      />
      <span>
        <span className="block text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
          {label}
        </span>
        <span className="block text-xs" style={{ color: 'var(--text-muted)' }}>
          {hint}
        </span>
      </span>
    </label>
  )

  return (
    <div className="max-w-xl">
      <h1 className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>
        Settings
      </h1>
      <p className="mb-4 text-sm" style={{ color: 'var(--text-secondary)' }}>
        Controlled form with inline validation. Nothing is persisted — this is a demo.
      </p>
      <form onSubmit={submit} className="space-y-6 rounded-xl border p-5" style={{ background: 'var(--surface-card)', borderColor: 'var(--hairline)' }}>
        <div className="space-y-4">
          {field('Full name', 'name')}
          {field('Email', 'email', 'email')}
          {field('Company', 'company')}
        </div>
        <fieldset className="space-y-3">
          <legend className="mb-1 text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
            Email notifications
          </legend>
          {toggle('Product updates', 'New features and improvements, about once a month.', 'notifyProduct')}
          {toggle('Billing alerts', 'Invoices, payment failures and plan changes.', 'notifyBilling')}
          {toggle('Weekly digest', 'A summary of account activity every Monday.', 'notifyDigest')}
        </fieldset>
        <div className="flex items-center gap-3">
          <button
            type="submit"
            className="rounded-lg px-4 py-2 text-sm font-semibold"
            style={{ background: 'var(--accent)', color: 'var(--accent-ink)' }}
          >
            Save changes
          </button>
          {saved && (
            <span className="inline-flex items-center gap-1 text-sm font-medium" style={{ color: 'var(--good)' }}>
              <Check size={15} aria-hidden /> Saved
            </span>
          )}
        </div>
      </form>
    </div>
  )
}
