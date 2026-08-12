import { useMemo, useState } from 'react'
import { Camera, Eye, Filter, ScanLine, Video } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader'
import Panel from '../components/ui/Panel'
import StatusPill from '../components/ui/StatusPill'
import CameraGrid from '../components/vision/CameraGrid'
import { CAMERAS, CAMERA_TOTALS, VISION_OVERLAYS } from '../data/mock'

export default function LiveView() {
  const [filter, setFilter] = useState('ALL')
  const [selected, setSelected] = useState('CAM-0003')

  const filtered = filter === 'ALL' ? CAMERAS : CAMERAS.filter((c) => c.status === filter.toLowerCase())

  const totals = useMemo(() => {
    let boxes = 0
    CAMERAS.forEach((c) => { boxes += (VISION_OVERLAYS[c.id] || []).length })
    return boxes
  }, [])

  return (
    <div>
      <PageHeader
        eyebrow='Live View · Vision AI'
        title='Multi-Object Tracking'
        description='Every frame is analyzed in real time — vehicles, people and tracklets linked across cameras.'
        actions={
          <>
            <div className='flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white p-1 shadow-sm'>
              {['ALL', 'ONLINE', 'OFFLINE'].map((f) => (
                <button
                  key={f}
                  type='button'
                  onClick={() => setFilter(f)}
                  className={'rounded-md px-3 py-1 text-xs font-semibold transition-colors ' + (filter === f ? 'bg-blue-600 text-white' : 'text-slate-500 hover:bg-gray-100')}
                >
                  {f}
                </button>
              ))}
            </div>
            <button type='button' className='btn'>
              <Filter className='h-3.5 w-3.5 text-slate-400' /> Filter
            </button>
          </>
        }
      />

      <div className='mb-4 grid grid-cols-2 gap-3 md:grid-cols-4'>
        <div className='metric-card flex items-center gap-3'>
          <span className='flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-slate-600'><Camera className='h-4 w-4' /></span>
          <div className='min-w-0'>
            <p className='metric-label'>Cameras</p>
            <p className='mt-0.5 text-xl font-bold text-slate-900'>{CAMERA_TOTALS.online.toLocaleString()} <span className='text-xs font-medium text-slate-400'>/ {CAMERA_TOTALS.total.toLocaleString()}</span></p>
          </div>
        </div>
        <div className='metric-card flex items-center gap-3'>
          <span className='flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600'><Eye className='h-4 w-4' /></span>
          <div className='min-w-0'>
            <p className='metric-label'>Active Tracklets</p>
            <p className='mt-0.5 text-xl font-bold text-emerald-700'>48,210</p>
          </div>
        </div>
        <div className='metric-card flex items-center gap-3'>
          <span className='flex h-9 w-9 items-center justify-center rounded-lg bg-sky-50 text-sky-600'><ScanLine className='h-4 w-4' /></span>
          <div className='min-w-0'>
            <p className='metric-label'>Detections / Frame</p>
            <p className='mt-0.5 text-xl font-bold text-sky-700'>{totals}</p>
          </div>
        </div>
        <div className='metric-card flex items-center gap-3'>
          <span className='flex h-9 w-9 items-center justify-center rounded-lg bg-violet-50 text-violet-600'><Video className='h-4 w-4' /></span>
          <div className='min-w-0'>
            <p className='metric-label'>Frames Analyzed</p>
            <p className='mt-0.5 text-xl font-bold text-violet-700'>1.8M <span className='text-xs font-medium text-slate-400'>/ day</span></p>
          </div>
        </div>
      </div>

      <div className='mb-4 flex flex-wrap items-center gap-2'>
        <StatusPill label='YOLOv8 · 94.2% mAP' tone='green' pulse={false} />
        <StatusPill label='TRACKER: BYTETrack' tone='blue' pulse={false} />
        <StatusPill label='BATCH INFERENCE: 23 ms' tone='green' pulse={false} />
        <StatusPill label='GPU: 62% UTIL' tone='amber' pulse={false} />
      </div>

      <Panel
        title='Live Camera Intelligence'
        subtitle='Boundary boxes · tracking IDs · confidence'
        icon={Camera}
        badge={String(filtered.length) + ' CAM'}
        badgeTone='emerald'
        bodyClassName='p-3'
      >
        <CameraGrid cameras={filtered} selectedId={selected} onSelect={(c) => setSelected(c.id)} cols={3} />
      </Panel>
    </div>
  )
}
