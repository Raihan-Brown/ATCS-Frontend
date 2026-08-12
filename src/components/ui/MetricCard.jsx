export default function MetricCard({ label, value, sub, tone = 'gray', icon: Icon, className = '' }) {
  const toneText = {
    rose: 'text-rose-600',
    amber: 'text-amber-600',
    emerald: 'text-emerald-600',
    sky: 'text-sky-600',
    slate: 'text-slate-900',
    gray: 'text-slate-900',
  }
  const iconTone = {
    rose: 'bg-rose-50 text-rose-600',
    amber: 'bg-amber-50 text-amber-600',
    emerald: 'bg-emerald-50 text-emerald-600',
    sky: 'bg-sky-50 text-sky-600',
    slate: 'bg-slate-100 text-slate-600',
    gray: 'bg-slate-100 text-slate-600',
  }

  return (
    <div className={`metric-card flex items-start gap-3 ${className}`}>
      {Icon && (
        <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${iconTone[tone]}`} aria-hidden="true">
          <Icon className="h-4 w-4" />
        </span>
      )}
      <div className="min-w-0">
        <p className="metric-label">{label}</p>
        <p className={`mt-0.5 text-xl font-bold tracking-tight tabular-nums ${toneText[tone]}`}>{value}</p>
        {sub && <p className="metric-footnote">{sub}</p>}
      </div>
    </div>
  )
}