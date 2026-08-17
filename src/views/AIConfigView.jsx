import { useState } from 'react'
import { ArrowRight, CreditCard, Cpu, Gauge, ListOrdered, Save, ScanLine, Settings, Siren, TrafficCone } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader'
import Panel from '../components/ui/Panel'
import StatusPill from '../components/ui/StatusPill'
import { AI_CONFIG, AI_MODULES } from '../data/mock'

const MODULE_ICONS = {
  Scan: ScanLine,
  Count: ListOrdered,
  Speed: Gauge,
  Cong: TrafficCone,
  Wrong: ArrowRight,
  Incident: Siren,
  Anpr: CreditCard,
}

const TIER_PILL = {
  basic: 'border-slate-200 bg-slate-50 text-slate-500',
  pro: 'border-sky-200 bg-sky-50 text-sky-700',
  enterprise: 'border-violet-200 bg-violet-50 text-violet-700',
}

const STATUS_TONE = { TRAINED: 'green', CALIBRATED: 'blue', ACTIVE: 'emerald' }

export default function AIConfigView({ onNavigate }) {
  const [enabled, setEnabled] = useState(() => Object.fromEntries(AI_MODULES.map((m) => [m.id, true])))
  const [saved, setSaved] = useState(false)

  const toggle = (id) => setEnabled((prev) => ({ ...prev, [id]: !prev[id] }))

  const apply = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div>
      <PageHeader
        eyebrow="Administration · Konfigurasi AI"
        title="AI Configuration"
        description="Pengaturan global modul AI dan ambang deteksi. Override per kamera ada di Camera Management."
        actions={
          <>
            <StatusPill label="ORG TIER: ENTERPRISE" tone="violet" pulse={false} />
            <button type="button" className="btn btn--primary" onClick={apply}>
              <Save className="h-4 w-4" /> {saved ? 'Tersimpan' : 'Simpan'}
            </button>
          </>
        }
      />

      <div className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="metric-card flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-sky-50 text-sky-600"><Cpu className="h-4 w-4" /></span>
          <div className="min-w-0">
            <p className="metric-label">Model Deteksi</p>
            <p className="text-sm font-bold text-slate-900">YOLOv8-m</p>
          </div>
        </div>
        <div className="metric-card flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600"><Settings className="h-4 w-4" /></span>
          <div className="min-w-0">
            <p className="metric-label">Modul Aktif</p>
            <p className="text-sm font-bold text-slate-900">{Object.values(enabled).filter(Boolean).length}/{AI_MODULES.length}</p>
          </div>
        </div>
        <div className="metric-card flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-50 text-amber-600"><CreditCard className="h-4 w-4" /></span>
          <div className="min-w-0">
            <p className="metric-label">Kamera Enterprise</p>
            <p className="text-sm font-bold text-slate-900">Semua modul tersedia</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {AI_MODULES.map((m) => {
          const cfg = AI_CONFIG.find((c) => c.module === m.id)
          const Icon = MODULE_ICONS[m.icon] || Cpu
          const on = enabled[m.id]
          return (
            <Panel
              key={m.id}
              title={m.name}
              subtitle={m.desc}
              icon={Icon}
              badge={m.tier.toUpperCase()}
              badgeTone={m.tier === 'enterprise' ? 'violet' : m.tier === 'pro' ? 'sky' : 'slate'}
              bodyClassName="p-4"
              headerAction={
                <button
                  type="button"
                  role="switch"
                  aria-checked={on}
                  aria-label={'Toggle ' + m.name}
                  onClick={() => toggle(m.id)}
                  className={'relative h-5 w-9 rounded-full transition-colors ' + (on ? 'bg-blue-600' : 'bg-slate-200')}
                >
                  <span className={'absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-all ' + (on ? 'left-[18px]' : 'left-0.5')} />
                </button>
              }
            >
              <div className="flex items-center gap-2">
                <StatusPill label={cfg?.status || 'ACTIVE'} tone={STATUS_TONE[cfg?.status] || 'green'} pulse={false} />
                <span className={'rounded-full border px-2 py-0.5 font-mono text-[9px] tracking-widest ' + TIER_PILL[m.tier]}>
                  {m.tier.toUpperCase()}
                </span>
              </div>
              <div className="mt-3 space-y-1.5">
                {cfg && Object.entries(cfg.params).map(([k, v]) => (
                  <div key={k} className="flex items-center justify-between border-b border-gray-50 pb-1 text-[11px]">
                    <span className="font-mono text-slate-400">{k}</span>
                    <span className="font-mono font-semibold text-slate-700">{String(v)}</span>
                  </div>
                ))}
              </div>
              {m.tier === 'enterprise' && (
                <button type="button" className="mt-3 flex w-full items-center gap-1.5 text-[11px] font-semibold text-blue-600 hover:underline" onClick={() => onNavigate && onNavigate('subscription')}>
                  <CreditCard className="h-3 w-3" /> Fitur Enterprise — Lihat Langganan
                </button>
              )}
            </Panel>
          )
        })}
      </div>

      <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-[12px] text-amber-800">
        <b>Catatan:</b> Modul yang terkunci di tier tertentu (PRO/ENTERPRISE) akan tampak dinonaktifkan dengan label
        {" "}<span className="font-semibold">"Upgrade to enable"</span> pada kamera dengan langganan lebih rendah. Pengaturan global di atas hanya berlaku untuk kamera yang tier-nya mendukung modul tersebut.
      </div>
    </div>
  )
}