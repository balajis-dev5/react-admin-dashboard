// Deterministic mock data — seeded PRNG so every visit renders the same
// numbers (stable demos, stable screenshots, no backend needed).

function mulberry32(seed: number) {
  let a = seed
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const rand = mulberry32(20260717)
const pick = <T,>(arr: readonly T[]) => arr[Math.floor(rand() * arr.length)]

// ---------- Users ----------

export type Role = 'Admin' | 'Manager' | 'Analyst' | 'Viewer'
export type UserStatus = 'active' | 'invited' | 'suspended'

export interface User {
  id: number
  name: string
  email: string
  role: Role
  status: UserStatus
  team: string
  lastActive: string // ISO date
  createdAt: string // ISO date
}

const FIRST = ['Aarav', 'Diya', 'Kabir', 'Meera', 'Rohan', 'Anaya', 'Vihaan', 'Isha', 'Arjun', 'Sara', 'Dev', 'Priya', 'Karan', 'Nisha', 'Rahul', 'Tara', 'Aditya', 'Zoya', 'Nikhil', 'Rhea'] as const
const LAST = ['Sharma', 'Patel', 'Reddy', 'Iyer', 'Khan', 'Das', 'Mehta', 'Nair', 'Gupta', 'Bose', 'Rao', 'Joshi', 'Kulkarni', 'Menon', 'Verma', 'Singh'] as const
const TEAMS = ['Platform', 'Growth', 'Data', 'Support', 'Design'] as const
const ROLES: readonly Role[] = ['Admin', 'Manager', 'Analyst', 'Viewer']
const STATUSES: readonly UserStatus[] = ['active', 'active', 'active', 'active', 'invited', 'suspended']

function isoDaysAgo(days: number): string {
  const d = new Date(2026, 6, 17)
  d.setDate(d.getDate() - days)
  return d.toISOString().slice(0, 10)
}

export const USERS: User[] = Array.from({ length: 123 }, (_, i) => {
  const first = pick(FIRST)
  const last = pick(LAST)
  return {
    id: 1001 + i,
    name: `${first} ${last}`,
    email: `${first.toLowerCase()}.${last.toLowerCase()}${i}@acme.dev`,
    role: pick(ROLES),
    status: pick(STATUSES),
    team: pick(TEAMS),
    lastActive: isoDaysAgo(Math.floor(rand() * 60)),
    createdAt: isoDaysAgo(60 + Math.floor(rand() * 500)),
  }
})

// ---------- Orders ----------

export type OrderStatus = 'paid' | 'pending' | 'refunded' | 'failed'

export interface Order {
  id: string
  customer: string
  product: string
  amount: number
  status: OrderStatus
  date: string
}

const PRODUCTS = ['Starter plan', 'Pro plan', 'Enterprise plan', 'Add-on: SSO', 'Add-on: Audit log', 'Support pack'] as const
const ORDER_STATUSES: readonly OrderStatus[] = ['paid', 'paid', 'paid', 'paid', 'pending', 'refunded', 'failed']

export const ORDERS: Order[] = Array.from({ length: 87 }, (_, i) => ({
  id: `ORD-${String(9000 - i).padStart(4, '0')}`,
  customer: `${pick(FIRST)} ${pick(LAST)}`,
  product: pick(PRODUCTS),
  amount: Math.round((49 + rand() * 1950) * 100) / 100,
  status: pick(ORDER_STATUSES),
  date: isoDaysAgo(Math.floor(i / 3)),
}))

// ---------- Dashboard series ----------

export const MONTHS = ['Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'] as const

// Monthly revenue vs. prior year, in USD thousands.
export const REVENUE = {
  current: [182, 175, 201, 228, 246, 219, 232, 258, 271, 265, 289, 304],
  prior: [148, 156, 162, 171, 189, 178, 185, 197, 210, 204, 216, 224],
}

// New signups per month.
export const SIGNUPS = [310, 285, 342, 398, 421, 376, 402, 445, 468, 452, 497, 521]

// Revenue share by plan (donut).
export const PLAN_SHARE = [
  { label: 'Pro', value: 1264 },
  { label: 'Enterprise', value: 986 },
  { label: 'Starter', value: 412 },
  { label: 'Add-ons', value: 208 },
]

export const KPIS = [
  { label: 'Revenue (Jul)', value: 304_000, format: 'currency', delta: +5.2 },
  { label: 'Active users', value: 8_412, format: 'number', delta: +3.1 },
  { label: 'New signups (Jul)', value: 521, format: 'number', delta: +4.8 },
  { label: 'Churn rate', value: 1.9, format: 'percent', delta: -0.3 },
] as const
