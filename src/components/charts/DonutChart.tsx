import { useState } from 'react'
import { formatCurrency } from '../../lib/utils'

interface Props {
  data: { label: string; value: number }[]
  /** Values are in thousands of USD. */
  formatValue?: (v: number) => string
}

const SIZE = 200
const R = 78
const STROKE = 26

export default function DonutChart({ data, formatValue = (v) => formatCurrency(v * 1000) }: Props) {
  const [hover, setHover] = useState<number | null>(null)
  const total = data.reduce((s, d) => s + d.value, 0)
  const C = SIZE / 2
  const circumference = 2 * Math.PI * R
  const gap = 2 // px surface gap between segments

  let acc = 0
  const segments = data.map((d, i) => {
    const frac = d.value / total
    const dash = Math.max(frac * circumference - gap, 1)
    const offset = -acc * circumference
    acc += frac
    return { ...d, dash, offset, color: `var(--chart-${i + 1})` }
  })

  const shown = hover !== null ? data[hover] : null

  return (
    <div className="flex items-center gap-6">
      <svg
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        className="h-44 w-44 shrink-0"
        role="img"
        aria-label="Donut chart: revenue share by plan"
        onMouseLeave={() => setHover(null)}
      >
        {segments.map((s, i) => (
          <circle
            key={s.label}
            cx={C}
            cy={C}
            r={R}
            fill="none"
            stroke={s.color}
            strokeWidth={hover === i ? STROKE + 4 : STROKE}
            strokeDasharray={`${s.dash} ${circumference - s.dash}`}
            strokeDashoffset={s.offset}
            transform={`rotate(-90 ${C} ${C})`}
            opacity={hover === null || hover === i ? 1 : 0.4}
            style={{ transition: 'stroke-width 120ms, opacity 120ms', cursor: 'default' }}
            onMouseEnter={() => setHover(i)}
          />
        ))}
        <text x={C} y={C - 6} textAnchor="middle" fontSize="20" fontWeight="700" fill="var(--text-primary)" className="tnum">
          {shown ? formatValue(shown.value) : formatValue(total)}
        </text>
        <text x={C} y={C + 14} textAnchor="middle" fontSize="10" fill="var(--text-muted)">
          {shown ? shown.label : 'Total ARR'}
        </text>
      </svg>
      <ul className="space-y-2 text-sm">
        {segments.map((s, i) => (
          <li
            key={s.label}
            className="flex cursor-default items-center gap-2"
            onMouseEnter={() => setHover(i)}
            onMouseLeave={() => setHover(null)}
          >
            <span className="h-2.5 w-2.5 rounded-sm" style={{ background: s.color }} />
            <span style={{ color: 'var(--text-secondary)' }}>{s.label}</span>
            <span className="tnum ml-auto pl-4 font-medium" style={{ color: 'var(--text-primary)' }}>
              {formatValue(s.value)}
            </span>
            <span className="tnum w-10 text-right text-xs" style={{ color: 'var(--text-muted)' }}>
              {Math.round((s.value / total) * 100)}%
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
