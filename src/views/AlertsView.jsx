import { useState } from 'react'
import { Bell, BellRing, CheckCheck, Siren } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader'
import Panel from '../components/ui/Panel'
import StatusPill from '../components/ui/StatusPill'
import { ALERTS } from '../data/mock'

const TYPE_TONE = {
  CRITICAL: 'border-rose-200 bg-rose-50 text-rose-700',
  HIGH: 'border-amber-200 bg-amber-50 text-amber-700',
  MEDIUM: 'border-sky-200 bg-sky-50 text-sky-700',
  LOW: 'border-slate-200 bg-slate-50 text-slate-600',
  SYSTEM: 'border-violet-200 bg-violet-50 text-violet-700',
}

export default function AlertsView() {
  const [items, setItems] = useState(ALERTS)
  const [filter, setFilter] = useState('ALL')

  const unread = items.filter((a) => !a.read).length
  const list = filter === 'ALL'
    ? items
    : filter === 'UNREAD'
      ? items.filter((a) => !a.read)
      : items.filter((a) => a.type === filter)

  const markAll = () => setItems((prev) => prev.map((a) => ({ ...a, read: true })))

  return (
    <div>
      <PageHeader
        eyebrow='Notifications & Alerts'
        title='Alert Center'
        description='System-wide events prioritized for operator attention.'
        actions={
          <>
            <div className='flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white p-1 shadow-sm'>
              {['ALL', 'UNREAD', 'CRITICAL', 'SYSTEM'].map((f) => (
                <button key={f} type='button' onClick={() => setFilter(f)}
                  className={'rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors ' + (filter === f ? 'bg-blue-600 text-white' : 'text-slate-500 hover:bg-gray-100')}>
                  {f}
                </button>
              ))}
            </div>
            <button type='button' className='btn' onClick={markAll}><CheckCheck className='h-3.5 w-3.5 text-slate-400' /> Mark all read</button>
          </>
        }
      />

      <div className='mb-4 flex flex-wrap items-center gap-2'>
        <StatusPill label={unread + ' UNREAD'} tone='red' />
        <StatusPill label={String(ALERTS.filter((a) => a.type === 'CRITICAL').length) + ' CRITICAL'} tone='red' pulse={false} />
        <StatusPill label='DELIVERY: PUSH + WEBSOCKET' tone='green' pulse={false} />
      </div>

      <Panel title='Event Stream' subtitle='Real-time platform notifications' icon={Bell} badge={String(list.length) + ' EVENTS'} badgeTone='sky' bodyClassName='p-3'>
        <ul className='w-full space-y-2'>
          {list.map((a) => (
            <li key={a.id} className={'rounded-lg border px-3 py-2.5 ' + TYPE_TONE[a.type]}>
              <div className='flex items-center gap-2'>
                {a.type === 'CRITICAL' || a.type === 'HIGH' ? <Siren className='h-3.5 w-3.5' /> : <BellRing className='h-3.5 w-3.5' />}
                <span className='font-mono text-[10px] font-bold tracking-widest'>{a.type}</span>
                {!a.read && <span className='ml-auto rounded-full bg-rose-500 px-1.5 py-0.5 font-mono text-[8px] font-bold text-white'>NEW</span>}
              </div>
              <p className={'mt-1 text-sm ' + (a.read ? 'text-slate-700' : 'font-semibold text-slate-900')}>{a.message}</p>
              <p className='mt-0.5 font-mono text-[10px] tracking-wider opacity-60'>{a.id} · {a.time}</p>
            </li>
          ))}
        </ul>
      </Panel>
    </div>
  )
}
