import { useEffect, useRef, useState } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import {
  Command,
  LayoutDashboard,
  LogOut,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Settings,
  ShoppingCart,
  Sun,
  Users,
} from 'lucide-react'
import { useTheme } from '../lib/theme'
import { logout } from '../lib/auth'
import { cx } from '../lib/utils'

export const NAV = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/users', label: 'Users', icon: Users },
  { to: '/orders', label: 'Orders', icon: ShoppingCart },
  { to: '/settings', label: 'Settings', icon: Settings },
] as const

function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState('')
  const [active, setActive] = useState(0)
  const navigate = useNavigate()
  const inputRef = useRef<HTMLInputElement>(null)

  const matches = NAV.filter((n) => n.label.toLowerCase().includes(q.toLowerCase()))

  useEffect(() => {
    if (open) {
      setQ('')
      setActive(0)
      requestAnimationFrame(() => inputRef.current?.focus())
    }
  }, [open])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 pt-[15vh]"
      onClick={onClose}
      role="dialog"
      aria-label="Command palette"
    >
      <div
        className="w-full max-w-md overflow-hidden rounded-xl border shadow-2xl"
        style={{ background: 'var(--surface-card)', borderColor: 'var(--hairline)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2 border-b px-3" style={{ borderColor: 'var(--hairline)' }}>
          <Search size={15} style={{ color: 'var(--text-muted)' }} aria-hidden />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => {
              setQ(e.target.value)
              setActive(0)
            }}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') setActive((a) => Math.min(a + 1, matches.length - 1))
              else if (e.key === 'ArrowUp') setActive((a) => Math.max(a - 1, 0))
              else if (e.key === 'Enter' && matches[active]) {
                navigate(matches[active].to)
                onClose()
              } else if (e.key === 'Escape') onClose()
            }}
            placeholder="Go to page…"
            className="w-full bg-transparent py-3 text-sm outline-none"
            style={{ color: 'var(--text-primary)' }}
          />
          <kbd className="rounded border px-1.5 py-0.5 text-[10px]" style={{ borderColor: 'var(--hairline)', color: 'var(--text-muted)' }}>
            esc
          </kbd>
        </div>
        <ul className="p-1.5">
          {matches.map((n, i) => (
            <li key={n.to}>
              <button
                className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm"
                style={{
                  background: i === active ? 'var(--accent)' : 'transparent',
                  color: i === active ? 'var(--accent-ink)' : 'var(--text-primary)',
                }}
                onMouseEnter={() => setActive(i)}
                onClick={() => {
                  navigate(n.to)
                  onClose()
                }}
              >
                <n.icon size={15} aria-hidden />
                {n.label}
              </button>
            </li>
          ))}
          {matches.length === 0 && (
            <li className="px-3 py-4 text-center text-sm" style={{ color: 'var(--text-muted)' }}>
              No pages match “{q}”
            </li>
          )}
        </ul>
      </div>
    </div>
  )
}

export default function Layout() {
  const [collapsed, setCollapsed] = useState(false)
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [dark, toggleTheme] = useTheme()
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPaletteOpen((o) => !o)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const current = NAV.find((n) => n.to === location.pathname)

  return (
    <div className="flex min-h-screen">
      <aside
        className={cx('flex shrink-0 flex-col border-r transition-all', collapsed ? 'w-14' : 'w-56')}
        style={{ background: 'var(--surface-card)', borderColor: 'var(--hairline)' }}
      >
        <div className="flex h-14 items-center gap-2 border-b px-4" style={{ borderColor: 'var(--hairline)' }}>
          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg text-sm font-bold" style={{ background: 'var(--accent)', color: 'var(--accent-ink)' }}>
            A
          </span>
          {!collapsed && (
            <span className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
              Acme Admin
            </span>
          )}
        </div>
        <nav className="flex-1 space-y-0.5 p-2">
          {NAV.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              end={n.to === '/'}
              title={collapsed ? n.label : undefined}
              className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium"
              style={({ isActive }) => ({
                background: isActive ? 'var(--accent)' : 'transparent',
                color: isActive ? 'var(--accent-ink)' : 'var(--text-secondary)',
              })}
            >
              <n.icon size={17} className="shrink-0" aria-hidden />
              {!collapsed && n.label}
            </NavLink>
          ))}
        </nav>
        <div className="border-t p-2" style={{ borderColor: 'var(--hairline)' }}>
          <button
            onClick={() => {
              logout()
              navigate('/login')
            }}
            title={collapsed ? 'Sign out' : undefined}
            className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:opacity-75"
            style={{ color: 'var(--text-secondary)' }}
          >
            <LogOut size={17} className="shrink-0" aria-hidden />
            {!collapsed && 'Sign out'}
          </button>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header
          className="flex h-14 items-center gap-3 border-b px-4"
          style={{ background: 'var(--surface-card)', borderColor: 'var(--hairline)' }}
        >
          <button
            onClick={() => setCollapsed((c) => !c)}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className="rounded-lg p-1.5 hover:opacity-75"
            style={{ color: 'var(--text-secondary)' }}
          >
            {collapsed ? <PanelLeftOpen size={17} aria-hidden /> : <PanelLeftClose size={17} aria-hidden />}
          </button>
          {/* breadcrumb */}
          <nav className="text-sm" aria-label="Breadcrumb" style={{ color: 'var(--text-muted)' }}>
            Acme <span className="mx-1">/</span>
            <span className="font-medium" style={{ color: 'var(--text-primary)' }}>
              {current?.label ?? 'Dashboard'}
            </span>
          </nav>
          <div className="ml-auto flex items-center gap-1.5">
            <button
              onClick={() => setPaletteOpen(true)}
              className="inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-sm"
              style={{ borderColor: 'var(--hairline)', color: 'var(--text-muted)' }}
            >
              <Command size={13} aria-hidden />
              <span className="hidden sm:inline">Jump to…</span>
              <kbd className="rounded border px-1 text-[10px]" style={{ borderColor: 'var(--hairline)' }}>
                Ctrl K
              </kbd>
            </button>
            <button
              onClick={toggleTheme}
              aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
              className="rounded-lg p-2 hover:opacity-75"
              style={{ color: 'var(--text-secondary)' }}
            >
              {dark ? <Sun size={17} aria-hidden /> : <Moon size={17} aria-hidden />}
            </button>
          </div>
        </header>
        <main className="min-w-0 flex-1 p-5">
          <Outlet />
        </main>
      </div>

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </div>
  )
}
