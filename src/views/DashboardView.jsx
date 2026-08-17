import { useMemo, useState } from 'react'
import { Activity, Camera, Map, Radar, ShieldAlert, TrafficCone } from 'lucide-react'
import Panel from '../components/ui/Panel'
import MetricCard from '../components/ui/MetricCard'
import StatusPill from '../components/ui/StatusPill'
import GISMap, { MapDetailCard } from '../components/gis/GISMap'
import IncidentList from '../components/incidents/IncidentList'
import {
  ALERTS, CAMERAS, CAMERA_TOTALS, INCIDENTS, MAP_POINTS, REGION, SYSTEM, VEHICLE_STATS,
} from '../data/mock'

const CONG_CLS = { smooth: 'text-emerald-600', moderate: 'text-amber-600', heavy: 'text-rose-600' }

export default function DashboardView({ onNavigate }) {
  const [layers, setLayers] = useState({ cameras: true, incidents: true, congestion: true })
  const [point, setPoint] = useState(null)
  const [camQuery, setCamQuery] = useState('')
  const [camStatus, setCamStatus] = useState('ALL')

  const toggleLayer = (id) => setLayers((prev) => ({ ...prev, [id]: !prev[id] }))

  const activeIncidents = INCIDENTS.filter((i) => i.status !== 'RESOLVED')

  const camList = useMemo(() => {
    let items = CAMERAS
    if (camStatus !== 'ALL') items = items.filter((c) => c.status === camStatus.toLowerCase())
    if (camQuery.trim()) {
      const q = camQuery.toLowerCase()
      items = items.filter((c) => (c.id + c.name + c.road + c.district).toLowerCase().includes(q))
    }
    return items
  }, [camQuery, camStatus])

  const openCamera = (id) => {
    if (id && onNavigate) onNavigate('live', { cameraId: id })
    setPoint(null)
  }
  const openIncident = (id) => {
    if (id && onNavigate) onNavigate('incidents', { incidentId: id })
    setPoint(null)
  }

  return (
    <div className="flex h-[calc(100dvh-150px)] min-h-[540px] flex-col">
      <div className="flex shrink-0 flex-wrap items-end justify-between gap-3">
        <div>
          <p className="mb-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-slate-400">
            ATSC Ops · {REGION.short} · {REGION.name}
          </p>
          <h1 className="text-xl font-bold tracking-tight text-slate-900">Dashboard Operasional</h1>
          <p className="mt-0.5 text-sm text-slate-500">Pemantauan lalu lintas berbasis AI · {CAMERA_TOTALS.total} titik CCTV</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <StatusPill label={'SISTEM ' + SYSTEM.status} tone="green" />
          <StatusPill label={'AI ' + SYSTEM.aiEngine} tone="blue" pulse={false} />
          <StatusPill label={'JARINGAN ' + SYSTEM.cameraNetwork} tone={SYSTEM.status === 'ONLINE' ? 'green' : 'amber'} pulse={false} />
          <button type="button" className="btn" onClick={() => onNavigate && onNavigate('map')}>
            <Map className="h-3.5 w-3.5 text-blue-600" /> Full Map
          </button>
        </div>
      </div>

      <div className="mt-3 grid shrink-0 grid-cols-2 gap-3 lg:grid-cols-4">
        <MetricCard label="Kamera Online" value={CAMERA_TOTALS.online + ' / ' + CAMERA_TOTALS.total} sub={CAMERA_TOTALS.pct + '% ketersediaan'} tone="emerald" icon={Camera} />
        <MetricCard label="Offline" value={String(CAMERA_TOTALS.offline)} sub="dalam perawatan" tone="rose" icon={Activity} />
        <MetricCard label="Insiden Aktif" value={String(activeIncidents.length)} sub={activeIncidents.filter((i) => i.severity === 'CRITICAL').length + ' kritis'} tone="amber" icon={ShieldAlert} />
        <MetricCard label="Index Kemacetan" value={VEHICLE_STATS.congestionIndex.toFixed(1)} sub="rata-rata jaringan" tone="slate" icon={TrafficCone} />
      </div>

      <div className="mt-3 grid min-h-0 flex-1 grid-cols-1 gap-4 lg:grid-cols-3">
        <Panel
          title="Peta Kamera CCTV"
          subtitle={CAMERA_TOTALS.total + ' titik · status & kemacetan langsung'}
          icon={Radar}
          badge="LIVE"
          badgeTone="sky"
          bodyClassName="p-0"
          className="min-h-0 lg:col-span-2"
        >
          <div className="relative h-full min-h-0 w-full">
            <GISMap
              className="h-full min-h-0 w-full"
              points={MAP_POINTS}
              layers={layers}
              onToggleLayer={toggleLayer}
              selected={point && point.id}
              onSelect={setPoint}
              onOpenCamera={openCamera}
              onOpenIncident={openIncident}
              showLegend
            />
            {point && <MapDetailCard point={point} onClose={() => setPoint(null)} onOpenCamera={openCamera} onOpenIncident={openIncident} />}
          </div>
        </Panel>

        <div className="flex min-h-0 flex-col gap-4 lg:col-span-1">
          <Panel
            title="Kamera"
            subtitle="Cari & buka live view"
            icon={Camera}
            badge={CAMERA_TOTALS.total}
            badgeTone="emerald"
            bodyClassName="p-3"
            className="min-h-0 flex-1"
            headerAction={
              <div className="flex items-center gap-1 rounded-lg border border-gray-200 bg-white p-0.5">
                {['ALL', 'ONLINE', 'OFFLINE'].map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setCamStatus(f)}
                    className={'rounded px-2 py-0.5 text-[10px] font-semibold ' + (camStatus === f ? 'bg-blue-600 text-white' : 'text-slate-500 hover:bg-gray-100')}
                  >
                    {f}
                  </button>
                ))}
              </div>
            }
          >
            <div className="flex min-h-0 flex-1 flex-col">
              <input
                type="search"
                value={camQuery}
                onChange={(e) => setCamQuery(e.target.value)}
                placeholder="Cari kamera / jalan / kecamatan…"
                className="input-command mb-2 !py-1.5 shrink-0"
                aria-label="Cari kamera"
              />
              <ul className="min-h-0 w-full flex-1 space-y-1 overflow-y-auto pr-0.5">
                {camList.slice(0, 18).map((c) => (
                  <li key={c.id}>
                    <button
                      type="button"
                      onClick={() => openCamera(c.id)}
                      onMouseEnter={() => setPoint({ ...c, id: c.id, coords: c.coords, kind: 'camera', label: c.id + ' · ' + c.name, sub: c.road, cameraId: c.id, congestion: c.congestion, offline: c.status === 'offline' })}
                      className="flex w-full items-center gap-2 rounded-lg border border-gray-100 bg-gray-50 px-2.5 py-1.5 text-left hover:bg-gray-100/80"
                    >
                      <span className={'h-2 w-2 shrink-0 rounded-full ' + (c.status === 'offline' ? 'bg-slate-300' : 'bg-emerald-500')} />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-xs font-medium text-slate-700">{c.id} · {c.name}</span>
                        <span className="block truncate font-mono text-[9px] tracking-wider text-slate-400">{c.road}</span>
                      </span>
                      <span className={'shrink-0 font-mono text-[9px] uppercase ' + (c.status === 'offline' ? 'text-slate-400' : CONG_CLS[c.congestion])}>
                        {c.status === 'offline' ? 'OFF' : c.congestion}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </Panel>

          <Panel
            title="Insiden Terkini"
            subtitle="Deteksi AI · real-time"
            icon={ShieldAlert}
            badge={String(activeIncidents.length)}
            badgeTone="rose"
            bodyClassName="p-3"
            className="shrink-0"
            headerAction={
              <button type="button" className="btn btn--ghost !px-2 !py-1 text-xs" onClick={() => onNavigate && onNavigate('incidents')}>
                Lihat Semua
              </button>
            }
          >
            <IncidentList incidents={activeIncidents.slice(0, 4)} compact onSelect={(i) => onNavigate && onNavigate('incidents', { incidentId: i.id })} />
          </Panel>
        </div>
      </div>

      <div className="mt-3 hidden shrink-0 items-center gap-2 lg:flex">
        {ALERTS.slice(0, 3).map((a) => (
          <span key={a.id} className="flex min-w-0 items-center gap-1.5 rounded-md border border-gray-200 bg-white px-2 py-1 text-[11px] text-slate-500">
            <TrafficCone className={'h-3 w-3 shrink-0 ' + (a.type === 'CRITICAL' ? 'text-rose-500' : a.type === 'HIGH' ? 'text-amber-500' : 'text-sky-500')} />
            <span className="truncate">{a.message}</span>
          </span>
        ))}
      </div>
    </div>
  )
}