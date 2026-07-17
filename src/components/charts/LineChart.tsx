import { useState } from 'react'
import { formatCompact } from '../../lib/utils'

interface Series {
  name: string
  values: number[]
  color: string // CSS var reference, e.g. 'var(--chart-1)'
}

interface Props {
  labels: readonly string[]
  series: Series[]
  formatValue?: (v: number) => string
}

const W = 640
const H = 240
const PAD = { top: 16, right: 76, bottom: 28, left: 44 }

export default function LineChart({ labels, series, formatValue = formatCompact }: Props) {
  const [hover, setHover] = useState<number | null>(null)

  const max = Math.max(...series.flatMap((s) => s.values)) * 1.1
  const innerW = W - PAD.left - PAD.right
  const innerH = H - PAD.top - PAD.bottom
  const x = (i: number) => PAD.left + (i / (labels.length - 1)) * innerW
  const y = (v: number) => PAD.top + innerH - (v / max) * innerH

  const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => Math.round(max * t))

  return (
    <div className="relative">
      <div className="mb-3 flex items-center gap-4 text-xs" style={{ color: 'var(--text-secondary)' }}>
        {series.map((s) => (
          <span key={s.name} className="inline-flex items-center gap-1.5">
            <span className="h-0.5 w-4 rounded-full" style={{ background: s.color }} />
            {s.name}
          </span>
        ))}
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full"
        role="img"
        aria-label={`Line chart: ${series.map((s) => s.name).join(' vs ')}`}
        onMouseLeave={() => setHover(null)}
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect()
          const px = ((e.clientX - rect.left) / rect.width) * W
          const i = Math.round(((px - PAD.left) / innerW) * (labels.length - 1))
          setHover(Math.max(0, Math.min(labels.length - 1, i)))
        }}
      >
        {ticks.map((t) => (
          <g key={t}>
            <line x1={PAD.left} x2={W - PAD.right} y1={y(t)} y2={y(t)} stroke="var(--gridline)" strokeWidth="1" />
            <text x={PAD.left - 8} y={y(t) + 3.5} textAnchor="end" fontSize="10" fill="var(--text-muted)" className="tnum">
              {formatValue(t)}
            </text>
          </g>
        ))}
        {labels.map((l, i) =>
          i % 2 === 0 ? (
            <text key={l + i} x={x(i)} y={H - 8} textAnchor="middle" fontSize="10" fill="var(--text-muted)">
              {l}
            </text>
          ) : null,
        )}
        {hover !== null && (
          <line x1={x(hover)} x2={x(hover)} y1={PAD.top} y2={PAD.top + innerH} stroke="var(--baseline)" strokeWidth="1" strokeDasharray="3 3" />
        )}
        {series.map((s) => (
          <g key={s.name}>
            <polyline
              points={s.values.map((v, i) => `${x(i)},${y(v)}`).join(' ')}
              fill="none"
              stroke={s.color}
              strokeWidth="2"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            {/* direct label at line end */}
            <text
              x={x(s.values.length - 1) + 8}
              y={y(s.values[s.values.length - 1]) + 3.5}
              fontSize="10"
              fontWeight="600"
              fill={s.color}
            >
              {s.name}
            </text>
            {hover !== null && (
              <circle cx={x(hover)} cy={y(s.values[hover])} r="4" fill={s.color} stroke="var(--surface-card)" strokeWidth="2" />
            )}
          </g>
        ))}
      </svg>
      {hover !== null && (
        <div
          className="pointer-events-none absolute z-10 rounded-lg border px-3 py-2 text-xs shadow-lg"
          style={{
            left: `${(x(hover) / W) * 100}%`,
            top: 24,
            transform: x(hover) > W / 2 ? 'translateX(calc(-100% - 12px))' : 'translateX(12px)',
            background: 'var(--surface-card)',
            borderColor: 'var(--hairline)',
            color: 'var(--text-primary)',
          }}
        >
          <div className="mb-1 font-semibold">{labels[hover]}</div>
          {series.map((s) => (
            <div key={s.name} className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full" style={{ background: s.color }} />
              <span style={{ color: 'var(--text-secondary)' }}>{s.name}</span>
              <span className="tnum ml-auto pl-3 font-medium">{formatValue(s.values[hover])}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
