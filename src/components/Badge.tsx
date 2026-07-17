import { CheckCircle2, CircleDashed, CircleX, Clock4, RotateCcw } from 'lucide-react'

// Status colors are reserved for state and always paired with an icon +
// label, never color alone.

const STYLES: Record<string, { bg: string; ink: string; Icon: typeof CheckCircle2 }> = {
  active: { bg: 'var(--good-bg)', ink: 'var(--good-ink)', Icon: CheckCircle2 },
  paid: { bg: 'var(--good-bg)', ink: 'var(--good-ink)', Icon: CheckCircle2 },
  invited: { bg: 'var(--warning-bg)', ink: 'var(--warning-ink)', Icon: CircleDashed },
  pending: { bg: 'var(--warning-bg)', ink: 'var(--warning-ink)', Icon: Clock4 },
  suspended: { bg: 'var(--critical-bg)', ink: 'var(--critical-ink)', Icon: CircleX },
  failed: { bg: 'var(--critical-bg)', ink: 'var(--critical-ink)', Icon: CircleX },
  refunded: { bg: 'var(--warning-bg)', ink: 'var(--warning-ink)', Icon: RotateCcw },
}

export default function Badge({ status }: { status: string }) {
  const s = STYLES[status] ?? STYLES.pending
  const { Icon } = s
  return (
    <span
      className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium capitalize"
      style={{ background: s.bg, color: s.ink }}
    >
      <Icon size={12} aria-hidden />
      {status}
    </span>
  )
}
