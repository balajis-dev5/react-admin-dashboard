import StatCard from '../components/StatCard'
import LineChart from '../components/charts/LineChart'
import BarChart from '../components/charts/BarChart'
import DonutChart from '../components/charts/DonutChart'
import Badge from '../components/Badge'
import { KPIS, MONTHS, ORDERS, PLAN_SHARE, REVENUE, SIGNUPS } from '../lib/data'
import { formatCurrency } from '../lib/utils'
import { Link } from 'react-router-dom'

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-xl border p-4" style={{ background: 'var(--surface-card)', borderColor: 'var(--hairline)' }}>
      <h2 className="mb-3 text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
        {title}
      </h2>
      {children}
    </section>
  )
}

export default function Dashboard() {
  const recent = ORDERS.slice(0, 6)

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {KPIS.map((k) => (
          <StatCard key={k.label} label={k.label} value={k.value} format={k.format} delta={k.delta} invertDelta={k.label === 'Churn rate'} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-5">
        <div className="xl:col-span-3">
          <Card title="Revenue — this year vs last (USD thousands)">
            <LineChart
              labels={MONTHS}
              series={[
                { name: 'This year', values: REVENUE.current, color: 'var(--chart-1)' },
                { name: 'Last year', values: REVENUE.prior, color: 'var(--chart-2)' },
              ]}
            />
          </Card>
        </div>
        <div className="xl:col-span-2">
          <Card title="Revenue share by plan (ARR, USD thousands)">
            <DonutChart data={PLAN_SHARE} />
          </Card>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-5">
        <div className="xl:col-span-3">
          <Card title="New signups per month">
            <BarChart labels={MONTHS} values={SIGNUPS} />
          </Card>
        </div>
        <div className="xl:col-span-2">
          <Card title="Recent orders">
            <ul className="divide-y" style={{ borderColor: 'var(--hairline)' }}>
              {recent.map((o) => (
                <li key={o.id} className="flex items-center gap-3 py-2 text-sm" style={{ borderColor: 'var(--hairline)' }}>
                  <div className="min-w-0">
                    <div className="truncate font-medium" style={{ color: 'var(--text-primary)' }}>
                      {o.customer}
                    </div>
                    <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
                      {o.id} · {o.product}
                    </div>
                  </div>
                  <div className="ml-auto text-right">
                    <div className="tnum font-medium" style={{ color: 'var(--text-primary)' }}>
                      {formatCurrency(o.amount)}
                    </div>
                    <Badge status={o.status} />
                  </div>
                </li>
              ))}
            </ul>
            <Link to="/orders" className="mt-2 inline-block text-sm font-medium" style={{ color: 'var(--accent)' }}>
              View all orders →
            </Link>
          </Card>
        </div>
      </div>
    </div>
  )
}
