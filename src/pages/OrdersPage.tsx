import DataTable, { type Column, type FilterDef } from '../components/DataTable'
import Badge from '../components/Badge'
import { ORDERS, type Order } from '../lib/data'
import { formatCurrency } from '../lib/utils'

const columns: Column<Order>[] = [
  { key: 'id', header: 'Order', sortable: true, className: 'tnum font-medium' },
  { key: 'customer', header: 'Customer', sortable: true },
  { key: 'product', header: 'Product' },
  { key: 'amount', header: 'Amount', sortable: true, className: 'tnum', render: (o) => formatCurrency(o.amount) },
  { key: 'status', header: 'Status', sortable: true, render: (o) => <Badge status={o.status} /> },
  { key: 'date', header: 'Date', sortable: true, className: 'tnum' },
]

const filters: FilterDef[] = [
  { key: 'status', label: 'statuses', options: ['paid', 'pending', 'refunded', 'failed'] },
  { key: 'product', label: 'products', options: ['Starter plan', 'Pro plan', 'Enterprise plan', 'Add-on: SSO', 'Add-on: Audit log', 'Support pack'] },
]

export default function OrdersPage() {
  return (
    <div>
      <div className="mb-4">
        <h1 className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>
          Orders
        </h1>
        <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
          The same reusable DataTable as Users — column defs, filters and CSV export are all props.
        </p>
      </div>
      <DataTable rows={ORDERS} columns={columns} filters={filters} searchKeys={['id', 'customer', 'product']} csvName="orders.csv" />
    </div>
  )
}
