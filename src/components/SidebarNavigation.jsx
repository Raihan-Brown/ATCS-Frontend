import { useState } from 'react'
import { ChevronsLeft, Radar } from 'lucide-react'
import { NAV } from '../views/registry'
import { ZONES } from '../data/mock'

export default function SidebarNavigation({ active, onSelect, collapsed, onToggleCollapsed }) {
  const [selZone, setSelZone] = useState('Sector 07')

  return (
    <aside
      className={[
        'flex h-full flex-col border-r border-gray-200 bg-white transition-[width] duration-200',
        collapsed ? 'w-[72px]' : 'w-64',
      ].join(' ')}
    >
      <div className="flex items-center gap-3 border-b border-gray-100 px-4 py-4">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white shadow-sm">
          <Radar className="h-5 w-5" />
        </span>
        {!collapsed && (
          <span className="min-w-0">
            <span className="block truncate text-sm font-bold tracking-tight text-slate-900">OMNI-INTEL</span>
            <span className="block truncate font-mono text-[9px] uppercase tracking-[0.18em] text-slate-400">Urban Intelligence</span>
          </span>
        )}
      </div>

      <nav className="min-h-0 flex-1 overflow-y-auto px-3 py-3" aria-label="Primary">
        {NAV.map((group) => (
          <div key={group.label} className={'mb-3 ' + (collapsed ? 'flex justify-center' : '')}>
            {!collapsed && <p className="nav-group-label mb-1">{group.label}</p>}
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const isActive = active === item.id
                const Icon = item.icon
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => onSelect(item.id)}
                      title={collapsed ? item.label : undefined}
                      aria-current={isActive ? 'page' : undefined}
                      className={
                        (isActive ? 'sidebar-item sidebar-item--active' : 'sidebar-item ') +
                        (collapsed ? '!justify-center !px-0' : '')
                      }
                    >
                      <Icon className="h-[18px] w-[18px] shrink-0" />
                      {!collapsed && <span className="truncate">{item.label}</span>}
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}

        {!collapsed && (
          <div className="mb-1 mt-5">
            <p className="nav-group-label mb-1">Sectors</p>
            <ul className="space-y-0.5">
              {ZONES.map((z) => {
                const sel = selZone === z.name
                return (
                  <li key={z.name}>
                    <button
                      type="button"
                      onClick={() => setSelZone(z.name)}
                      className={
                        'flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs transition-colors ' +
                        (sel ? 'bg-gray-100 font-semibold text-slate-800' : 'text-slate-500 hover:bg-gray-50 hover:text-slate-700')
                      }
                    >
                      <span
                        className={'h-1.5 w-1.5 shrink-0 rounded-full ' + (z.load === 'HIGH' ? 'bg-amber-500' : z.load === 'MEDIUM' ? 'bg-sky-400' : 'bg-emerald-500')}
                      />
                      <span className="flex-1 truncate text-left">{z.name}</span>
                      <span className="font-mono text-[9px] tabular-nums text-slate-400">{z.cameras}</span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>
        )}
      </nav>

      <div className="border-t border-gray-100 p-3">
        <button
          type="button"
          onClick={() => onToggleCollapsed()}
          className={
            'flex w-full items-center gap-3 rounded-lg px-3 py-2 text-xs font-medium text-slate-500 transition-colors hover:bg-gray-100 hover:text-slate-800 ' +
            (collapsed ? 'justify-center !px-0' : '')
          }
        >
          <ChevronsLeft className={'h-4 w-4 transition-transform duration-200 ' + (collapsed ? 'rotate-180' : '')} />
          {!collapsed && <span>Collapse sidebar</span>}
        </button>
      </div>
    </aside>
  )
}
