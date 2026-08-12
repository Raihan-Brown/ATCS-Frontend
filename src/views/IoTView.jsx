import { Battery, Cpu, Radio, Wifi } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader'
import Panel from '../components/ui/Panel'
import MetricCard from '../components/ui/MetricCard'
import StatusPill from '../components/ui/StatusPill'
import { IOT_DEVICES, SENSOR_TYPES } from '../data/mock'

export default function IoTView() {
  const totalUnits = SENSOR_TYPES.reduce((a, s) => a + s.count, 0)
  return (
    <div>
      <PageHeader
        eyebrow='Omnivorous Sensor Ecosystem'
        title='Municipal IoT & Telemetry'
        description='Every data source — CCTV, weather, flood, panic, GPS, signs and smart infrastructure — aggregated into one intelligent surface.'
        actions={
          <div className='flex items-center gap-2'>
            <StatusPill label={totalUnits.toLocaleString() + ' NODES'} tone='blue' pulse={false} />
            <StatusPill label='98.9% ONLINE' tone='green' />
          </div>
        }
      />

      <div className='mb-4 grid grid-cols-2 gap-3 md:grid-cols-4'>
        <MetricCard label='Municipal Nodes' value={totalUnits.toLocaleString()} sub='ALL CLASSES' tone='blue' icon={Cpu} />
        <MetricCard label='Data Sources' value={String(SENSOR_TYPES.length)} sub='SENSOR CLASSES' tone='sky' icon={Radio} />
        <MetricCard label='Ingest Rate' value='8.4k/s' sub='EVENTS PER SECOND' tone='emerald' icon={Wifi} />
        <MetricCard label='Battery Alerts' value='6' sub='REPLACEMENT DUE' tone='amber' icon={Battery} />
      </div>

      <div className='mb-4 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4'>
        {SENSOR_TYPES.map((s) => (
          <div key={s.name} className='metric-card flex flex-col justify-between'>
            <p className='flex items-center justify-between gap-2 text-xs font-semibold text-slate-600'>
              {s.name}
              <span className={'h-2 w-2 shrink-0 rounded-full ' + (s.status === 'green' ? 'bg-emerald-500' : 'bg-amber-500')} />
            </p>
            <p className='mt-1 text-2xl font-bold tabular-nums text-slate-900'>{s.count.toLocaleString()}</p>
            <p className='font-mono text-[10px] uppercase tracking-widest text-slate-400'>{s.unit}</p>
          </div>
        ))}
      </div>

      <Panel title='Device Registry' subtitle='Recent telemetry · attention items first' icon={Cpu} badge='100 SHOWN' badgeTone='violet' bodyClassName='p-0'>
        <div className='overflow-x-auto'>
          <table className='table-command'>
            <thead>
              <tr><th>Device</th><th>Type</th><th>Location</th><th>Battery</th><th>Status</th><th>Updated</th></tr>
            </thead>
            <tbody>
              {IOT_DEVICES.map((d) => (
                <tr key={d.id}>
                  <td className='font-mono text-slate-800'>{d.id}</td>
                  <td className='text-slate-700'>{d.type}</td>
                  <td className='text-slate-700'>{d.location}</td>
                  <td className='font-mono tabular-nums text-slate-700'>{d.battery}</td>
                  <td>
                    <span className={'rounded-full border px-2 py-0.5 font-mono text-[9px] tracking-widest ' +
                      (d.status === 'watch' ? 'border-amber-200 bg-amber-50 text-amber-700' : 'border-emerald-200 bg-emerald-50 text-emerald-700')}>
                      {d.status === 'watch' ? 'WATCH' : 'ONLINE'}
                    </span>
                  </td>
                  <td className='font-mono text-slate-500'>{d.updated}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </div>
  )
}
