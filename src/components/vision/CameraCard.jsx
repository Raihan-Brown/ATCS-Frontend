import { Camera } from 'lucide-react'
import { VISION_OVERLAYS } from '../../data/mock'

const TONE_BOX = {
  sky: 'border-sky-400/70 bg-sky-400/10 text-sky-600',
  emerald: 'border-emerald-400/70 bg-emerald-400/10 text-emerald-700',
  rose: 'border-rose-400/80 bg-rose-400/10 text-rose-600',
  violet: 'border-violet-400/70 bg-violet-400/10 text-violet-600',
  amber: 'border-amber-400/80 bg-amber-400/10 text-amber-600',
}

export default function CameraCard({ camera, selected, onSelect, compact = false }) {
  const overlays = VISION_OVERLAYS[camera.id] || []
  const offline = camera.status === 'offline'

  return (
    <button
      type='button'
      onClick={() => onSelect && onSelect(camera)}
      aria-pressed={selected}
      aria-label={camera.id + ' ' + camera.name + ' ' + camera.status}
      className={[
        'group relative flex h-full w-full flex-col overflow-hidden rounded-xl border text-left transition-all',
        offline ? 'bg-slate-100' : 'bg-slate-900',
        selected ? 'border-blue-500 ring-2 ring-blue-500/40' : 'border-gray-200 hover:border-blue-300',
      ].join(' ')}
    >
      <div className='relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden'>
        {offline ? (
          <div className='flex flex-col items-center gap-2 opacity-70'>
            <Camera className='h-8 w-8 text-slate-400' />
            <span className='font-mono text-[10px] tracking-widest text-slate-500'>NO SIGNAL</span>
          </div>
        ) : (
          <div className='vision-frame absolute inset-0'>
            {overlays.map((o, i) => (
              <div key={i}>
                <div
                  className={'absolute rounded-sm border ' + (TONE_BOX[o.tone] || TONE_BOX.sky)}
                  style={{ left: o.x + '%', top: o.y + '%', width: o.w + '%', height: o.h + '%' }}
                />
                <span
                  className={'absolute rounded px-1 font-mono text-[8px] tracking-tight ' + (TONE_BOX[o.tone] || TONE_BOX.sky)}
                  style={{ left: o.x + '%', top: 'calc(' + o.y + '% - 14px)' }}
                >
                  {o.label} · {Math.round(o.conf * 100)}%
                </span>
              </div>
            ))}
          </div>
        )}

        <span className='absolute left-2 top-2 z-10 rounded bg-black/50 px-1.5 py-0.5 font-mono text-[9px] tracking-wider text-slate-100'>
          {camera.id}
        </span>
        <span
          className={
            'absolute right-2 top-2 z-10 flex items-center gap-1 px-1.5 py-0.5 font-mono text-[9px] tracking-widest ' +
            (offline ? 'bg-slate-300 text-slate-600' : 'bg-emerald-500/90 text-white')
          }
        >
          <span className={'h-1 w-1 rounded-full ' + (offline ? 'bg-slate-500' : 'bg-white')} />
          {offline ? 'OFFLINE' : 'LIVE'}
        </span>
      </div>

      {!compact && (
        <div className='flex items-center gap-2 border-t border-gray-100 bg-white px-3 py-2'>
          <span className='min-w-0 flex-1'>
            <span className='block truncate text-xs font-semibold text-slate-800'>{camera.name}</span>
            <span className='block truncate font-mono text-[9px] tracking-wider text-slate-400'>{camera.location}</span>
          </span>
          <span className='font-mono text-[9px] tabular-nums text-slate-400'>{camera.fps} FPS</span>
        </div>
      )}
    </button>
  )
}
