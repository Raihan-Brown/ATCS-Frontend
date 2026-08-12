import { useState } from 'react'
import { MapPin, Radar, Search } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader'
import Panel from '../components/ui/Panel'
import StatusPill from '../components/ui/StatusPill'
import MetricCard from '../components/ui/MetricCard'
import GISMap, { MapDetailCard } from '../components/gis/GISMap'
import { CAMERA_TOTALS, INCIDENTS, LAYER_TYPES, MAP_POINTS, ZONES } from '../data/mock'

export default function GISMapView() {
  const [layers, setLayers] = useState({ cameras: true, incidents: true, congestion: true, weather: true, iot: true })
  const [point, setPoint] = useState(null)
  const [query, setQuery] = useState('')
  const [zone, setZone] = useState('ALL')

  const toggleLayer = (id) => setLayers((prev) => ({ ...prev, [id]: !prev[id] }))

const results = query.trim()
    ? MAP_POINTS.filter((p) => p.label.toLowerCase().includes(query.toLowerCase())).slice(0, 6)
    : []

  return (
    <div>
      <PageHeader
        eyebrow='GIS / Digital Twin'
        title='Operational Map'
        description='Every intersection, sensor and incident represented in the digital twin of Bandung Metro.'
        actions={
          <>
            <div className='relative'>
              <Search className='pointer-events-none absolute left-2.5 top-2.5 h-4 w-4 text-slate-400' aria-hidden='true' />
              <input
                type='search'
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder='Search camera, incident, sensor…'
                className='input-command pl-9 sm:w-72'
                aria-label='Search map points'
              />
              {results.length > 0 && (
                <ul className='absolute right-0 top-full z-20 mt-1 w-full rounded-lg border border-gray-200 bg-white p-1 shadow-lg'>
                  {results.map((r) => (
                    <li key={r.id}>
                      <button
                        type='button'
                        onClick={() => { setPoint(r); setQuery('') }}
                        className='flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-xs text-slate-700 hover:bg-gray-50'
                      >
                        <MapPin className='h-3 w-3 text-slate-400' /> {r.label}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <select value={zone} onChange={(e) => setZone(e.target.value)} className='input-command w-auto' aria-label='Filter by zone'>
              <option value='ALL'>All Zones</option>
              {ZONES.map((z) => <option key={z.name} value={z.name}>{z.name}</option>)}
            </select>
          </>
        }
      />

      <div className='mb-4 grid grid-cols-2 gap-3 md:grid-cols-4 2xl:grid-cols-5'>
        <MetricCard label='Cameras Online' value={CAMERA_TOTALS.online.toLocaleString()} sub={CAMERA_TOTALS.pct + '% network'} tone='emerald' icon={Radar} />
        <MetricCard label='Active Incidents' value={String(INCIDENTS.filter((i) => i.status !== 'RESOLVED').length)} sub='closed-loop tracking' tone='rose' icon={MapPin} />
        <MetricCard label='Live Layers' value={String(LAYER_TYPES.length)} sub='operational overlays' tone='sky' icon={Radar} />
        <MetricCard label='Map Nodes' value={String(MAP_POINTS.length)} sub='semantic markers' tone='slate' icon={MapPin} />
        <MetricCard label='Digital Twin Sync' value='1.02s' sub='delta < 2s target' tone='sky' icon={Radar} />
      </div>

      <Panel
        title='Digital Twin Surface'
        subtitle='Physical city + digital intelligence overlay'
        icon={Radar}
        badge='TWIN'
        badgeTone='sky'
        bodyClassName='p-0'
      >
        <div className='relative h-[560px] w-full'>
          <GISMap
            layers={layers}
            onToggleLayer={toggleLayer}
            selected={point && point.id}
            onSelect={setPoint}
            showLegend
            showLayerControl
          />
          {point && <MapDetailCard point={point} onClose={() => setPoint(null)} />}
          <div className='absolute right-3 top-3 z-[1000] flex flex-col gap-1.5 sm:flex-row'>
            <StatusPill label='NORMAL' tone='green' pulse={false} />
            <StatusPill label='WARNING' tone='amber' pulse={false} />
            <StatusPill label='INCIDENT' tone='red' pulse={false} />
          </div>
        </div>
      </Panel>
    </div>
  )
}
