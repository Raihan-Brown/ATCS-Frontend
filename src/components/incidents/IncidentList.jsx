import { AlertTriangle, ArrowRightLeft, ChevronRight, TrafficCone } from 'lucide-react'

const SEV_LABEL = { CRITICAL: 'Kritis', HIGH: 'Tinggi', MEDIUM: 'Sedang', LOW: 'Rendah' }
const STATUS_LABEL = { DETECTED: 'Terdeteksi', INVESTIGATING: 'Investigasi', RESPONDING: 'Menangani', RESOLVED: 'Terselesaikan' }
const STATUS_TONE = { DETECTED: 'text-slate-500', INVESTIGATING: 'text-amber-600', RESPONDING: 'text-rose-600', RESOLVED: 'text-emerald-600' }

const CATEGORY_ICON = {
  accident: AlertTriangle,
  congestion: TrafficCone,
  wrongway: ArrowRightLeft,
}

function sevPill(sev) {
  if (sev === 'CRITICAL') return 'bg-rose-50 text-rose-600'
  if (sev === 'HIGH' || sev === 'MEDIUM') return 'bg-amber-50 text-amber-600'
  return 'bg-slate-100 text-slate-500'
}

export default function IncidentList({ incidents, onSelect, selectedId, compact = false }) {
  return (
    <ul className="w-full space-y-2">
      {incidents.map((inc) => {
        const Icon = CATEGORY_ICON[inc.category] || AlertTriangle
        return (
          <li key={inc.id}>
            <button
              type="button"
              onClick={() => onSelect && onSelect(inc)}
              aria-pressed={selectedId === inc.id}
              className={
                'group w-full rounded-lg border px-3 py-2.5 text-left transition-colors ' +
                (selectedId === inc.id ? 'border-blue-300 bg-blue-50/60' : 'border-gray-100 bg-gray-50 hover:bg-gray-100/70')
              }
            >
              <div className="flex items-center gap-2">
                <Icon className="h-3.5 w-3.5 shrink-0 text-amber-500" aria-hidden="true" />
                <span className="font-mono text-[10px] tracking-wider text-slate-400">{inc.id}</span>
                {!compact && (
                  <span className={'ml-auto shrink-0 rounded-full px-2 py-0.5 font-mono text-[9px] font-semibold tracking-widest ' + sevPill(inc.severity)}>
                    {SEV_LABEL[inc.severity]}
                  </span>
                )}
                {!compact && <ChevronRight className="h-3.5 w-3.5 text-slate-300" />}
              </div>
              <p className="mt-1 truncate text-sm font-semibold text-slate-800">{inc.type}</p>
              <p className="mt-0.5 flex items-center justify-between gap-2">
                <span className="min-w-0">
                  <span className="truncate font-mono text-[10px] tracking-wider text-slate-400">{inc.cameraId} · {inc.location} · {inc.time}</span>
                  {!compact && (
                    <span className="block font-mono text-[9px] tracking-wider text-slate-400">
                      KONF {Math.round(inc.confidence * 100)}%
                    </span>
                  )}
                </span>
                <span className={'shrink-0 font-mono text-[10px] font-semibold tracking-widest ' + (STATUS_TONE[inc.status] || '')}>
                  {STATUS_LABEL[inc.status]}
                </span>
              </p>
            </button>
          </li>
        )
      })}
    </ul>
  )
}