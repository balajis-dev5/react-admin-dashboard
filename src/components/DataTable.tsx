import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ArrowDown, ArrowUp, ArrowUpDown, ChevronLeft, ChevronRight, Download, Search } from 'lucide-react'
import { cx, downloadCsv } from '../lib/utils'

export interface Column<T> {
  key: keyof T & string
  header: string
  sortable?: boolean
  render?: (row: T) => React.ReactNode
  className?: string
}

export interface FilterDef {
  key: string
  label: string
  options: string[]
}

interface Props<T> {
  rows: T[]
  columns: Column<T>[]
  filters?: FilterDef[]
  searchKeys: (keyof T & string)[]
  csvName: string
  pageSize?: number
}

// Table state (search, filters, sort, page) lives in the URL — filtered views
// are shareable links, refresh-safe, and back-button correct.
export default function DataTable<T extends object>({
  rows,
  columns,
  filters = [],
  searchKeys,
  csvName,
  pageSize = 10,
}: Props<T>) {
  const [params, setParams] = useSearchParams()

  const q = params.get('q') ?? ''
  const sort = params.get('sort') ?? ''
  const dir = params.get('dir') === 'desc' ? 'desc' : 'asc'
  const page = Math.max(1, Number(params.get('page')) || 1)

  const patch = (updates: Record<string, string | null>) => {
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        for (const [k, v] of Object.entries(updates)) {
          if (v === null || v === '') next.delete(k)
          else next.set(k, v)
        }
        return next
      },
      { replace: true },
    )
  }

  const filtered = useMemo(() => {
    let out = rows
    if (q) {
      const needle = q.toLowerCase()
      out = out.filter((r) => searchKeys.some((k) => String(r[k]).toLowerCase().includes(needle)))
    }
    for (const f of filters) {
      const v = params.get(f.key)
      if (v) out = out.filter((r) => String((r as Record<string, unknown>)[f.key]) === v)
    }
    if (sort) {
      out = [...out].sort((a, b) => {
        const av = (a as Record<string, unknown>)[sort]
        const bv = (b as Record<string, unknown>)[sort]
        const cmp =
          typeof av === 'number' && typeof bv === 'number' ? av - bv : String(av).localeCompare(String(bv))
        return dir === 'desc' ? -cmp : cmp
      })
    }
    return out
  }, [rows, q, sort, dir, params, filters, searchKeys])

  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize))
  const safePage = Math.min(page, pageCount)
  const pageRows = filtered.slice((safePage - 1) * pageSize, safePage * pageSize)

  const toggleSort = (key: string) => {
    if (sort !== key) patch({ sort: key, dir: 'asc', page: null })
    else if (dir === 'asc') patch({ dir: 'desc', page: null })
    else patch({ sort: null, dir: null, page: null })
  }

  const inputStyle = {
    background: 'var(--surface-card)',
    borderColor: 'var(--hairline)',
    color: 'var(--text-primary)',
  } as const

  return (
    <div>
      {/* toolbar: search + filters + export in one row */}
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <div className="relative">
          <Search size={14} className="absolute top-2.5 left-2.5" style={{ color: 'var(--text-muted)' }} aria-hidden />
          <input
            value={q}
            onChange={(e) => patch({ q: e.target.value, page: null })}
            placeholder="Search…"
            aria-label="Search rows"
            className="w-56 rounded-lg border py-1.5 pr-3 pl-8 text-sm outline-none focus:ring-2"
            style={inputStyle}
          />
        </div>
        {filters.map((f) => (
          <select
            key={f.key}
            value={params.get(f.key) ?? ''}
            onChange={(e) => patch({ [f.key]: e.target.value, page: null })}
            aria-label={`Filter by ${f.label}`}
            className="rounded-lg border px-2.5 py-1.5 text-sm outline-none"
            style={inputStyle}
          >
            <option value="">All {f.label}</option>
            {f.options.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        ))}
        <div className="ml-auto flex items-center gap-3">
          <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
            {filtered.length} of {rows.length}
          </span>
          <button
            onClick={() => downloadCsv(csvName, filtered as unknown as Record<string, unknown>[])}
            className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-sm font-medium hover:opacity-80"
            style={inputStyle}
          >
            <Download size={14} aria-hidden />
            CSV
          </button>
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border" style={{ background: 'var(--surface-card)', borderColor: 'var(--hairline)' }}>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b text-left" style={{ borderColor: 'var(--hairline)' }}>
              {columns.map((c) => (
                <th key={c.key} className={cx('px-4 py-2.5 font-medium whitespace-nowrap', c.className)} style={{ color: 'var(--text-secondary)' }}>
                  {c.sortable ? (
                    <button onClick={() => toggleSort(c.key)} className="inline-flex items-center gap-1 hover:opacity-75">
                      {c.header}
                      {sort === c.key ? (
                        dir === 'asc' ? <ArrowUp size={12} aria-label="sorted ascending" /> : <ArrowDown size={12} aria-label="sorted descending" />
                      ) : (
                        <ArrowUpDown size={12} style={{ color: 'var(--text-muted)' }} aria-hidden />
                      )}
                    </button>
                  ) : (
                    c.header
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {pageRows.map((row, i) => (
              <tr
                key={i}
                className="border-b last:border-b-0"
                style={{ borderColor: 'var(--hairline)', color: 'var(--text-primary)' }}
              >
                {columns.map((c) => (
                  <td key={c.key} className={cx('px-4 py-2.5 whitespace-nowrap', c.className)}>
                    {c.render ? c.render(row) : String(row[c.key])}
                  </td>
                ))}
              </tr>
            ))}
            {pageRows.length === 0 && (
              <tr>
                <td colSpan={columns.length} className="px-4 py-10 text-center" style={{ color: 'var(--text-muted)' }}>
                  No rows match the current filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-3 flex items-center justify-between text-sm" style={{ color: 'var(--text-secondary)' }}>
        <span className="tnum">
          Page {safePage} of {pageCount}
        </span>
        <div className="flex gap-1">
          <button
            onClick={() => patch({ page: String(safePage - 1) })}
            disabled={safePage <= 1}
            aria-label="Previous page"
            className="rounded-lg border p-1.5 disabled:opacity-40"
            style={inputStyle}
          >
            <ChevronLeft size={15} aria-hidden />
          </button>
          <button
            onClick={() => patch({ page: String(safePage + 1) })}
            disabled={safePage >= pageCount}
            aria-label="Next page"
            className="rounded-lg border p-1.5 disabled:opacity-40"
            style={inputStyle}
          >
            <ChevronRight size={15} aria-hidden />
          </button>
        </div>
      </div>
    </div>
  )
}
