import { useState } from 'react'
import { Key, Lock, ShieldCheck, SlidersHorizontal, UserRound } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader'
import Panel from '../components/ui/Panel'
import StatusPill from '../components/ui/StatusPill'

const MODULES = [
  { name: 'Vision AI (YOLOv8)', desc: 'Real-time detection & tracking', on: true },
  { name: 'Traffic Intelligence', desc: 'CI, LOS and signal recommendations', on: true },
  { name: 'Crowd Behavior', desc: 'Density, loitering, re-identification', on: true },
  { name: 'Predictive Forecaster', desc: '60-min corridor forecasting', on: true },
  { name: 'Drone Fleet', desc: 'Airborne situational coverage', on: false },
  { name: 'Public Alerting (VMS)', desc: 'Variable message sign control', on: true },
]

const USERS = [
  { name: 'Cmdr. Ryuzaki', role: 'Intelligence Director', access: 'Level 5', status: 'ACTIVE' },
  { name: 'A. Setiawan', role: 'Traffic Operations', access: 'Level 4', status: 'ACTIVE' },
  { name: 'R. Wijaya', role: 'Incident Commander', access: 'Level 4', status: 'ACTIVE' },
  { name: 'M. Lestari', role: 'Analyst Read-Only', access: 'Level 2', status: 'ACTIVE' },
  { name: 'T. Nugroho', role: 'Maintenance', access: 'Level 3', status: 'SUSPENDED' },
]

export default function SettingsView() {
  const [modules, setModules] = useState(MODULES)
  const toggle = (i) => setModules((prev) => prev.map((m, idx) => (idx === i ? { ...m, on: !m.on } : m)))

  return (
    <div>
      <PageHeader
        eyebrow='Platform Administration'
        title='Settings & Access Control'
        description='Module governance, intelligence source configuration and operator access.'
        actions={<StatusPill label='CONFIG LOCKED BY OS' tone='green' pulse={false} />}
      />

      <div className='grid grid-cols-1 gap-4 xl:grid-cols-12'>
        <Panel title='Intelligence Modules' subtitle='Toggle platform capabilities' icon={SlidersHorizontal} badge='6 MODULES' badgeTone='sky' className='xl:col-span-5' bodyClassName='p-3'>
          <ul className='space-y-2'>
            {modules.map((m, i) => (
              <li key={m.name} className='flex items-center gap-3 rounded-lg border border-gray-100 bg-gray-50/70 px-3 py-2.5'>
                <div className='min-w-0 flex-1'>
                  <p className='text-sm font-semibold text-slate-800'>{m.name}</p>
                  <p className='text-[11px] text-slate-500'>{m.desc}</p>
                </div>
                <button
                  type='button'
                  role='switch'
                  aria-checked={m.on}
                  aria-label={'Toggle ' + m.name}
                  onClick={() => toggle(i)}
                  className={'relative h-5 w-9 rounded-full transition-colors ' + (m.on ? 'bg-blue-600' : 'bg-slate-200')}
                >
                  <span className={'absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-all ' + (m.on ? 'left-[18px]' : 'left-0.5')} />
                </button>
              </li>
            ))}
          </ul>
        </Panel>

        <div className='flex flex-col gap-4 xl:col-span-7'>
          <Panel title='Data Sources' subtitle='Continuous data intake' icon={ShieldCheck} bodyClassName='p-4'>
            <div className='grid grid-cols-2 gap-3 text-sm'>
              <div className='rounded-lg border border-gray-100 bg-gray-50 px-3 py-2'><p className='metric-label'>RTSP Streams</p><p className='mt-0.5 font-mono text-slate-800'>1,322 channels</p></div>
              <div className='rounded-lg border border-gray-100 bg-gray-50 px-3 py-2'><p className='metric-label'>Signal State Feed</p><p className='mt-0.5 font-mono text-slate-800'>210 corners</p></div>
              <div className='rounded-lg border border-gray-100 bg-gray-50 px-3 py-2'><p className='metric-label'>Weather API</p><p className='mt-0.5 font-mono text-slate-800'>24 stations</p></div>
              <div className='rounded-lg border border-gray-100 bg-gray-50 px-3 py-2'><p className='metric-label'>GPS Telemetry</p><p className='mt-0.5 font-mono text-slate-800'>640 fleet nodes</p></div>
            </div>
          </Panel>

          <Panel title='Access & User Management' subtitle='Operator roles and clearance' icon={Key} badge='5 USERS' badgeTone='violet' bodyClassName='p-0'>
            <div className='overflow-x-auto'>
              <table className='table-command'>
                <thead><tr><th>Operator</th><th>Role</th><th>Access</th><th>Status</th></tr></thead>
                <tbody>
                  {USERS.map((u) => (
                    <tr key={u.name}>
                      <td className='flex items-center gap-2 font-medium text-slate-800'><UserRound className='h-3.5 w-3.5 text-slate-400' /> {u.name}</td>
                      <td className='text-slate-600'>{u.role}</td>
                      <td><span className='rounded-full bg-slate-100 px-2 py-0.5 font-mono text-[10px] text-slate-600'>{u.access}</span></td>
                      <td>
                        <span className={'rounded-full border px-2 py-0.5 font-mono text-[9px] tracking-widest ' + (u.status === 'ACTIVE' ? 'border-emerald-200 bg-emerald-50 text-emerald-700' : 'border-rose-200 bg-rose-50 text-rose-600')}>
                          {u.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className='flex gap-2 border-t border-gray-100 p-3'>
              <button type='button' className='btn'><Lock className='h-3.5 w-3.5 text-slate-400' /> Change clearance</button>
              <button type='button' className='btn btn--primary'>Invite operator</button>
            </div>
          </Panel>
        </div>
      </div>
    </div>
  )
}
