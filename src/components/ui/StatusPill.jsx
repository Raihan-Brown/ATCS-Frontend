const PILL_TONES = {
  green: 'border-emerald-200 bg-emerald-50 text-emerald-700',
  amber: 'border-amber-200 bg-amber-50 text-amber-700',
  red: 'border-rose-200 bg-rose-50 text-rose-700',
  gray: 'border-slate-200 bg-slate-50 text-slate-600',
  blue: 'border-sky-200 bg-sky-50 text-sky-700',
}

const DOT_TONES = {
  green: 'bg-emerald-500',
  amber: 'bg-amber-500',
  red: 'bg-rose-500',
  gray: 'bg-slate-300',
  blue: 'bg-sky-500',
}

export default function StatusPill({ label, tone = 'gray', pulse = true, className = '' }) {
  return (
    <span
      className={`status-pill ${PILL_TONES[tone] || PILL_TONES.gray} ${className}`}
      role="status"
    >
      <span
        className={`h-1.5 w-1.5 shrink-0 rounded-full ${DOT_TONES[tone] || DOT_TONES.gray} ${pulse ? 'status-dot-pulse' : ''}`}
        aria-hidden="true"
      />
      {label}
    </span>
  )
}