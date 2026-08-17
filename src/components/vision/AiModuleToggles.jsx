import { useMemo } from 'react'
import { ArrowRight, CreditCard, Gauge, ListOrdered, Lock, ScanLine, Siren, TrafficCone } from 'lucide-react'
import { AI_MODULES, TIER_RANK } from '../../data/mock'

const MODULE_ICONS = {
  Scan: ScanLine,
  Count: ListOrdered,
  Speed: Gauge,
  Cong: TrafficCone,
  Wrong: ArrowRight,
  Incident: Siren,
  Anpr: CreditCard,
}

const TIER_LABEL = { basic: 'BASIC', pro: 'PRO', enterprise: 'ENTERPRISE' }

export default function AiModuleToggles({ camera, onChange }) {
  const camTier = useMemo(() => TIER_RANK[camera.tier] || TIER_RANK.basic, [camera.tier])

  return (
    <div className="w-full">
      <div className="mb-2 flex items-center justify-between rounded-lg border border-gray-100 bg-gray-50 px-2.5 py-1.5">
        <span className="font-mono text-[9px] uppercase tracking-widest text-slate-500">Tier Kamera</span>
        <span className="rounded-full border border-blue-200 bg-blue-50 px-2 py-0.5 font-mono text-[9px] font-bold tracking-widest text-blue-700">
          {TIER_LABEL[camera.tier] || 'BASIC'}
        </span>
      </div>

      <ul className="w-full space-y-1.5">
        {AI_MODULES.map((m) => {
          const Icon = MODULE_ICONS[m.icon] || ScanLine
          const locked = TIER_RANK[m.tier] > camTier
          const enabled = camera.modules && camera.modules[m.id] !== false
          const offline = camera.status === 'offline'
          const disabled = locked || offline
          return (
            <li
              key={m.id}
              className={'flex items-center gap-2.5 rounded-lg border px-2.5 py-2 ' + (disabled ? 'border-gray-100 bg-gray-50/60' : 'border-gray-100 bg-white')}
            >
              <span className={'flex h-7 w-7 shrink-0 items-center justify-center rounded-md ' + (locked ? 'bg-slate-100 text-slate-400' : 'bg-blue-50 text-blue-600')}>
                {locked ? <Lock className="h-3.5 w-3.5" /> : <Icon className="h-3.5 w-3.5" />}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-xs font-semibold text-slate-800">{m.name}</span>
                <span className="block truncate text-[10px] text-slate-500">
                  {locked ? 'Upgrade to enable' : m.desc}
                </span>
              </span>
              {locked && (
                <span className="shrink-0 rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[8px] tracking-widest text-slate-400">
                  {TIER_LABEL[m.tier]}
                </span>
              )}
              <button
                type="button"
                role="switch"
                aria-checked={enabled}
                aria-label={'Toggle ' + m.name}
                disabled={disabled}
                onClick={() => onChange && onChange(m.id, !enabled)}
                className={'relative h-5 w-9 shrink-0 rounded-full transition-colors disabled:cursor-not-allowed ' + (enabled ? 'bg-blue-600' : 'bg-slate-200')}
              >
                <span className={'absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-all ' + (enabled ? 'left-[18px]' : 'left-0.5')} />
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export { TIER_LABEL }