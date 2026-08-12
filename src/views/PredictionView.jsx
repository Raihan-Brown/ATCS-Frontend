import { Activity, Radar, Sparkles } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader'
import Panel from '../components/ui/Panel'
import StatusPill from '../components/ui/StatusPill'
import PredictionTimeline from '../components/ui/PredictionTimeline'
import ProgressBar from '../components/ui/ProgressBar'
import { PREDICTIONS } from '../data/mock'

const STAGES = [
  { label: 'Observe', desc: 'Live sensors & vision ingest' },
  { label: 'Understand', desc: 'Pattern inference over telemetry' },
  { label: 'Predict', desc: 'Forecast horizon 60 min' },
  { label: 'Recommend', desc: 'Actionable interventions' },
  { label: 'Act', desc: 'Operator / autonomous response' },
]

export default function PredictionView() {
  return (
    <div>
      <PageHeader
        eyebrow='AI Prediction'
        title='Predictive Operations'
        description='From passive observation to early warning — the platform anticipates events before they escalate.'
        actions={
          <div className='flex items-center gap-2'>
            <StatusPill label='MODEL v8.4' tone='blue' pulse={false} />
            <StatusPill label='4 CORRIDORS ACTIVE' tone='amber' />
          </div>
        }
      />

      <div className='mb-4 grid grid-cols-1 sm:grid-cols-5 gap-3'>
        {STAGES.map((s, i) => (
          <div key={s.label} className='metric-card'>
            <div className='flex items-center gap-2'>
              <span className='flex h-6 w-6 items-center justify-center rounded-full bg-blue-50 font-mono text-[10px] font-bold text-blue-600'>{i + 1}</span>
              <p className='text-xs font-semibold uppercase tracking-wide text-slate-700'>{s.label}</p>
            </div>
            <p className='mt-1 text-[11px] text-slate-500'>{s.desc}</p>
          </div>
        ))}
      </div>

<div className='grid grid-cols-1 gap-4'>
        <Panel
          title='Forecast Timeline'
          subtitle='Current state → predicted event → early warning → impact → action'
          icon={Radar}
          badge='60 MIN'
          badgeTone='amber'
          bodyClassName='p-3'
        >
          <PredictionTimeline predictions={PREDICTIONS} />
        </Panel>

        <div className='grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3'>
          <Panel title='Model Confidence' subtitle='Calibration over last 24 h' icon={Activity} badgeTone='emerald' badge='0.87' bodyClassName='p-4'>
            <ul className='w-full space-y-3'>
              <li><div className='mb-1 flex justify-between text-xs'><span className='text-slate-600'>Congestion</span><span className='font-mono text-slate-800'>0.91</span></div><ProgressBar value={91} tone='amber' height={6} /></li>
              <li><div className='mb-1 flex justify-between text-xs'><span className='text-slate-600'>Crowd surge</span><span className='font-mono text-slate-800'>0.79</span></div><ProgressBar value={79} tone='amber' height={6} /></li>
              <li><div className='mb-1 flex justify-between text-xs'><span className='text-slate-600'>Incident detection</span><span className='font-mono text-slate-800'>0.94</span></div><ProgressBar value={94} tone='emerald' height={6} /></li>
              <li><div className='mb-1 flex justify-between text-xs'><span className='text-slate-600'>Queue spillback</span><span className='font-mono text-slate-800'>0.82</span></div><ProgressBar value={82} tone='amber' height={6} /></li>
            </ul>
          </Panel>

          <Panel title='Prevention Win-rate' subtitle='Averted escalations · last 7 days' icon={Sparkles} badgeTone='emerald' bodyClassName='p-4'>
            <p className='metric-label'>Prevention Win-rate</p>
            <div className='mt-1 flex items-baseline gap-2'>
              <span className='text-3xl font-bold text-slate-900'>68%</span>
              <span className='flex items-center gap-1 font-mono text-[11px] text-emerald-600'><Sparkles className='h-3 w-3' /> +4% vs last week</span>
            </div>
            <p className='mt-1 text-[11px] text-slate-500'>Interventions that averted a predicted escalation in the last 7 days.</p>
          </Panel>

          <Panel title='Forecast Horizon' subtitle='Look-ahead coverage by corridor' icon={Radar} bodyClassName='p-4'>
            <ul className='w-full space-y-2 text-sm'>
              <li className='flex justify-between'><span className='text-slate-600'>Sudirman</span><span className='font-mono text-slate-800'>60 min</span></li>
              <li className='flex justify-between'><span className='text-slate-600'>Soekarno-Hatta</span><span className='font-mono text-slate-800'>60 min</span></li>
              <li className='flex justify-between'><span className='text-slate-600'>Alun-Alun</span><span className='font-mono text-slate-800'>45 min</span></li>
              <li className='flex justify-between'><span className='text-slate-600'>Pasteur</span><span className='font-mono text-slate-800'>90 min</span></li>
            </ul>
          </Panel>
        </div>
      </div>
    </div>
  )
}
