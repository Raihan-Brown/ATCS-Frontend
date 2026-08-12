import { AlertTriangle, ArrowRight, Crosshair, Lightbulb, Radar } from 'lucide-react'

const STATE_TONE = {
  PROJECTED: 'border-amber-200 bg-amber-50 text-amber-700',
  ACTIVE: 'border-rose-200 bg-rose-50 text-rose-700',
  NOMINAL: 'border-emerald-200 bg-emerald-50 text-emerald-700',
}

const ICON_TONE = { sky: 'text-sky-500', amber: 'text-amber-500', rose: 'text-rose-500', emerald: 'text-emerald-500', violet: 'text-violet-500' }

function Row({ icon: Icon, tone, label, children }) {
  return (
    <li className='flex items-start gap-2'>
      <Icon className={'mt-0.5 h-3.5 w-3.5 shrink-0 ' + ICON_TONE[tone]} aria-hidden='true' />
      <div className='min-w-0'>
        <p className='font-mono text-[9px] uppercase tracking-widest text-slate-400'>{label}</p>
        <p className='text-[13px] leading-snug text-slate-700'>{children}</p>
      </div>
    </li>
  )
}

export default function PredictionTimeline({ predictions, compact = false }) {
  return (
    <div className={compact ? 'flex w-full flex-col gap-3' : 'grid w-full grid-cols-1 gap-3 md:grid-cols-2'}>
      {predictions.map((p) => (
        <article key={p.id} className={'rounded-xl border border-gray-100 bg-gray-50/60 ' + (compact ? 'p-3' : 'p-4')}>
          <div className='flex items-center gap-2'>
            <span className='min-w-0 flex-1'>
              <span className='block truncate text-sm font-semibold text-slate-800'>{p.corridor}</span>
            </span>
            <span className={'shrink-0 rounded-full border px-2 py-0.5 font-mono text-[9px] font-bold tracking-widest ' + STATE_TONE[p.state]}>
              {p.state}
            </span>
          </div>

          <div className='mt-3 flex items-center gap-1 font-mono text-[9px] tracking-wider text-slate-400'>
            <span>NOW</span>
            <span className='relative mx-1 h-1.5 flex-1 rounded-full bg-gradient-to-r from-slate-200 via-amber-200 to-rose-200'>
              <span className='absolute left-0 top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-blue-600 ring-4 ring-blue-100' />
              <span className='absolute right-0 top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full border-2 border-rose-300 bg-white' />
            </span>
            <span>T+{p.eta}m</span>
          </div>
          <div className='mt-1 flex items-center justify-between font-mono text-[9px] tracking-wider text-slate-400'>
            <span>OBSERVED</span>
            <ArrowRight className='h-3 w-3 text-slate-300' />
            <span className='text-amber-600'>EARLY WARNING</span>
            <ArrowRight className='h-3 w-3 text-slate-300' />
            <span>EXPECTED EVENT</span>
          </div>

          <ul className={'mt-3 space-y-2 ' + (compact ? 'text-xs' : '')}>
            <Row icon={Radar} tone='sky' label='Current State'>{p.current}</Row>
            <Row icon={Crosshair} tone='rose' label='Predicted Event'>{p.predicted}</Row>
            <Row icon={AlertTriangle} tone='amber' label='Early Warning'>{p.warning}</Row>
            <Row icon={ArrowRight} tone='violet' label='Expected Impact'>{p.impact}</Row>
            <Row icon={Lightbulb} tone='emerald' label='Recommended Action'>{p.action}</Row>
          </ul>
        </article>
      ))}
    </div>
  )
}
