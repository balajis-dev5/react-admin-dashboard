import DataTable, { type Column, type FilterDef } from '../components/DataTable'
import Badge from '../components/Badge'
import { USERS, type User } from '../lib/data'

const columns: Column<User>[] = [
  { key: 'name', header: 'Name', sortable: true, render: (u) => <span className="font-medium">{u.name}</span> },
  { key: 'email', header: 'Email', className: 'text-[13px]' },
  { key: 'role', header: 'Role', sortable: true },
  { key: 'team', header: 'Team', sortable: true },
  { key: 'status', header: 'Status', sortable: true, render: (u) => <Badge status={u.status} /> },
  { key: 'lastActive', header: 'Last active', sortable: true, className: 'tnum' },
]

const filters: FilterDef[] = [
  { key: 'role', label: 'roles', options: ['Admin', 'Manager', 'Analyst', 'Viewer'] },
  { key: 'status', label: 'statuses', options: ['active', 'invited', 'suspended'] },
  { key: 'team', label: 'teams', options: ['Platform', 'Growth', 'Data', 'Support', 'Design'] },
]

export default function UsersPage() {
  return (
    <div>
      <div className="mb-4">
        <h1 className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>
          Users
        </h1>
        <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
          Search, filters, sort and page state are synced to the URL — copy the link to share this exact view.
        </p>
      </div>
      <DataTable rows={USERS} columns={columns} filters={filters} searchKeys={['name', 'email']} csvName="users.csv" />
    </div>
  )
}
