import { TrendingDown, TrendingUp } from 'lucide-react'
import { formatCurrency, formatNumber } from '../lib/utils'

interface Props {
  label: string
  value: number
  format: 'currency' | 'number' | 'percent'
  delta: number
  /** For rates like churn, a falling number is the good direction. */
  invertDelta?: boolean
}

export default function StatCard({ label, value, format, delta, invertDelta }: Props) {
  const shown =
    format === 'currency' ? formatCurrency(value) : format === 'percent' ? `${value}%` : formatNumber(value)
  const good = invertDelta ? delta < 0 : delta > 0
  const Icon = delta > 0 ? TrendingUp : TrendingDown

  return (
    <div className="rounded-xl border p-4" style={{ background: 'var(--surface-card)', borderColor: 'var(--hairline)' }}>
      <div className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
        {label}
      </div>
      <div className="mt-1.5 text-2xl font-semibold tracking-tight" style={{ color: 'var(--text-primary)' }}>
        {shown}
      </div>
      <div
        className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium"
        style={{ color: good ? 'var(--good)' : 'var(--critical)' }}
      >
        <Icon size={13} aria-hidden />
        {delta > 0 ? '+' : ''}
        {delta}%
        <span className="font-normal" style={{ color: 'var(--text-muted)' }}>
          vs last month
        </span>
      </div>
    </div>
  )
}
