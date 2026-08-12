import { useState } from 'react'
import {
  Camera, Siren, TrafficCone, Users, CloudSun, Wind, Gauge,
  Radar, BellRing, Zap, RefreshCw,
} from 'lucide-react'
import Panel from '../components/ui/Panel'
import MetricCard from '../components/ui/MetricCard'
import StatusPill from '../components/ui/StatusPill'
import PageHeader from '../components/ui/PageHeader'
import ProgressBar from '../components/ui/ProgressBar'
import PredictionTimeline from '../components/ui/PredictionTimeline'
import GISMap, { MapDetailCard } from '../components/gis/GISMap'
import CameraGrid from '../components/vision/CameraGrid'
import IncidentList from '../components/incidents/IncidentList'
import IncidentDetail from '../components/incidents/IncidentDetail'
import AICopilot from '../components/copilot/AICopilot'
import { CAMERAS, INCIDENTS, PREDICTIONS, STATUS_SUMMARY, SYSTEM, SYSTEM_HEALTH } from '../data/mock'

const METRIC_ICONS = {
  cameras: Camera,
  incidents: Siren,
  congestion: TrafficCone,
  crowd: Users,
  weather: CloudSun,
  air: Wind,
  speed: Gauge,
}

const METRIC_TONE = {
  cameras: 'slate',
  incidents: 'rose',
  congestion: 'amber',
  crowd: 'amber',
  weather: 'sky',
  air: 'amber',
  speed: 'emerald',
}

export default function CommandCenter({ onNavigate }) {
  const [layers, setLayers] = useState({ cameras: true, incidents: true, congestion: true, weather: false, iot: false })
  const [point, setPoint] = useState(null)
  const [incident, setIncident] = useState(null)
  const [selectedCam, setSelectedCam] = useState('CAM-0003')
  const [dispatched, setDispatched] = useState(null)

  const toggleLayer = (id) => setLayers((prev) => ({ ...prev, [id]: !prev[id] }))
  const dispatchUnit = () => setDispatched('Nearest unit routed to Sudirman Intersection · ETA 4 min')

  return (
    <div>
      <PageHeader
        eyebrow='Live Operations · Bandung Metro'
        title='Command Center'
        description='Observing, understanding, predicting and acting on the live city.'
        actions={
          <>
            <button type='button' className='btn' onClick={() => onNavigate && onNavigate('gis')}>
              <Radar className='h-4 w-4 text-blue-600' /> Open GIS
            </button>
<button type='button' className='btn' onClick={() => setDispatched('Telemetry resynced · grid delta 0.42 s')} aria-label='Refresh telemetry'>
              <RefreshCw className='h-3.5 w-3.5 text-slate-400' /> Resync
            </button>
            <button type='button' className='btn btn--primary' onClick={dispatchUnit}>
              <Zap className='h-4 w-4' /> Quick Dispatch
            </button>
          </>
        }
      />

      {dispatched && (
        <div className='mb-4 flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-800'>
          <BellRing className='h-4 w-4 shrink-0 text-emerald-500' aria-hidden='true' />
          {dispatched}
        </div>
      )}

      <div className='mb-4 flex flex-wrap items-center gap-2 rounded-xl border border-gray-200 bg-white px-3 py-2 shadow-sm'>
        <StatusPill label={'SYSTEM ' + SYSTEM.status} tone='green' />
        <StatusPill label={'AI ENGINE: ' + SYSTEM.aiEngine} tone='blue' pulse={false} />
        <StatusPill label={'CAMERA NETWORK ' + SYSTEM.cameraNetwork} tone='green' pulse={false} />
        <StatusPill label={'PIPELINE ' + SYSTEM.dataPipeline} tone='green' pulse={false} />
        <span className='ml-auto flex items-center gap-1.5 font-mono text-[10px] tracking-widest text-slate-400'>
          <Radar className='h-3.5 w-3.5 animate-spin text-blue-500' />
          GRID RESYNC {SYSTEM.gridSync}
        </span>
      </div>

      <div className='mb-4 grid grid-cols-2 gap-3 md:grid-cols-4 2xl:grid-cols-7'>
        {STATUS_SUMMARY.map((s) => (
          <MetricCard
            key={s.id}
            label={s.label}
            value={s.value}
            sub={s.sub}
            tone={METRIC_TONE[s.id]}
            icon={METRIC_ICONS[s.id]}
          />
        ))}
      </div>

<div className='grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-12 xl:grid-flow-dense'>
        <Panel
          title='Operational GIS Map'
          subtitle='Digital twin overlay · live telemetry'
          icon={Radar}
          badge='LIVE'
          badgeTone='sky'
          bodyClassName='p-0'
          className='md:col-span-2 xl:col-span-8'
        >
          <div className='relative h-[clamp(340px,52vh,540px)] w-full'>
            <GISMap
              layers={layers}
              onToggleLayer={toggleLayer}
              selected={point && point.id}
              onSelect={setPoint}
              showLegend
            />
            {point && <MapDetailCard point={point} onClose={() => setPoint(null)} />}
          </div>
        </Panel>

        <AICopilot className='h-full md:col-span-1 xl:col-span-4' />

        <Panel
          title='Live Vision Analysis'
          subtitle='Multi-object tracking · CCTV feeds'
          icon={Camera}
          badge='4 CAM'
          badgeTone='emerald'
          bodyClassName='p-3'
          className='md:col-span-2 xl:col-span-8'
        >
          <CameraGrid
            cameras={CAMERAS.slice(0, 4)}
            selectedId={selectedCam}
            onSelect={(cam) => setSelectedCam(cam.id)}
            cols={4}
          />
        </Panel>

        <Panel
          title='Active Incidents'
          subtitle='Closed-loop response · vision AI → action'
          icon={Siren}
          badge='3'
          badgeTone='rose'
          bodyClassName='p-3'
          className='md:col-span-1 xl:col-span-4'
          headerAction={
            <button type='button' className='btn btn--ghost !px-2 !py-1 text-xs' onClick={() => onNavigate && onNavigate('incidents')}>
              Open
            </button>
          }
        >
          <IncidentList incidents={INCIDENTS} onSelect={setIncident} selectedId={incident && incident.id} />
        </Panel>

        <Panel
          title='System Health'
          subtitle='Fleet · AI · pipeline telemetry'
          icon={Gauge}
          badgeTone='emerald'
          badge='STABLE'
          bodyClassName='p-4'
          className='md:col-span-1 xl:col-span-6'
        >
          <ul className='w-full space-y-3'>
            {SYSTEM_HEALTH.map((h) => (
              <li key={h.label}>
                <div className='mb-1 flex items-center justify-between text-xs'>
                  <span className='truncate text-slate-600'>{h.label}</span>
                  <span className='ml-3 shrink-0 font-mono tabular-nums text-slate-800'>{h.value} {h.unit}</span>
                </div>
                <ProgressBar
                  value={h.value}
                  tone={h.value >= 85 ? 'emerald' : h.value >= 60 ? 'amber' : 'rose'}
                  height={6}
                />
              </li>
            ))}
          </ul>
        </Panel>

        <Panel
          title='AI Prediction'
          subtitle='Forecast horizon · next 60 min'
          icon={Radar}
          badgeTone='amber'
          badge='2 ACTIVE'
          bodyClassName='p-3'
          className='md:col-span-1 xl:col-span-6'
        >
          <div className='max-h-[16rem] w-full overflow-y-auto pr-1'>
            <PredictionTimeline predictions={PREDICTIONS.slice(0, 2)} compact />
          </div>
        </Panel>
      </div>

      <IncidentDetail incident={incident} onClose={() => setIncident(null)} />
    </div>
  )
}
