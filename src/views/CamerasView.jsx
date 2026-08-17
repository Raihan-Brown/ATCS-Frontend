import { useMemo, useState } from 'react'
import { Camera, Search, Settings2, SlidersHorizontal } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader'
import Panel from '../components/ui/Panel'
import StatusPill from '../components/ui/StatusPill'
import CameraConfigDrawer from '../components/admin/CameraConfigDrawer'
import { CAMERAS, CAMERA_TOTALS, DISTRICTS } from '../data/mock'

const CONG_CLS = { smooth: 'text-emerald-600', moderate: 'text-amber-600', heavy: 'text-rose-600' }
const TIER_PILL = {
  basic: 'border-slate-200 bg-slate-50 text-slate-500',
  pro: 'border-sky-200 bg-sky-50 text-sky-700',
  enterprise: 'border-violet-200 bg-violet-50 text-violet-700',
}

export default function CamerasView({ onNavigate }) {
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('ALL')
  const [district, setDistrict] = useState('ALL')
  const [tier, setTier] = useState('ALL')
  const [configs, setConfigs] = useState({})
  const [editingId, setEditingId] = useState(null)

  const effective = useMemo(() => {
    const map = {}
    CAMERAS.forEach((c) => {
      const cfg = configs[c.id]
      map[c.id] = cfg ? { ...c, ...cfg } : c
    })
    return map
  }, [configs])

  const list = useMemo(() => {
    let items = CAMERAS
    if (status !== 'ALL') items = items.filter((c) => c.status === status.toLowerCase())
    if (tier !== 'ALL') items = items.filter((c) => c.tier === tier.toLowerCase())
    if (district !== 'ALL') items = items.filter((c) => c.district === district)
    if (query.trim()) {
      const q = query.toLowerCase()
      items = items.filter((c) => (c.id + c.name + c.road).toLowerCase().includes(q))
    }
    return items
  }, [query, status, district, tier])

  const editing = editingId ? effective[editingId] : null

  const saveConfig = (updated) => {
    setConfigs((prev) => ({ ...prev, [updated.id]: { ...updated, id: updated.id } }))
    setEditingId(null)
  }

  return (
    <div>
      <PageHeader
        eyebrow="Administration · Kamera"
        title="Camera Management"
        description={CAMERA_TOTALS.total + ' titik CCTV · status, tier, dan konfigurasi AI per kamera.'}
        actions={
          <>
            <StatusPill label={CAMERA_TOTALS.pct + '% ONLINE'} tone={CAMERA_TOTALS.offline > 0 ? 'red' : 'green'} />
            <div className="relative">
              <Search className="pointer-events-none absolute left-2.5 top-2.5 h-4 w-4 text-slate-400" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari ID / nama / jalan…"
                className="input-command pl-9 sm:w-64"
                aria-label="Cari kamera"
              />
            </div>
          </>
        }
      />

      <div className="mb-4 flex flex-wrap items-center gap-2">
        <select value={status} onChange={(e) => setStatus(e.target.value)} className="input-command w-auto" aria-label="Filter status">
          <option value="ALL">Semua Status</option>
          <option value="ONLINE">Online</option>
          <option value="OFFLINE">Offline</option>
        </select>
        <select value={district} onChange={(e) => setDistrict(e.target.value)} className="input-command w-auto" aria-label="Filter kecamatan">
          <option value="ALL">Semua Kecamatan</option>
          {DISTRICTS.map((d) => <option key={d} value={d}>{d}</option>)}
        </select>
        <select value={tier} onChange={(e) => setTier(e.target.value)} className="input-command w-auto" aria-label="Filter tier">
          <option value="ALL">Semua Tier</option>
          <option value="BASIC">BASIC</option>
          <option value="PRO">PRO</option>
          <option value="ENTERPRISE">ENTERPRISE</option>
        </select>
        <span className="ml-auto font-mono text-[10px] tracking-widest text-slate-400">
          {list.length} TITIK DITAMPILKAN
        </span>
      </div>

      <Panel
        title="Register Kamera"
        subtitle="Klik baris untuk membuka konfigurasi"
        icon={Camera}
        badge={String(list.length)}
        badgeTone="sky"
        bodyClassName="p-0"
      >
        <div className="overflow-x-auto">
          <table className="table-command" aria-label="Register kamera">
            <thead>
              <tr>
                <th>Kamera</th>
                <th>Lokasi / Jalan</th>
                <th>Kecamatan</th>
                <th>Status</th>
                <th>Kemacetan</th>
                <th>Tier</th>
                <th>Modul AI</th>
                <th>Konfigurasi</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {list.map((c) => {
                const cur = effective[c.id]
                return (
                  <tr key={c.id} className="cursor-pointer hover:bg-gray-50" onClick={() => setEditingId(c.id)}>
                    <td>
                      <span className="flex items-center gap-2 font-mono font-semibold text-slate-800">
                        <Camera className="h-3.5 w-3.5 text-slate-400" /> {c.id}
                      </span>
                      <span className="mt-0.5 block font-mono text-[9px] tracking-wider text-slate-400">{c.fps} FPS · {c.direction}</span>
                    </td>
                    <td>
                      <span className="block text-slate-700">{c.name}</span>
                      <span className="block truncate font-mono text-[9px] tracking-wider text-slate-400">{c.road}</span>
                    </td>
                    <td className="text-slate-600">{c.district}</td>
                    <td>
                      <span className={'flex items-center gap-1.5 font-mono text-[10px] font-semibold ' + (c.status === 'offline' ? 'text-slate-400' : 'text-emerald-600')}>
                        <span className={'h-1.5 w-1.5 rounded-full ' + (c.status === 'offline' ? 'bg-slate-300' : 'bg-emerald-500')} />
                        {c.status.toUpperCase()}
                      </span>
                    </td>
                    <td className={'font-mono text-[10px] font-semibold uppercase ' + CONG_CLS[c.congestion]}>{c.congestion}</td>
                    <td><span className={'rounded-full border px-2 py-0.5 font-mono text-[9px] tracking-widest ' + TIER_PILL[cur.tier]}>{cur.tier}</span></td>
                    <td className="font-mono text-slate-700">{Object.values(cur.modules).filter(Boolean).length}/7</td>
                    <td>
                      <span className="font-mono text-[10px] text-slate-500">Terkonfigurasi</span>
                    </td>
                    <td>
                      <button type="button" className="btn !px-2 !py-1" onClick={(e) => { e.stopPropagation(); setEditingId(c.id) }} aria-label={'Konfigurasi ' + c.id}>
                        <Settings2 className="h-3.5 w-3.5 text-blue-600" />
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
          {list.length === 0 && (
            <div className="flex flex-col items-center gap-2 py-12 text-sm text-slate-400">
              <SlidersHorizontal className="h-6 w-6" />
              Tidak ada kamera yang cocok dengan filter.
            </div>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-3 border-t border-gray-100 px-3 py-2.5 font-mono text-[10px] tracking-wider text-slate-400">
          <span>TOTAL {CAMERA_TOTALS.total}</span>
          <span className="text-emerald-600">{CAMERA_TOTALS.online} ONLINE</span>
          <span className="text-rose-600">{CAMERA_TOTALS.offline} OFFLINE</span>
          <span className="text-slate-500">BASIC {CAMERA_TOTALS.byTier.basic}</span>
          <span className="text-sky-600">PRO {CAMERA_TOTALS.byTier.pro}</span>
          <span className="text-violet-600">ENTERPRISE {CAMERA_TOTALS.byTier.enterprise}</span>
        </div>
      </Panel>

      {editing && (
        <CameraConfigDrawer
          camera={editing}
          onClose={() => setEditingId(null)}
          onSave={saveConfig}
          onNavigate={onNavigate}
        />
      )}
    </div>
  )
}