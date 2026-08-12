import { CloudSun, Droplets, Thermometer, Waves, Wind } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader'
import Panel from '../components/ui/Panel'
import MetricCard from '../components/ui/MetricCard'
import StatusPill from '../components/ui/StatusPill'
import { FLOOD_SENSORS, WEATHER } from '../data/mock'

export default function WeatherView() {
  return (
    <div>
      <PageHeader
        eyebrow='Weather & Environment'
        title='City Climate Telemetry'
        description='Weather stations, air quality and flood sensors fused into the operational picture.'
        actions={
          <div className='flex items-center gap-2'>
            <StatusPill label='RAINFALL 0.2 mm/h' tone='green' pulse={false} />
            <StatusPill label='WATCH: Cidurian Culvert' tone='amber' />
          </div>
        }
      />

      <div className='mb-4 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4'>
        {[
          { icon: CloudSun, label: 'Condition', value: WEATHER.condition, sub: 'Feels like 31°', tone: 'sky' },
          { icon: Thermometer, label: 'Temperature', value: WEATHER.temperature + '°C', sub: 'Wind 6 m/s NW', tone: 'amber' },
          { icon: Droplets, label: 'Humidity', value: WEATHER.humidity + '%', sub: 'Dew point 22°', tone: 'blue' },
          { icon: Wind, label: 'Air Quality', value: 'PM2.5 38', sub: 'MODERATE U.S. AQI 84', tone: 'amber' },
        ].map((m) => (
          <MetricCard key={m.label} label={m.label} value={m.value} sub={m.sub} tone={m.tone} icon={m.icon} />
        ))}
      </div>

<div className='grid grid-cols-1 gap-4'>
        <Panel title='Weather Stations' subtitle='Live telemetry · Bandung Metro' icon={CloudSun} badge='5 NODES' badgeTone='sky' bodyClassName='p-0'>
          <div className='w-full overflow-x-auto'>
            <table className='table-command'>
              <thead>
                <tr><th>Station</th><th>Temp</th><th>Humidity</th><th>Rain</th><th>Wind</th><th>PM2.5</th><th>Status</th></tr>
              </thead>
              <tbody>
                {WEATHER.stations.map((s) => (
                  <tr key={s.id}>
                    <td className='font-medium text-slate-800'>{s.name}</td>
                    <td className='font-mono tabular-nums'>{s.temp}°</td>
                    <td className='font-mono tabular-nums'>{s.humidity}%</td>
                    <td className='font-mono tabular-nums'>{s.rain} mm/h</td>
                    <td className='font-mono tabular-nums'>{s.wind} m/s</td>
                    <td className='font-mono tabular-nums'>{s.pm25}</td>
                    <td><span className='rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-mono text-[9px] tracking-widest text-emerald-700'>NOMINAL</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>

<div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
          <Panel title='Flood Sensors' subtitle='River & culvert water level' icon={Waves} badgeTone='amber' badge='1 WATCH' bodyClassName='p-3'>
            <ul className='w-full space-y-2'>
              {FLOOD_SENSORS.map((f) => {
                const pct = Math.min(100, Math.round((f.level / f.threshold) * 100))
                return (
                  <li key={f.id} className='rounded-lg border border-gray-100 bg-gray-50 px-3 py-2.5'>
                    <div className='flex items-center justify-between text-sm'>
                      <span className='font-semibold text-slate-800'>{f.name}</span>
                      <span className={'font-mono text-[10px] font-bold tracking-widest ' + (f.status === 'WATCH' ? 'text-amber-600' : 'text-emerald-600')}>{f.status}</span>
                    </div>
                    <p className='mt-1 font-mono text-[11px] text-slate-500'>{f.level.toFixed(1)}m / {f.threshold.toFixed(1)}m threshold · {pct}%</p>
                    <div className='mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200'>
                      <div className={'h-full rounded-full ' + (f.status === 'WATCH' ? 'bg-amber-500' : 'bg-emerald-500')} style={{ width: pct + '%' }} />
                    </div>
                  </li>
                )
              })}
            </ul>
          </Panel>

          <Panel title='Flood Forecast' subtitle='Cikapundung catchment' icon={Waves} bodyClassName='p-4'>
            <p className='text-[13px] leading-relaxed text-slate-600'>
              With <span className='font-semibold text-slate-800'>0.2 mm/h</span> current rainfall and 0% probability of{'>'}5 mm/h in the next 2 hours, flood risk remains <span className='font-semibold text-emerald-600'>LOW</span>. FL-02 stays under watch pending culvert cleanup.
            </p>
          </Panel>
        </div>
      </div>
    </div>
  )
}

