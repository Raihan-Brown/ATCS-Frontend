import { Activity, Gauge, Route, Truck } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader'
import Panel from '../components/ui/Panel'
import MetricCard from '../components/ui/MetricCard'
import StatusPill from '../components/ui/StatusPill'
import ProgressBar from '../components/ui/ProgressBar'
import { SYSTEM_HEALTH, VEHICLE_STATS } from '../data/mock'

const ROWS = [
  { name: 'Soekarno-Hatta', ci: 2.7, los: 'E', speed: 32, density: 108, queue: 640, delay: 430, travel: 14.2, count: 4020, tone: 'bg-rose-50 text-rose-700' },
  { name: 'Sudirman', ci: 2.35, los: 'D', speed: 38, density: 92, queue: 480, delay: 340, travel: 11.4, count: 3410, tone: 'bg-amber-50 text-amber-700' },
  { name: 'Buah Batu', ci: 2.1, los: 'D', speed: 40, density: 84, queue: 360, delay: 290, travel: 9.8, count: 3120, tone: 'bg-amber-50 text-amber-700' },
  { name: 'Asia Afrika', ci: 1.8, los: 'C', speed: 44, density: 71, queue: 260, delay: 210, travel: 8.6, count: 2980, tone: 'bg-amber-50 text-amber-700' },
  { name: 'Dago (Juanda)', ci: 1.1, los: 'B', speed: 52, density: 48, queue: 120, delay: 120, travel: 7.2, count: 2310, tone: 'bg-emerald-50 text-emerald-700' },
  { name: 'Gatot Subroto', ci: 0.9, los: 'B', speed: 55, density: 42, queue: 90, delay: 95, travel: 6.4, count: 1980, tone: 'bg-emerald-50 text-emerald-700' },
  { name: 'Pasteur', ci: 0.6, los: 'A', speed: 61, density: 30, queue: 40, delay: 55, travel: 5.1, count: 1650, tone: 'bg-emerald-50 text-emerald-700' },
]

const LOS_BAND = { A: 'bg-emerald-100 text-emerald-700', B: 'bg-emerald-50 text-emerald-700', C: 'bg-sky-100 text-sky-700', D: 'bg-amber-50 text-amber-700', E: 'bg-rose-50 text-rose-700' }

export default function TrafficView() {
  const avgCI = (ROWS.reduce((a, r) => a + r.ci, 0) / ROWS.length).toFixed(2)
  return (
    <div>
      <PageHeader
        eyebrow='Traffic Intelligence'
        title='Road Network Telemetry'
        description='Macroscopic flow and microscopic metrics fused from video analytics and signal state.'
        actions={
          <>
            <StatusPill label='ADAPTIVE SYNC ACTIVE' tone='green' />
            <StatusPill label='3 CORRIDORS > THRESHOLD' tone='amber' />
          </>
        }
      />

      <div className='mb-4 grid grid-cols-2 gap-3 md:grid-cols-4 2xl:grid-cols-7'>
        <MetricCard label='City Avg CI' value={avgCI} sub='WEIGHTED' tone='amber' icon={Gauge} />
        <MetricCard label='Avg Speed' value='42 km/h' sub='NETWORK' tone='emerald' icon={Route} />
        <MetricCard label='Daily Volume' value={String(VEHICLE_STATS.volumeToday.toLocaleString())} sub='TRACKED TODAY' tone='sky' icon={Truck} />
        <MetricCard label='Peak Hour' value='17:00' sub='CI 3.1' tone='rose' icon={Activity} />
        <MetricCard label='Queue (max)' value='640 m' sub='Soekarno-Hatta' tone='rose' icon={Route} />
        <MetricCard label='Violations' value={String(VEHICLE_STATS.violationToday)} sub='TICKETED TODAY' tone='amber' icon={Gauge} />
        <MetricCard label='LOS Mode' value='D' sub='3 CORRIDORS' tone='amber' icon={Route} />
      </div>

<div className='grid grid-cols-1 gap-4'>
        <Panel title='Corridor Intelligence' subtitle='Per-corridor operational metrics' icon={Route} badge='7 ROUTES' badgeTone='sky' bodyClassName='p-0'>
          <div className='w-full overflow-x-auto'>
            <table className='table-command'>
              <thead>
                <tr>
                  <th>Corridor</th>
                  <th>CI</th>
                  <th>LOS</th>
                  <th>Speed</th>
                  <th>Density</th>
                  <th>Queue</th>
                  <th>Delay</th>
                  <th>Travel</th>
                  <th>Volume</th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map((r) => (
                  <tr key={r.name}>
                    <td className='font-medium text-slate-800'>{r.name}</td>
                    <td><span className={'rounded-full px-2 py-0.5 font-mono text-[10px] tabular-nums ' + r.tone}>{r.ci}</span></td>
                    <td><span className={'rounded px-1.5 py-0.5 font-mono text-[10px] font-bold ' + LOS_BAND[r.los]}>{r.los}</span></td>
                    <td className='font-mono tabular-nums'>{r.speed} km/h</td>
                    <td className='font-mono tabular-nums'>{r.density} veh/km</td>
                    <td className='font-mono tabular-nums'>{r.queue} m</td>
                    <td className='font-mono tabular-nums'>{r.delay} s</td>
                    <td className='font-mono tabular-nums'>{r.travel} min</td>
                    <td className='font-mono tabular-nums'>{r.count.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>

        <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
          <Panel title='System Health' subtitle='Inference · network · pipeline' icon={Activity} badgeTone='emerald' badge='STABLE' bodyClassName='p-4'>
            <ul className='w-full space-y-3'>
              {SYSTEM_HEALTH.map((h) => (
                <li key={h.label}>
                  <div className='mb-1 flex justify-between text-xs'>
                    <span className='text-slate-600'>{h.label}</span>
                    <span className='font-mono tabular-nums text-slate-800'>{h.value} {h.unit}</span>
                  </div>
                  <ProgressBar value={h.value} tone={h.value >= 85 ? 'emerald' : h.value >= 60 ? 'amber' : 'rose'} height={6} />
                </li>
              ))}
            </ul>
          </Panel>

          <Panel title='Microscopic Metrics' subtitle='Selected corridor · Sudirman' icon={Gauge} bodyClassName='p-4'>
            <dl className='grid grid-cols-2 gap-3 sm:grid-cols-3'>
              {[['Headway', '2.4 s'], ['Occupancy', '61%'], ['Stop Rate', '0.38'], ['Flow Rate', '1,820 vph'], ['Reid Match', '94%'], ['Level of Service', 'D']].map(([k, v]) => (
                <div key={k} className='rounded-lg border border-gray-100 bg-gray-50 px-3 py-2'>
                  <dt className='font-mono text-[9px] uppercase tracking-widest text-slate-400'>{k}</dt>
                  <dd className='text-sm font-semibold text-slate-800'>{v}</dd>
                </div>
              ))}
            </dl>
          </Panel>
        </div>
      </div>
    </div>
  )
}
