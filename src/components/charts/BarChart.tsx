import { useState } from 'react'
import { formatNumber } from '../../lib/utils'

interface Props {
  labels: readonly string[]
  values: number[]
  color?: string
  formatValue?: (v: number) => string
}

const W = 640
const H = 240
const PAD = { top: 16, right: 12, bottom: 28, left: 44 }

export default function BarChart({ labels, values, color = 'var(--chart-1)', formatValue = formatNumber }: Props) {
  const [hover, setHover] = useState<number | null>(null)

  const max = Math.max(...values) * 1.1
  const innerW = W - PAD.left - PAD.right
  const innerH = H - PAD.top - PAD.bottom
  const step = innerW / values.length
  const barW = Math.min(28, step - 2) // ≥2px gap between adjacent bars
  const y = (v: number) => PAD.top + innerH - (v / max) * innerH

  const ticks = [0, 0.5, 1].map((t) => Math.round(max * t))

  return (
    <div className="relative">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Bar chart" onMouseLeave={() => setHover(null)}>
        {ticks.map((t) => (
          <g key={t}>
            <line x1={PAD.left} x2={W - PAD.right} y1={y(t)} y2={y(t)} stroke="var(--gridline)" strokeWidth="1" />
            <text x={PAD.left - 8} y={y(t) + 3.5} textAnchor="end" fontSize="10" fill="var(--text-muted)" className="tnum">
              {formatValue(t)}
            </text>
          </g>
        ))}
        {values.map((v, i) => {
          const bx = PAD.left + i * step + (step - barW) / 2
          const by = y(v)
          return (
            <g key={i}>
              {/* rounded top data-end, square baseline */}
              <path
                d={`M ${bx} ${PAD.top + innerH} V ${by + 4} Q ${bx} ${by} ${bx + 4} ${by} H ${bx + barW - 4} Q ${bx + barW} ${by} ${bx + barW} ${by + 4} V ${PAD.top + innerH} Z`}
                fill={color}
                opacity={hover === null || hover === i ? 1 : 0.45}
              />
              {/* oversized hit target */}
              <rect
                x={PAD.left + i * step}
                y={PAD.top}
                width={step}
                height={innerH}
                fill="transparent"
                onMouseEnter={() => setHover(i)}
              />
              {i % 2 === 0 && (
                <text x={bx + barW / 2} y={H - 8} textAnchor="middle" fontSize="10" fill="var(--text-muted)">
                  {labels[i]}
                </text>
              )}
            </g>
          )
        })}
        <line x1={PAD.left} x2={W - PAD.right} y1={PAD.top + innerH} y2={PAD.top + innerH} stroke="var(--baseline)" strokeWidth="1" />
      </svg>
      {hover !== null && (
        <div
          className="pointer-events-none absolute z-10 rounded-lg border px-3 py-2 text-xs shadow-lg"
          style={{
            left: `${((PAD.left + hover * step + step / 2) / W) * 100}%`,
            top: 12,
            transform: hover > values.length / 2 ? 'translateX(calc(-100% - 10px))' : 'translateX(10px)',
            background: 'var(--surface-card)',
            borderColor: 'var(--hairline)',
            color: 'var(--text-primary)',
          }}
        >
          <div className="font-semibold">{labels[hover]}</div>
          <div className="tnum" style={{ color: 'var(--text-secondary)' }}>
            {formatValue(values[hover])} signups
          </div>
        </div>
      )}
    </div>
  )
}
