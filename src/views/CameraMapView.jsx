import { useEffect, useMemo, useState } from 'react'
import { Camera, MapPin, Radar, Search, ShieldAlert, SlidersHorizontal } from 'lucide-react'
import Panel from '../components/ui/Panel'
import MetricCard from '../components/ui/MetricCard'
import GISMap, { MapDetailCard } from '../components/gis/GISMap'
import { CAMERA_MAP, CAMERA_TOTALS, DISTRICTS, INCIDENTS, MAP_POINTS, REGION } from '../data/mock'

export default function CameraMapView({ onNavigate, navParam }) {
  const [layers, setLayers] = useState({ cameras: true, incidents: true, congestion: true })
  const [point, setPoint] = useState(null)
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('ALL')
  const [district, setDistrict] = useState('ALL')

  const toggleLayer = (id) => setLayers((prev) => ({ ...prev, [id]: !prev[id] }))

  useEffect(() => {
    if (navParam?.flyTo) {
      const p = MAP_POINTS.find((x) => x.id === navParam.flyTo)
      if (p) setPoint(p)
    }
  }, [navParam])

  const points = useMemo(() => {
    const q = query.trim().toLowerCase()
    return MAP_POINTS.filter((p) => {
      if (layers[p.kind] === false) return false
      if (q && !(p.label + ' ' + (p.sub || '')).toLowerCase().includes(q)) return false
      if (status !== 'ALL' && p.kind === 'camera') {
        if (status === 'ONLINE' && p.offline) return false
        if (status === 'OFFLINE' && !p.offline) return false
      }
      if (district !== 'ALL' && p.kind === 'camera') {
        const cam = CAMERA_MAP[p.cameraId]
        if (!cam || cam.district !== district) return false
      }
      return true
    })
  }, [query, status, district, layers])

  const openCamera = (id) => {
    if (id && onNavigate) onNavigate('live', { cameraId: id })
    setPoint(null)
  }
  const openIncident = (id) => {
    if (id && onNavigate) onNavigate('incidents', { incidentId: id })
    setPoint(null)
  }

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="mb-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-slate-400">Monitoring · {REGION.short}</p>
          <h1 className="text-xl font-bold tracking-tight text-slate-900">Camera Map — {REGION.name}</h1>
          <p className="mt-0.5 text-sm text-slate-500">{CAMERA_TOTALS.total} titik CCTV · status & kemacetan real-time</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="pointer-events-none absolute left-2.5 top-2.5 h-4 w-4 text-slate-400" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari kamera, insiden, ruas jalan…"
              className="input-command pl-9 sm:w-72"
              aria-label="Cari titik peta"
            />
          </div>
          <select value={status} onChange={(e) => setStatus(e.target.value)} className="input-command w-auto" aria-label="Filter status">
            <option value="ALL">Semua Status</option>
            <option value="ONLINE">Online</option>
            <option value="OFFLINE">Offline</option>
          </select>
          <select value={district} onChange={(e) => setDistrict(e.target.value)} className="input-command w-auto" aria-label="Filter kecamatan">
            <option value="ALL">Semua Kecamatan</option>
            {DISTRICTS.map((d) => <option key={d} value={d}>{d}</option>)}
          </select>
          <button type="button" className="btn" onClick={() => onNavigate && onNavigate('cameras')}>
            <SlidersHorizontal className="h-3.5 w-3.5 text-slate-400" /> Kelola Kamera
          </button>
        </div>
      </div>

      <div className="mb-4 grid grid-cols-2 gap-3 md:grid-cols-4">
        <MetricCard label="Kamera Online" value={CAMERA_TOTALS.online + ' / ' + CAMERA_TOTALS.total} sub={CAMERA_TOTALS.pct + '%'} tone="emerald" icon={Camera} />
        <MetricCard label="Offline" value={String(CAMERA_TOTALS.offline)} sub="perlu perawatan" tone="rose" icon={Radar} />
        <MetricCard label="Insiden Tampil" value={String(INCIDENTS.filter((i) => i.status !== 'RESOLVED').length)} sub="deteksi AI" tone="amber" icon={ShieldAlert} />
        <MetricCard label="Titik di Peta" value={String(points.length)} sub="camera + insiden + kemacetan" tone="slate" icon={MapPin} />
      </div>

      <Panel
        title="Peta Kamera & Insiden"
        subtitle="Klik marker untuk detail · kamera: warna status kemacetan"
        icon={MapPin}
        badge="58 TITIK"
        badgeTone="sky"
        bodyClassName="p-0"
      >
        <div className="relative h-[calc(100dvh-270px)] min-h-[440px] w-full">
          <GISMap
            className="h-full min-h-0 w-full"
            points={points}
            layers={layers}
            onToggleLayer={toggleLayer}
            selected={point && point.id}
            onSelect={setPoint}
            onOpenCamera={openCamera}
            onOpenIncident={openIncident}
            showLegend
            showLayerControl
          />
          {point && <MapDetailCard point={point} onClose={() => setPoint(null)} onOpenCamera={openCamera} onOpenIncident={openIncident} />}
          <div className="pointer-events-none absolute right-3 top-3 z-[1000] flex flex-col items-end gap-1.5 sm:flex-row">
            <span className="rounded-md border border-gray-200 bg-white/95 px-2.5 py-1 font-mono text-[9px] tracking-widest text-slate-500 shadow-sm">
              LANCAR
            </span>
            <span className="rounded-md border border-gray-200 bg-white/95 px-2.5 py-1 font-mono text-[9px] tracking-widest text-slate-500 shadow-sm">
              PADAT
            </span>
            <span className="rounded-md border border-gray-200 bg-white/95 px-2.5 py-1 font-mono text-[9px] tracking-widest text-slate-500 shadow-sm">
              MACET
            </span>
            <span className="rounded-md border border-gray-200 bg-white/95 px-2.5 py-1 font-mono text-[9px] tracking-widest text-slate-500 shadow-sm">
              INSIDEN
            </span>
          </div>
        </div>
      </Panel>
    </div>
  )
}