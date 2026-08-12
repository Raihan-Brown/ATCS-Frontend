export default function Panel({
  title,
  subtitle,
  icon: Icon,
  badge,
  badgeTone = 'sky',
  headerAction,
  bodyClassName = '',
  className = '',
  children,
}) {
  const toneMap = {
    sky: 'border-sky-200 bg-sky-50 text-sky-600',
    emerald: 'border-emerald-200 bg-emerald-50 text-emerald-600',
    amber: 'border-amber-200 bg-amber-50 text-amber-600',
    rose: 'border-rose-200 bg-rose-50 text-rose-600',
    violet: 'border-violet-200 bg-violet-50 text-violet-600',
    slate: 'border-slate-200 bg-slate-50 text-slate-600',
  }

  return (
    <section className={`panel ${className}`} aria-label={title}>
      <header className="panel-header">
        {Icon && (
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-blue-600" aria-hidden="true">
            <Icon className="h-4 w-4" />
          </span>
        )}
        <div className="min-w-0">
          <h2 className="panel-title">{title}</h2>
          {subtitle && <p className="panel-subtitle">{subtitle}</p>}
        </div>
        {badge && (
          <span className={`ml-auto shrink-0 rounded-full border px-2 py-0.5 font-mono text-[10px] tracking-[0.1em] ${toneMap[badgeTone] || toneMap.sky}`}>
            {badge}
          </span>
        )}
        {headerAction && <div className="ml-auto flex items-center gap-1">{headerAction}</div>}
      </header>
      <div className={`flex min-h-0 flex-1 ${bodyClassName}`}>{children}</div>
    </section>
  )
}