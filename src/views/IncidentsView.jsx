import { useState } from 'react'
import { AlertTriangle, MapPin, Search } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader'
import Panel from '../components/ui/Panel'
import StatusPill from '../components/ui/StatusPill'
import IncidentList from '../components/incidents/IncidentList'
import IncidentDetail from '../components/incidents/IncidentDetail'
import { INCIDENTS, INCIDENT_WORKFLOW } from '../data/mock'

const STATUS_TABS = ['ALL', 'ACTIVE', 'RESOLVED']

export default function IncidentsView() {
  const [tab, setTab] = useState('ALL')
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(null)

  const list = INCIDENTS.filter((i) => {
    if (tab === 'ACTIVE' && i.status === 'RESOLVED') return false
    if (tab === 'RESOLVED' && i.status !== 'RESOLVED') return false
    if (query && !(i.id + i.type + i.location).toLowerCase().includes(query.toLowerCase())) return false
    return true
  })

  const active = INCIDENTS.filter((i) => i.status !== 'RESOLVED')
  const critical = active.filter((i) => i.severity === 'CRITICAL').length

  return (
    <div>
      <PageHeader
        eyebrow='Incident Management'
        title='Incident Command'
        description='Closed-loop intelligence: vision AI detects → GIS locates → platform analyzes → operator acts → incident resolved.'
        actions={
          <>
            <div className='relative'>
              <Search className='pointer-events-none absolute left-2.5 top-2.5 h-4 w-4 text-slate-400' aria-hidden='true' />
              <input
                type='search'
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder='Search incident, location…'
                className='input-command pl-9 sm:w-64'
                aria-label='Search incidents'
              />
            </div>
            <button type='button' className='btn btn--primary'>New Incident</button>
          </>
        }
      />

      <div className='mb-4 flex flex-wrap items-center gap-2'>
        <StatusPill label={active.length + ' ACTIVE'} tone='red' />
        <StatusPill label={critical + ' CRITICAL'} tone='red' pulse={false} />
        <StatusPill label='RESPONSE SLA 68% ON-TIME' tone='green' pulse={false} />
      </div>

<div className='grid grid-cols-1 gap-4'>
        <Panel
          title='Incident Register'
          subtitle='Prioritized by severity · live status'
          icon={AlertTriangle}
          badge={String(list.length) + ' ROWS'}
          badgeTone='rose'
          bodyClassName='p-3'
          headerAction={
            <div className='flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white p-1 shadow-sm'>
              {STATUS_TABS.map((t) => (
                <button
                  key={t}
                  type='button'
                  onClick={() => setTab(t)}
                  className={'rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors ' + (tab === t ? 'bg-blue-600 text-white' : 'text-slate-500 hover:bg-gray-100')}
                >
                  {t}
                </button>
              ))}
            </div>
          }
        >
          <IncidentList incidents={list} onSelect={setSelected} selectedId={selected && selected.id} />
        </Panel>

        <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
          <Panel title='Workflow Pipeline' subtitle='Detected → Investigating → Responding → Resolved' icon={MapPin} bodyClassName='p-4'>
            <ol className='w-full space-y-2'>
              {INCIDENT_WORKFLOW.map((step, i) => {
                const count = INCIDENTS.filter((x) => x.status === step).length
                return (
                  <li key={step} className='flex items-center gap-3'>
                    <span className='flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-100 font-mono text-[10px] font-bold text-slate-500'>{i + 1}</span>
                    <span className='flex-1 text-sm text-slate-700'>{step}</span>
                    <span className='rounded-full bg-gray-100 px-2 py-0.5 font-mono text-[10px] text-slate-600'>{count}</span>
                  </li>
                )
              })}
            </ol>
          </Panel>

          <Panel title='Incident Sources' subtitle='Where detections originate' icon={AlertTriangle} bodyClassName='p-4'>
            <ul className='w-full space-y-2'>
              <li className='flex items-center justify-between text-sm'><span className='text-slate-600'>AI Vision (CCTV)</span><span className='font-mono text-slate-800'>78%</span></li>
              <li className='flex items-center justify-between text-sm'><span className='text-slate-600'>Traffic Intelligence</span><span className='font-mono text-slate-800'>12%</span></li>
              <li className='flex items-center justify-between text-sm'><span className='text-slate-600'>Panic / Call Boxes</span><span className='font-mono text-slate-800'>7%</span></li>
              <li className='flex items-center justify-between text-sm'><span className='text-slate-600'>Operator Report</span><span className='font-mono text-slate-800'>3%</span></li>
            </ul>
          </Panel>
        </div>
      </div>

      <IncidentDetail incident={selected} onClose={() => setSelected(null)} />
    </div>
  )
}
