import { useEffect, useMemo, useState } from 'react'
import { Camera, MonitorPlay, Search, Video } from 'lucide-react'
import Panel from '../components/ui/Panel'
import CameraDetail from '../components/vision/CameraDetail'
import AiModuleToggles from '../components/vision/AiModuleToggles'
import { CAMERA_MAP, CAMERAS, CAMERA_TOTALS } from '../data/mock'

const CONG_CLS = { smooth: 'text-emerald-600', moderate: 'text-amber-600', heavy: 'text-rose-600' }

export default function LiveView({ onNavigate, navParam }) {
  const [selectedId, setSelectedId] = useState(navParam?.cameraId || 'KBB-03')
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('ALL')
  const [overrides, setOverrides] = useState({})

  useEffect(() => {
    if (navParam?.cameraId) setSelectedId(navParam.cameraId)
  }, [navParam])

  const selected = CAMERA_MAP[selectedId] || CAMERAS[0]

  const effectiveModules = { ...selected.modules, ...(overrides[selected.id] || {}) }
  const effectiveCamera = { ...selected, modules: effectiveModules }

  const list = useMemo(() => {
    let items = CAMERAS
    if (statusFilter !== 'ALL') items = items.filter((c) => c.status === statusFilter.toLowerCase())
    if (query.trim()) {
      const q = query.toLowerCase()
      items = items.filter((c) => (c.id + c.name + c.road + c.district).toLowerCase().includes(q))
    }
    return items
  }, [query, statusFilter])

  const toggleModule = (id, value) => {
    setOverrides((prev) => ({
      ...prev,
      [selected.id]: { ...effectiveModules, [id]: value },
    }))
  }

  return (
    <div className="flex h-[calc(100dvh-150px)] min-h-[540px] flex-col">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="mb-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-slate-400">Monitoring · Live View</p>
          <h1 className="text-xl font-bold tracking-tight text-slate-900">Live Camera Monitoring</h1>
          <p className="mt-0.5 text-sm text-slate-500">{selected.id} · {selected.name}</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1 font-mono text-[10px] tracking-widest text-emerald-700">
            <Video className="h-3.5 w-3.5" /> {CAMERA_TOTALS.online}/{CAMERA_TOTALS.total} ONLINE
          </span>
          {selected.status !== 'offline' && (
            <button type="button" className="btn btn--primary" onClick={() => onNavigate && onNavigate('map', { flyTo: selected.id })}>
              <MonitorPlay className="h-4 w-4" /> Lihat di Map
            </button>
          )}
        </div>
      </div>

      <div className="mt-4 grid min-h-0 flex-1 grid-cols-1 gap-4 xl:grid-cols-12">
        <div className="min-h-0 xl:col-span-8">
          <CameraDetail camera={effectiveCamera} onClose={null} />
        </div>

        <div className="flex min-h-0 flex-col gap-4 xl:col-span-4">
          <Panel
            title="Daftar Kamera"
            subtitle={list.length + ' dari ' + CAMERAS.length + ' kamera'}
            icon={Camera}
            badge={String(list.length)}
            badgeTone="emerald"
            bodyClassName="p-3"
            className="min-h-0 flex-1"
            headerAction={
              <div className="flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white p-0.5">
                {['ALL', 'ONLINE', 'OFFLINE'].map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setStatusFilter(f)}
                    className={'rounded px-2 py-0.5 text-[10px] font-semibold ' + (statusFilter === f ? 'bg-blue-600 text-white' : 'text-slate-500 hover:bg-gray-100')}
                  >
                    {f}
                  </button>
                ))}
              </div>
            }
          >
            <div className="flex min-h-0 flex-1 flex-col">
              <div className="mb-2 relative shrink-0">
                <Search className="pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Cari kamera / lokasi…"
                  className="input-command pl-8 !py-1.5"
                  aria-label="Cari kamera"
                />
              </div>
              <ul className="w-full flex-1 space-y-1 overflow-y-auto pr-0.5 min-h-0">
                {list.map((c) => {
                  const sel = c.id === selected.id
                  return (
                    <li key={c.id}>
                      <button
                        type="button"
                        onClick={() => setSelectedId(c.id)}
                        className={
                          'flex w-full items-center gap-2 rounded-lg border px-2.5 py-2 text-left transition-colors ' +
                          (sel ? 'border-blue-300 bg-blue-50/70' : 'border-gray-100 bg-gray-50 hover:bg-gray-100/70')
                        }
                      >
                        <span className={'h-2 w-2 shrink-0 rounded-full ' + (c.status === 'offline' ? 'bg-slate-300' : 'bg-emerald-500')} />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-xs font-semibold text-slate-800">{c.id} · {c.name}</span>
                          <span className="block truncate font-mono text-[9px] tracking-wider text-slate-400">{c.road}</span>
                        </span>
                        <span className={'shrink-0 font-mono text-[9px] uppercase ' + (c.status === 'offline' ? 'text-slate-400' : CONG_CLS[c.congestion])}>
                          {c.status === 'offline' ? 'OFF' : c.congestion}
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>
          </Panel>

          <Panel
            title="Modul AI"
            subtitle="Per-kamera · tier langganan"
            icon={Video}
            badge={String(effectiveModules && Object.values(effectiveModules).filter(Boolean).length) + ' ON'}
            badgeTone="sky"
            bodyClassName="p-3"
            className="shrink-0"
          >
            <AiModuleToggles camera={effectiveCamera} onChange={toggleModule} />
          </Panel>
        </div>
      </div>
    </div>
  )
}