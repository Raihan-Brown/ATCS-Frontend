import { useEffect, useRef, useState } from 'react'
import { Camera, Download, Maximize2, Pause, Play, ScanLine, Signal } from 'lucide-react'
import { VISION_OVERLAYS } from '../../data/mock'
import { boxTone } from './visionTones'

const CONGESTION_META = {
  heavy: { label: 'MACET', cls: 'bg-rose-500/90 text-white', index: 3.2, speed: 22 },
  moderate: { label: 'PADAT', cls: 'bg-amber-500/90 text-white', index: 2.3, speed: 34 },
  smooth: { label: 'LANCAR', cls: 'bg-emerald-500/90 text-white', index: 1.1, speed: 46 },
}

export default function CameraDetail({ camera, onClose }) {
  const overlays = VISION_OVERLAYS[camera.id] || []
  const offline = camera.status === 'offline'
  const meta = CONGESTION_META[camera.congestion] || CONGESTION_META.smooth
  const [inCount, setInCount] = useState(1280 + ((camera.id.charCodeAt(4) % 5) + 1) * 90)
  const [outCount, setOutCount] = useState(1140 + ((camera.id.charCodeAt(5) % 4) + 1) * 80)
  const [paused, setPaused] = useState(false)
  const frameRef = useRef(null)

  useEffect(() => {
    if (offline || paused) return
    const t = setInterval(() => {
      setInCount((v) => v + (Math.random() < 0.55 ? 1 : 0))
      setOutCount((v) => v + (Math.random() < 0.5 ? 1 : 0))
    }, 1800)
    return () => clearInterval(t)
  }, [offline, paused])

  const fullscreen = () => {
    const el = frameRef.current
    if (!el) return
    if (document.fullscreenElement) document.exitFullscreen()
    else el.requestFullscreen()
  }

  const position = camera.countingLine?.position ?? 58

  return (
    <section className="flex h-full min-h-0 flex-col" aria-label={'Live camera ' + camera.id}>
      <header className="flex shrink-0 flex-wrap items-center gap-2 rounded-t-xl border-b border-gray-700 bg-slate-900 px-3 py-2.5">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-800 text-slate-300">
          <Camera className="h-4 w-4" />
        </span>
        <span className="min-w-0">
          <span className="block truncate text-sm font-bold text-white">{camera.id} · {camera.name}</span>
          <span className="block truncate font-mono text-[9px] tracking-widest text-slate-400">
            {camera.road} · {camera.district}
          </span>
        </span>
        <span className="ml-auto flex items-center gap-2">
          <span className={'flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[9px] tracking-widest ' + (offline ? 'bg-slate-700 text-slate-300' : 'bg-emerald-500/20 text-emerald-300')}>
            <Signal className="h-3 w-3" />
            {offline ? 'OFFLINE' : 'LIVE'}
          </span>
          <span className={'rounded-full px-2 py-0.5 font-mono text-[9px] tracking-widest ' + meta.cls}>
            {meta.label}
          </span>
          <span className="hidden rounded-full bg-slate-800 px-2 py-0.5 font-mono text-[9px] tracking-widest text-slate-300 sm:inline">
            {camera.direction}
          </span>
        </span>
        {onClose && (
          <button type="button" onClick={onClose} className="btn !bg-slate-800 !border-slate-700 !text-slate-300 !px-2 !py-1" aria-label="Kembali">
            ×
          </button>
        )}
      </header>

      <div ref={frameRef} className="relative min-h-0 flex-1 overflow-hidden rounded-b-xl bg-slate-950">
        {offline ? (
          <div className="flex h-full flex-col items-center justify-center gap-3 text-slate-500">
            <Camera className="h-12 w-12 opacity-60" />
            <p className="font-mono text-xs tracking-widest">NO SIGNAL — KAMERA OFFLINE</p>
            <p className="text-[11px] text-slate-600">Stream tidak tersedia. Cek koneksi & perangkat kamera.</p>
          </div>
        ) : (
          <div className="vision-frame absolute inset-0">
            {overlays.map((o, i) => (
              <div key={i} className="pointer-events-none">
                <div
                  className={'absolute rounded-sm border-2 ' + boxTone(o)}
                  style={{ left: o.x + '%', top: o.y + '%', width: o.w + '%', height: o.h + '%' }}
                >
                  <span className={'absolute -top-4 left-0 whitespace-nowrap rounded px-1 font-mono text-[8px] tracking-tight ' + boxTone(o)}>
                    {o.label} · {Math.round(o.conf * 100)}%
                  </span>
                </div>
              </div>
            ))}

            <div
              className="absolute inset-x-0 z-10 flex items-center"
              style={{ top: position + '%' }}
              aria-label="Counting line"
            >
              <span className="h-px w-full border-t-2 border-dashed border-cyan-300/80" />
              <span className="absolute left-2 rounded bg-cyan-500/80 px-1.5 py-0.5 font-mono text-[9px] tracking-widest text-white">
                KZN-01 · COUNT LINE
              </span>
            </div>
          </div>
        )}

        <div className="pointer-events-none absolute left-3 top-3 z-20 flex flex-wrap items-center gap-1.5">
          <span className="rounded bg-black/50 px-1.5 py-0.5 font-mono text-[9px] tracking-wider text-slate-200">RTSP · H.264 · {camera.fps || 0} FPS</span>
          {!offline && camera.modules && (
            <span className="rounded bg-black/50 px-1.5 py-0.5 font-mono text-[9px] tracking-wider text-emerald-300">
              AI: {Object.values(camera.modules).filter(Boolean).length}/7 modul
            </span>
          )}
        </div>

        {!offline && (
          <div className="pointer-events-none absolute bottom-3 left-3 z-20 flex items-center gap-3 rounded-lg bg-black/55 px-3 py-2 font-mono text-[11px] text-slate-100">
            <span className="flex items-center gap-1.5"><ScanLine className="h-3.5 w-3.5 text-cyan-300" /> IN <b className="tabular-nums text-white">{inCount.toLocaleString('id-ID')}</b></span>
            <span className="h-3 w-px bg-white/20" />
            <span className="flex items-center gap-1.5"><ScanLine className="h-3.5 w-3.5 -scale-x-100 text-cyan-300" /> OUT <b className="tabular-nums text-white">{outCount.toLocaleString('id-ID')}</b></span>
            <span className="h-3 w-px bg-white/20" />
            <span>RATA-RATA <b className="tabular-nums text-white">{meta.speed}</b> km/h</span>
            <span className="h-3 w-px bg-white/20" />
            <span>CI <b className="tabular-nums text-white">{meta.index.toFixed(1)}</b></span>
          </div>
        )}

        <div className="absolute bottom-3 right-3 z-20 flex items-center gap-1.5">
          <button type="button" className="btn !bg-black/50 !border-white/10 !text-slate-100 !px-2.5 !py-1.5" onClick={() => setPaused((p) => !p)} aria-label={paused ? 'Play' : 'Pause'}>
            {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
          </button>
          <button type="button" className="btn !bg-black/50 !border-white/10 !text-slate-100 !px-2.5 !py-1.5" aria-label="Snapshot">
            <Camera className="h-3.5 w-3.5" />
          </button>
          <button type="button" className="btn !bg-black/50 !border-white/10 !text-slate-100 !px-2.5 !py-1.5" aria-label="Download">
            <Download className="h-3.5 w-3.5" />
          </button>
          <button type="button" className="btn !bg-black/50 !border-white/10 !text-slate-100 !px-2.5 !py-1.5" onClick={fullscreen} aria-label="Fullscreen">
            <Maximize2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </section>
  )
}