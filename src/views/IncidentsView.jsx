import { useEffect, useMemo, useState } from 'react'
import { AlertTriangle, ArrowRightLeft, Search, TrafficCone } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader'
import Panel from '../components/ui/Panel'
import StatusPill from '../components/ui/StatusPill'
import IncidentList from '../components/incidents/IncidentList'
import IncidentDetail from '../components/incidents/IncidentDetail'
import { INCIDENTS, INCIDENT_WORKFLOW } from '../data/mock'

const CATEGORY_TABS = [
  { id: 'ALL', label: 'Semua' },
  { id: 'congestion', label: 'Kemacetan' },
  { id: 'wrongway', label: 'Melawan Arus' },
  { id: 'accident', label: 'Kecelakaan' },
]

const STATUS_TABS = ['ALL', 'ACTIVE', 'RESOLVED']
const CATEGORY_ICON = { accident: AlertTriangle, congestion: TrafficCone, wrongway: ArrowRightLeft }

export default function IncidentsView({ onNavigate, navParam }) {
  const [tab, setTab] = useState('ALL')
  const [cat, setCat] = useState('ALL')
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    if (navParam?.incidentId) {
      const inc = INCIDENTS.find((i) => i.id === navParam.incidentId)
      if (inc) setSelected(inc)
    }
  }, [navParam])

  const list = useMemo(() => {
    let items = INCIDENTS
    if (tab === 'ACTIVE') items = items.filter((i) => i.status !== 'RESOLVED')
    if (tab === 'RESOLVED') items = items.filter((i) => i.status === 'RESOLVED')
    if (cat !== 'ALL') items = items.filter((i) => i.category === cat)
    if (query.trim()) {
      const q = query.toLowerCase()
      items = items.filter((i) => (i.id + i.type + i.location + i.cameraId).toLowerCase().includes(q))
    }
    return items
  }, [tab, cat, query])

  const active = INCIDENTS.filter((i) => i.status !== 'RESOLVED')
  const critical = active.filter((i) => i.severity === 'CRITICAL').length
  const countsByCat = { congestion: 0, wrongway: 0, accident: 0 }
  active.forEach((i) => { countsByCat[i.category]++ })

  const openCamera = (cameraId) => {
    setSelected(null)
    if (onNavigate) onNavigate('live', { cameraId })
  }

  return (
    <div>
      <PageHeader
        eyebrow="Monitoring · Insiden"
        title="Insiden & Alert Lalu Lintas"
        description="Deteksi AI: kemacetan, kendaraan melawan arus, dan kecelakaan."
        actions={
          <>
            <div className="relative">
              <Search className="pointer-events-none absolute left-2.5 top-2.5 h-4 w-4 text-slate-400" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari insiden, lokasi, kamera…"
                className="input-command pl-9 sm:w-64"
                aria-label="Cari insiden"
              />
            </div>
            <button type="button" className="btn" onClick={() => onNavigate && onNavigate('map')}>
              Lihat di Map
            </button>
          </>
        }
      />

      <div className="mb-4 flex flex-wrap items-center gap-2">
        <StatusPill label={active.length + ' AKTIF'} tone="red" />
        <StatusPill label={critical + ' KRITIS'} tone="red" pulse={false} />
        <StatusPill label={'KEMACETAN ' + countsByCat.congestion + ' · ARUS ' + countsByCat.wrongway + ' · LAKA ' + countsByCat.accident} tone="amber" pulse={false} />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <Panel
          title="Daftar Insiden"
          subtitle="Prioritas berdasarkan severity · status live"
          icon={AlertTriangle}
          badge={String(list.length) + ' ROWS'}
          badgeTone="rose"
          bodyClassName="p-3"
          className="xl:col-span-8"
          headerAction={
            <div className="flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white p-1 shadow-sm">
              {STATUS_TABS.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTab(t)}
                  className={'rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors ' + (tab === t ? 'bg-blue-600 text-white' : 'text-slate-500 hover:bg-gray-100')}
                >
                  {t}
                </button>
              ))}
            </div>
          }
        >
          <div className="mb-3 flex flex-wrap items-center gap-1.5">
            {CATEGORY_TABS.map((c) => {
              const Icon = CATEGORY_ICON[c.id]
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setCat(c.id)}
                  className={
                    'flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-colors ' +
                    (cat === c.id ? 'border-blue-300 bg-blue-50 text-blue-700' : 'border-gray-200 bg-white text-slate-500 hover:bg-gray-50')
                  }
                >
                  {Icon && <Icon className="h-3 w-3" />} {c.label}
                </button>
              )
            })}
          </div>
          <IncidentList incidents={list} onSelect={setSelected} selectedId={selected && selected.id} />
        </Panel>

        <div className="flex flex-col gap-4 xl:col-span-4">
          <Panel title="Alur Penanganan" subtitle="Detected → Investigating → Responding → Resolved" icon={TrafficCone} bodyClassName="p-4">
            <ol className="w-full space-y-2">
              {INCIDENT_WORKFLOW.map((step, i) => {
                const count = INCIDENTS.filter((x) => x.status === step).length
                return (
                  <li key={step} className="flex items-center gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-100 font-mono text-[10px] font-bold text-slate-500">{i + 1}</span>
                    <span className="flex-1 text-sm text-slate-700">{step}</span>
                    <span className="rounded-full bg-gray-100 px-2 py-0.5 font-mono text-[10px] text-slate-600">{count}</span>
                  </li>
                )
              })}
            </ol>
          </Panel>

          <Panel title="Sumber Deteksi" subtitle="Dari mana insiden berasal" icon={AlertTriangle} bodyClassName="p-4">
            <ul className="w-full space-y-2 text-sm">
              <li className="flex items-center justify-between"><span className="text-slate-600">AI Vision (CCTV)</span><span className="font-mono text-slate-800">92%</span></li>
              <li className="flex items-center justify-between"><span className="text-slate-600">Laporan Petugas</span><span className="font-mono text-slate-800">6%</span></li>
              <li className="flex items-center justify-between"><span className="text-slate-600">Masyarakat</span><span className="font-mono text-slate-800">2%</span></li>
            </ul>
          </Panel>

          <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-[12px] text-amber-800">
            Modul AI perlu aktif di tier PRO/ENTERPRISE untuk deteksi kemacetan, melawan arus, dan kecelakaan. Lihat konfigurasi di menu
            {' '}<button type="button" className="font-semibold underline" onClick={() => onNavigate && onNavigate('ai-config')}>AI Configuration</button>.
          </div>
        </div>
      </div>

      <IncidentDetail incident={selected} onClose={() => setSelected(null)} onOpenCamera={openCamera} />
    </div>
  )
}