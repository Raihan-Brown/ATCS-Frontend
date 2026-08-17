import { useEffect } from 'react'
import { AlertTriangle, ArrowRightLeft, Check, MonitorPlay, Radio, TrafficCone, X } from 'lucide-react'
import { INCIDENT_WORKFLOW } from '../../data/mock'

const SEV_BADGE = {
  CRITICAL: 'bg-rose-50 text-rose-600 border-rose-200',
  HIGH: 'bg-amber-50 text-amber-600 border-amber-200',
  MEDIUM: 'bg-amber-50 text-amber-600 border-amber-200',
  LOW: 'bg-slate-100 text-slate-500 border-slate-200',
}

const CATEGORY_ICON = { accident: AlertTriangle, congestion: TrafficCone, wrongway: ArrowRightLeft }

export default function IncidentDetail({ incident, onClose, onOpenCamera }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  if (!incident) return null
  const Icon = CATEGORY_ICON[incident.category] || AlertTriangle
  const currentIdx = INCIDENT_WORKFLOW.indexOf(incident.status)

  return (
    <div className="fixed inset-0 z-[2000] flex items-start justify-end bg-slate-900/40 p-0 sm:p-4" role="dialog" aria-modal="true" aria-label={'Insiden ' + incident.id} onClick={onClose}>
      <aside
        className="h-full w-full overflow-y-auto border-l border-gray-200 bg-white p-5 shadow-2xl sm:h-auto sm:max-h-[92vh] sm:w-[30rem] sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-rose-50 text-rose-600">
              <Icon className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-base font-bold text-slate-900">{incident.type}</h2>
              <p className="font-mono text-[10px] tracking-widest text-slate-400">{incident.id} · {incident.district}</p>
            </div>
          </div>
          <button type="button" onClick={onClose} className="btn btn--ghost !px-2 !py-1" aria-label="Tutup detail insiden">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className={'rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-widest ' + SEV_BADGE[incident.severity]}>
            {incident.severity}
          </span>
          <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-mono text-[10px] tracking-widest text-slate-500">
            KONF {Math.round(incident.confidence * 100)}%
          </span>
          <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-mono text-[10px] tracking-widest text-slate-500">
            SRC {incident.source}
          </span>
        </div>

        <div className="mt-5">
          <p className="mb-2 font-mono text-[10px] uppercase tracking-widest text-slate-400">Alur Penanganan</p>
          <ol className="space-y-1.5">
            {INCIDENT_WORKFLOW.map((step, i) => {
              const done = i < currentIdx
              const current = i === currentIdx
              return (
                <li key={step} className="flex items-center gap-3">
                  <span
                    className={'flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] ' +
                      (done ? 'bg-emerald-500 text-white' : current ? 'bg-blue-600 text-white ring-4 ring-blue-100' : 'bg-slate-100 text-slate-400')}
                  >
                    {done ? <Check className="h-3 w-3" /> : i + 1}
                  </span>
                  <span className={'text-sm ' + (current ? 'font-semibold text-slate-900' : done ? 'text-slate-500' : 'text-slate-400')}>{step}</span>
                  {current && <Radio className="ml-auto h-3.5 w-3.5 animate-pulse text-blue-500" aria-hidden="true" />}
                </li>
              )
            })}
          </ol>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 border-t border-gray-100 pt-4 text-sm">
          <div><p className="metric-label">Kamera</p><p className="font-mono text-[12px] font-semibold text-slate-800">{incident.cameraId}</p></div>
          <div><p className="metric-label">Lokasi</p><p className="font-medium text-slate-800">{incident.location}</p></div>
          <div><p className="metric-label">Terdeteksi</p><p className="font-mono text-[13px] text-slate-800">{incident.time}</p></div>
          <div><p className="metric-label">Dampak Lajur</p><p className="text-slate-700">{incident.lanes}</p></div>
        </div>

        <div className="mt-4 rounded-lg border border-gray-100 bg-gray-50 p-3 text-sm">
          <p className="metric-label mb-1">Deskripsi</p>
          <p className="text-slate-700">{incident.description}</p>
        </div>

        {incident.snapshot && (
          <div className="mt-4">
            <p className="metric-label mb-1">Snapshot / Bukti</p>
            <div className="vision-frame relative aspect-video w-full overflow-hidden rounded-lg border border-gray-200">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="rounded border border-rose-400/80 bg-rose-400/10 px-3 py-1 font-mono text-[10px] text-rose-500">
                  {incident.source} · FRAME KONFIRMASI
                </div>
              </div>
              <span className="absolute left-2 top-2 rounded bg-black/50 px-1.5 py-0.5 font-mono text-[9px] text-slate-200">{incident.id} · {incident.time}</span>
            </div>
          </div>
        )}

        <div className="mt-5 flex gap-2">
          <button type="button" className="btn btn--primary flex-1">Acknowledge</button>
          <button type="button" className="btn flex-1">Tandai Selesai</button>
          <button type="button" className="btn flex-1 font-mono" onClick={() => onOpenCamera && onOpenCamera(incident.cameraId)}>
            <MonitorPlay className="h-3.5 w-3.5 text-slate-400" /> Kamera
          </button>
        </div>
      </aside>
    </div>
  )
}