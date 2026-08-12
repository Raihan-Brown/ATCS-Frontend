import { Users, Fingerprint, ScanLine, Siren } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader'
import Panel from '../components/ui/Panel'
import MetricCard from '../components/ui/MetricCard'
import StatusPill from '../components/ui/StatusPill'
import ProgressBar from '../components/ui/ProgressBar'
import { CROWD_ZONES } from '../data/mock'

export default function CrowdView() {
  return (
    <div>
      <PageHeader
        eyebrow='Crowd Intelligence'
        title='People Flow & Density'
        description='Crowd density, loitering behavior and person re-identification across public zones.'
        actions={
          <div className='flex items-center gap-2'>
            <StatusPill label='6,288 PEOPLE TRACKED' tone='blue' pulse={false} />
            <StatusPill label='1 RISING ZONE' tone='amber' />
          </div>
        }
      />

      <div className='mb-4 grid grid-cols-2 gap-3 md:grid-cols-4'>
        <MetricCard label='People Tracked' value='6,288' sub='LIVE TOTAL' tone='blue' icon={Users} />
        <MetricCard label='Re-identifications' value='242' sub='PAST 60 MIN' tone='violet' icon={Fingerprint} />
        <MetricCard label='Loitering Events' value='7' sub='NEEDS REVIEW' tone='amber' icon={ScanLine} />
        <MetricCard label='Zone Alerts' value='1' sub='ACTIVE' tone='rose' icon={Siren} />
      </div>

<div className='grid grid-cols-1 gap-4'>
        <Panel title='Zone Density' subtitle='Population & behavior per monitored zone' icon={Users} badge='5 ZONES' badgeTone='sky' bodyClassName='p-3'>
          <ul className='w-full space-y-3'>
            {CROWD_ZONES.map((z) => (
              <li key={z.name} className='rounded-lg border border-gray-100 bg-gray-50/70 px-3 py-2.5'>
                <div className='flex items-center justify-between'>
                  <span className='text-sm font-semibold text-slate-800'>{z.name}</span>
                  <span className='flex items-center gap-2'>
                    <span className='font-mono text-xs tabular-nums text-slate-700'>{z.people.toLocaleString()} p</span>
                    <span className={'rounded-full px-2 py-0.5 font-mono text-[9px] font-bold tracking-widest ' +
                      (z.level === 'HIGH' ? 'bg-rose-50 text-rose-600' : z.level === 'MODERATE' ? 'bg-amber-50 text-amber-600' : 'bg-emerald-50 text-emerald-600')}>
                      {z.level}
                    </span>
                  </span>
                </div>
                <div className='mt-2 flex items-center gap-2'>
                  <div className='flex-1'>
                    <ProgressBar value={z.density} tone={z.density >= 70 ? 'rose' : z.density >= 45 ? 'amber' : 'emerald'} height={6} />
                  </div>
                  <span className='w-10 text-right font-mono text-[10px] tabular-nums text-slate-500'>{z.density}%</span>
                </div>
                <div className='mt-1.5 flex gap-4 text-[11px] text-slate-500'>
                  <span>Loitering: <span className='font-mono text-slate-700'>{z.loitering}</span></span>
                  <span>Re-ID: <span className='font-mono text-slate-700'>{z.reid}</span></span>
                </div>
              </li>
            ))}
          </ul>
        </Panel>

        <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
          <Panel title='Behavior Analytics' subtitle='Human-behavior vision classes' icon={ScanLine} bodyClassName='p-4'>
            <ul className='w-full space-y-2'>
              {[
                ['Crowd counting', '96%'],
                ['Loitering detection', '89%'],
                ['Person re-ID', '94%'],
                ['Fight / aggression', '82%'],
                ['Unauthorized area', '91%'],
                ['Flow estimation', '93%'],
              ].map(([k, v]) => (
                <li key={k} className='flex items-center justify-between py-1 text-sm'>
                  <span className='text-slate-600'>{k}</span>
                  <span className='font-mono text-emerald-600'>{v} ACC</span>
                </li>
              ))}
            </ul>
          </Panel>

          <Panel title='Density Forecast' subtitle='Alun-Alun · next 30 min' icon={Users} badgeTone='amber' bodyClassName='p-4'>
            <p className='text-[13px] leading-relaxed text-slate-600'>
              Flow into the square is trending <span className='font-semibold text-slate-800'>+14%/15min</span>. Density projected to cross the
              <span className='font-semibold text-rose-600'> safe threshold (75%)</span> in ~18 minutes during the stage event.
            </p>
            <div className='mt-3 flex items-center gap-2'>
              <ProgressBar value={72} tone='amber' height={8} />
              <span className='font-mono text-[10px] text-slate-500'>72%</span>
            </div>
            <p className='mt-2 rounded-lg border border-blue-100 bg-blue-50 p-2 text-[12px] text-slate-700'>
              <span className='font-mono text-[10px] uppercase tracking-widest text-blue-500'>Recommendation · </span>
              Open secondary exit and pre-position Public Safety at stage north.
            </p>
          </Panel>
        </div>
      </div>
    </div>
  )
}
