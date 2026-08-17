import { BadgeCheck, Camera, Check, CreditCard, Lock } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader'
import StatusPill from '../components/ui/StatusPill'
import { CAMERA_TOTALS, SUBSCRIPTION_TIERS } from '../data/mock'

const TIER_ACCENT = {
  basic: { card: 'border-gray-200', head: 'bg-gray-50 text-slate-800', check: 'text-slate-500' },
  pro: { card: 'border-sky-300 ring-2 ring-sky-100', head: 'bg-sky-600 text-white', check: 'text-sky-600' },
  enterprise: { card: 'border-violet-300', head: 'bg-violet-600 text-white', check: 'text-violet-600' },
}

export default function SubscriptionView() {
  const orgTier = 'enterprise'

  return (
    <div>
      <PageHeader
        eyebrow="Administration · Langganan"
        title="Subscription & Tier"
        description="Model langganan per kamera CCTV. Org saat ini menggunakan ENTERPRISE."
        actions={
          <>
            <StatusPill label="PLAN: ENTERPRISE" tone="violet" pulse={false} />
            <button type="button" className="btn btn--primary"><CreditCard className="h-4 w-4" /> Ubah Langganan</button>
          </>
        }
      />

      <div className="mb-4 flex flex-wrap items-center gap-2 rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm text-slate-600 shadow-sm">
        <BadgeCheck className="h-4 w-4 text-violet-600" />
        Organisasi DISHUB KBB saat ini terdaftar pada paket <b className="mx-1 text-slate-900">ENTERPRISE</b> —
        semua modul AI tersedia untuk seluruh jaringan 58 kamera.
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {SUBSCRIPTION_TIERS.map((t) => {
          const acc = TIER_ACCENT[t.id]
          const isCurrent = orgTier === t.id
          const count = CAMERA_TOTALS.byTier[t.id]
          return (
            <article key={t.id} className={'flex flex-col rounded-2xl border bg-white shadow-sm ' + acc.card + (t.recommended ? ' relative' : '')}>
              {t.recommended && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-sky-600 px-3 py-0.5 font-mono text-[9px] font-bold tracking-widest text-white shadow">
                  REKOMENDASI
                </span>
              )}
              <div className={'rounded-t-2xl px-5 py-4 ' + acc.head}>
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-bold tracking-wide">{t.name}</h2>
                  {isCurrent && (
                    <span className="flex items-center gap-1 rounded-full bg-white/20 px-2 py-0.5 font-mono text-[9px] font-bold tracking-widest">
                      AKTIF
                    </span>
                  )}
                </div>
                <p className="mt-1 flex items-baseline gap-1">
                  <span className="text-2xl font-bold tabular-nums">{t.price}</span>
                  <span className="text-xs opacity-80">{t.period}</span>
                </p>
                <p className="mt-0.5 text-xs opacity-80">{t.desc}</p>
              </div>
              <div className="flex flex-1 flex-col px-5 py-4">
                <ul className="w-full space-y-2">
                  {t.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-slate-700">
                      <Check className={'h-4 w-4 shrink-0 ' + acc.check} />
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex items-center justify-between rounded-lg bg-gray-50 px-3 py-2 font-mono text-[10px] tracking-wider text-slate-500">
                  <span className="flex items-center gap-1.5"><Camera className="h-3.5 w-3.5" /> KAMERA TIER INI</span>
                  <span className="font-bold text-slate-800">{count} / {CAMERA_TOTALS.total}</span>
                </div>
                <div className="mt-4 flex gap-2">
                  {isCurrent ? (
                    <button type="button" className="btn flex-1" disabled>Paket Aktif</button>
                  ) : (
                    <button type="button" className={'btn flex-1 ' + (t.recommended ? 'btn--primary' : '')}>
                      <CreditCard className="h-3.5 w-3.5" /> Pilih {t.name}
                    </button>
                  )}
                </div>
              </div>
            </article>
          )
        })}
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 xl:grid-cols-2">
        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <p className="metric-label mb-3">Sampul Modul per Tier</p>
          <div className="space-y-2 text-sm">
            <div className="flex items-center justify-between"><span className="text-slate-600">BASIC — Live Streaming · Vehicle Detection · Counting</span><span className="font-mono text-slate-800">{CAMERA_TOTALS.byTier.basic} kamera</span></div>
            <div className="flex items-center justify-between"><span className="text-slate-600">PRO — + Speed Estimation · Congestion + Alert</span><span className="font-mono text-slate-800">{CAMERA_TOTALS.byTier.pro} kamera</span></div>
            <div className="flex items-center justify-between"><span className="text-slate-600">ENTERPRISE — + Wrong-Way · Accident · ANPR</span><span className="font-mono text-slate-800">{CAMERA_TOTALS.byTier.enterprise} kamera</span></div>
          </div>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <p className="metric-label mb-3">Modul Terkunci</p>
          <p className="text-sm text-slate-600">
            Kamera pada tier lebih rendah akan menampilkan modul terkunci dengan label{' '}
            <span className="rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[10px] text-slate-500">
              <Lock className="mr-1 inline h-3 w-3" />Upgrade to enable
            </span>{' '}
            pada panel Modul AI. Upgrade tier kamera di menu Subscription untuk mengaktifkannya.
          </p>
        </div>
      </div>
    </div>
  )
}