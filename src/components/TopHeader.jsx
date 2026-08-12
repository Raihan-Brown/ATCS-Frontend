import { useEffect, useMemo, useState } from 'react'
import { Bell, ChevronDown, Clock, CloudSun, Menu, Search, ShieldCheck } from 'lucide-react'
import { NAV, findNavItem } from '../views/registry'
import { ALERTS, CAMERAS, INCIDENTS } from '../data/mock'

const SEARCH_POOL = [
  ...NAV.flatMap((g) => g.items.map((i) => ({ kind: 'module', id: i.id, label: i.label }))),
  ...CAMERAS.map((c) => ({ kind: 'camera', target: 'live', label: c.id + ' · ' + c.name })),
  ...INCIDENTS.map((i) => ({ kind: 'incident', target: 'incidents', label: i.id + ' · ' + i.type })),
]

export default function TopHeader({ activeId, onNavigate, onOpenNav }) {
  const [now, setNow] = useState(new Date())
  const [query, setQuery] = useState('')
  const [showBell, setShowBell] = useState(false)
  const [showSearch, setShowSearch] = useState(false)

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(t)
  }, [])

  const navItem = useMemo(() => findNavItem(activeId), [activeId])
  const unread = ALERTS.filter((a) => !a.read).length

  const results = useMemo(() => {
    if (!query.trim()) return []
    return SEARCH_POOL.filter((r) => r.label.toLowerCase().includes(query.toLowerCase())).slice(0, 8)
  }, [query])

  const date = now.toLocaleDateString('en-GB', { weekday: 'short', day: '2-digit', month: 'short' })
  const time = now.toLocaleTimeString('en-GB', { hour12: false })

function go(id) {
    onNavigate(id)
    setQuery('')
    setShowSearch(false)
  }

return (
    <header className="flex h-14 shrink-0 items-center gap-3 border-b border-gray-200 bg-white px-4">
      <button
        type="button"
        onClick={() => onOpenNav && onOpenNav()}
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-gray-200 text-slate-500 hover:bg-gray-50 hover:text-slate-800 lg:hidden"
        aria-label="Open navigation menu"
      >
        <Menu className="h-4 w-4" />
      </button>

      <div className="min-w-0">
        <p className="truncate text-[11px] font-medium text-slate-400">
          Command Center <span aria-hidden="true">/</span>{' '}
          <span className="font-semibold text-slate-800">{navItem ? navItem.label : ''}</span>
        </p>
        <p className="truncate text-[13px] font-bold tracking-tight text-slate-900">
          Omniscient Urban Intelligence
        </p>
      </div>

      <div id="topSearchWrap" className="relative mx-auto w-full max-w-md">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
        <input
          type="search"
          value={query}
          onChange={(e) => { setQuery(e.target.value); setShowSearch(true) }}
          onFocus={() => setShowSearch(true)}
          onBlur={() => setTimeout(() => setShowSearch(false), 150)}
          onKeyDown={(e) => { if (e.key === 'Enter' && results[0]) go(results[0].id || results[0].target) }}
          placeholder="Search cameras, incidents, modules…"
          className="input-command pl-9"
          aria-label="Global search"
        />
        {showSearch && results.length > 0 && (
          <ul className="absolute left-0 right-0 top-full z-30 mt-1 rounded-lg border border-gray-200 bg-white p-1 shadow-lg">
            {results.map((r) => (
              <li key={r.kind + r.label}>
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => go(r.id || r.target)}
                  className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-xs text-slate-700 hover:bg-gray-50"
                >
                  <Search className="h-3 w-3 text-slate-400" />
                  <span className="truncate">{r.label}</span>
                  <span className="ml-auto font-mono text-[9px] uppercase tracking-widest text-slate-400">{r.kind}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="ml-auto flex items-center gap-2 sm:gap-3">
        <button type="button" className="hidden items-center gap-1.5 rounded-full border border-sky-200 bg-sky-50 px-2.5 py-1 text-xs font-medium text-sky-700 lg:flex">
          <CloudSun className="h-3.5 w-3.5" /> 28° · Partly Cloudy
        </button>

        <div className="hidden items-center gap-1.5 font-mono text-xs text-slate-600 md:flex" aria-label="Current time">
          <Clock className="h-3.5 w-3.5 text-slate-400" />
          <span className="tabular-nums">{time}</span>
          <span className="text-slate-400">{date}</span>
        </div>

        <div className="relative">
          <button
            type="button"
            onClick={() => setShowBell((v) => !v)}
            aria-label={'Notifications, ' + unread + ' unread'}
            aria-expanded={showBell}
            className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-slate-500 transition-colors hover:bg-gray-50 hover:text-slate-800"
          >
            <Bell className="h-4 w-4" />
            {unread > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-500 px-1 font-mono text-[9px] font-bold text-white">
                {unread}
              </span>
            )}
          </button>
          {showBell && (
            <div className="absolute right-0 top-11 z-30 w-80 rounded-xl border border-gray-200 bg-white shadow-lg">
              <div className="flex items-center justify-between border-b border-gray-100 px-3 py-2">
                <p className="text-sm font-semibold text-slate-800">Notifications</p>
                <span className="font-mono text-[10px] text-slate-400">{unread} unread</span>
              </div>
              <ul className="max-h-80 overflow-y-auto p-1">
                {ALERTS.slice(0, 5).map((a) => (
                  <li key={a.id}>
                    <button type="button" onClick={() => { go('alerts'); setShowBell(false) }} className="w-full rounded-md px-2 py-2 text-left hover:bg-gray-50">
                      <p className={'truncate text-xs ' + (a.read ? 'text-slate-600' : 'font-semibold text-slate-900')}>{a.message}</p>
                      <p className="mt-0.5 font-mono text-[9px] tracking-wider text-slate-400">{a.type} · {a.time}</p>
                    </button>
                  </li>
                ))}
              </ul>
              <div className="border-t border-gray-100 p-2">
                <button type="button" onClick={() => { go('alerts'); setShowBell(false) }} className="w-full rounded-md py-1.5 text-center text-xs font-semibold text-blue-600 hover:bg-blue-50">
                  View all alerts
                </button>
              </div>
            </div>
          )}
        </div>

        <button type="button" className="flex items-center gap-2 rounded-lg border border-gray-200 py-1 pl-1 pr-2.5 transition-colors hover:border-gray-300" aria-label="Operator profile">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-blue-600 text-white">
            <ShieldCheck className="h-4 w-4" />
          </span>
          <span className="hidden text-left md:block">
            <span className="block text-xs font-semibold text-slate-800">Cmdr. Ryuzaki</span>
            <span className="block font-mono text-[9px] uppercase tracking-widest text-slate-400">Level 5</span>
          </span>
          <ChevronDown className="hidden h-3.5 w-3.5 text-slate-400 md:block" />
        </button>
      </div>
    </header>
  )
}
