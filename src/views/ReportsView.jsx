import { CalendarDays, Download, FileText, RefreshCw } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader'
import StatusPill from '../components/ui/StatusPill'
import { REPORTS } from '../data/mock'

const TYPE_TONE = {
  DAILY: 'border-sky-200 bg-sky-50 text-sky-600',
  WEEKLY: 'border-emerald-200 bg-emerald-50 text-emerald-600',
  MONTHLY: 'border-violet-200 bg-violet-50 text-violet-600',
  SYSTEM: 'border-amber-200 bg-amber-50 text-amber-600',
  MODEL: 'border-rose-200 bg-rose-50 text-rose-600',
}

export default function ReportsView() {
  return (
    <div>
      <PageHeader
        eyebrow='Automated Reporting'
        title='Report Vault'
        description='Daily, weekly, monthly and model reports generated automatically from live telemetry.'
        actions={
          <>
            <StatusPill label='AUTOMATION ON' tone='green' pulse={false} />
            <button type='button' className='btn'><RefreshCw className='h-3.5 w-3.5 text-slate-400' /> Refresh vault</button>
            <button type='button' className='btn btn--primary'><FileText className='h-4 w-4' /> Generate</button>
          </>
        }
      />

      <div className='grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3'>
        {REPORTS.map((r) => (
          <article key={r.id} className={'panel p-4 transition-shadow hover:shadow-lg ' + (r.status === 'PENDING' ? 'opacity-80' : '')}>
            <div className='flex items-start justify-between gap-2'>
              <span className={'rounded-full border px-2 py-0.5 font-mono text-[9px] font-bold tracking-widest ' + TYPE_TONE[r.type]}>
                {r.type}
              </span>
              <span className={'flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[9px] tracking-widest ' + (r.status === 'READY' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600')}>
                <span className={'h-1.5 w-1.5 rounded-full ' + (r.status === 'READY' ? 'bg-emerald-500' : 'bg-amber-500 animate-pulse')} />
                {r.status}
              </span>
            </div>
            <h2 className='mt-3 text-base font-bold text-slate-900'>{r.title}</h2>
            <p className='mt-0.5 flex items-center gap-1.5 font-mono text-[11px] text-slate-400'>
              <CalendarDays className='h-3.5 w-3.5' /> {r.period} · generated {r.generated}
            </p>
            <p className='mt-3 rounded-lg bg-gray-50 p-2 text-[13px] leading-snug text-slate-600'>{r.findings}</p>
            <div className='mt-4 flex gap-2'>
              <button type='button' className='btn btn--primary flex-1' disabled={r.status !== 'READY'}>
                <Download className='h-3.5 w-3.5' /> {r.status === 'READY' ? 'Download PDF' : 'Scheduled'}
              </button>
              <button type='button' className='btn' disabled={r.status !== 'READY'}>Open</button>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
