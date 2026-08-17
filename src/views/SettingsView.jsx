import { useState } from 'react'
import { Bell, Cpu, Database, MapPin, Save, Server, Wifi } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader'
import Panel from '../components/ui/Panel'
import StatusPill from '../components/ui/StatusPill'
import { CAMERA_TOTALS, REGION } from '../data/mock'

const NOTIF = [
  { id: 'congestion', label: 'Alert Kemacetan', on: true },
  { id: 'wrongway', label: 'Alert Melawan Arus', on: true },
  { id: 'accident', label: 'Alert Kecelakaan', on: true },
  { id: 'offline', label: 'Notifikasi Kamera Offline', on: true },
  { id: 'reports', label: 'Ringkasan Laporan Harian', on: false },
]

export default function SettingsView() {
  const [notif, setNotif] = useState(NOTIF)
  const [saved, setSaved] = useState(false)

  const toggle = (id) => setNotif((prev) => prev.map((n) => (n.id === id ? { ...n, on: !n.on } : n)))
  const save = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div>
      <PageHeader
        eyebrow="System · Pengaturan"
        title="System Settings"
        description="Konfigurasi wilayah, stream gateway, API, dan notifikasi."
        actions={
          <>
            <StatusPill label="SISTEM ONLINE" tone="green" />
            <button type="button" className="btn btn--primary" onClick={save}>
              <Save className="h-4 w-4" /> {saved ? 'Tersimpan' : 'Simpan'}
            </button>
          </>
        }
      />

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <Panel title="Wilayah Operasional" subtitle="Region DISHUB KBB" icon={MapPin} badge="KBB" badgeTone="sky" bodyClassName="p-4">
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-lg border border-gray-100 bg-gray-50 px-3 py-2"><p className="metric-label">Kabupaten</p><p className="mt-0.5 font-semibold text-slate-800">{REGION.name}</p></div>
            <div className="rounded-lg border border-gray-100 bg-gray-50 px-3 py-2"><p className="metric-label">Provinsi</p><p className="mt-0.5 text-slate-800">{REGION.province}</p></div>
            <div className="rounded-lg border border-gray-100 bg-gray-50 px-3 py-2"><p className="metric-label">Titik CCTV</p><p className="mt-0.5 font-mono text-slate-800">{CAMERA_TOTALS.total} kamera</p></div>
            <div className="rounded-lg border border-gray-100 bg-gray-50 px-3 py-2"><p className="metric-label">Pusat Koordinat</p><p className="mt-0.5 font-mono text-[12px] text-slate-800">{REGION.center[0]}, {REGION.center[1]}</p></div>
          </div>
        </Panel>

        <Panel title="Stream Gateway" subtitle="RTSP · H.264 · 58 channel" icon={Server} badge="HEALTHY" badgeTone="emerald" bodyClassName="p-4">
          <div className="space-y-3 text-sm">
            <label className="block">
              <span className="metric-label">Base URL RTSP</span>
              <input type="text" defaultValue="rtsp://cctv.dishub-kbb.go.id/live/" className="input-command mt-1 font-mono text-xs" />
            </label>
            <label className="block">
              <span className="metric-label">Codec & Resolusi</span>
              <input type="text" defaultValue="H.264 · 1080p · 25/30 FPS" className="input-command mt-1" />
            </label>
            <div className="flex items-center justify-between rounded-lg border border-gray-100 bg-gray-50 px-3 py-2">
              <span className="flex items-center gap-2 text-slate-600"><Wifi className="h-4 w-4 text-emerald-500" /> Ketersediaan stream</span>
              <span className="font-mono font-bold text-emerald-600">{CAMERA_TOTALS.pct}%</span>
            </div>
          </div>
        </Panel>

        <Panel title="API & Integrasi" subtitle="Endpoint layanan (akan terhubung backend)" icon={Database} badge="MOCK" badgeTone="amber" bodyClassName="p-4">
          <div className="space-y-3 text-sm">
            <label className="block">
              <span className="metric-label">Base API</span>
              <input type="text" defaultValue="http://localhost:8000/api" className="input-command mt-1 font-mono text-xs" />
            </label>
            <label className="block">
              <span className="metric-label">Mode Data</span>
              <input type="text" defaultValue="Mock / Interface (frontend)" className="input-command mt-1" />
            </label>
            <div className="rounded-lg border border-gray-100 bg-gray-50 px-3 py-2 text-[12px] text-slate-500">
              Frontend menggunakan antarmuka mock-data. Saat backend tersedia, ganti di file <span className="font-mono">src/data/mock.js</span> atau service layer.
            </div>
          </div>
        </Panel>

        <Panel title="Notifikasi & Alert" subtitle="Pilih kejadian yang memicu notifikasi" icon={Bell} badge={String(notif.filter((n) => n.on).length) + ' ON'} badgeTone="sky" bodyClassName="p-3">
          <ul className="w-full space-y-2">
            {notif.map((n) => (
              <li key={n.id} className="flex items-center gap-3 rounded-lg border border-gray-100 bg-gray-50/70 px-3 py-2.5">
                <span className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-slate-800">{n.label}</p>
                </span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={n.on}
                  aria-label={'Toggle ' + n.label}
                  onClick={() => toggle(n.id)}
                  className={'relative h-5 w-9 rounded-full transition-colors ' + (n.on ? 'bg-blue-600' : 'bg-slate-200')}
                >
                  <span className={'absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-all ' + (n.on ? 'left-[18px]' : 'left-0.5')} />
                </button>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel title="Runtime AI" subtitle="Status layanan inference" icon={Cpu} badgeTone="emerald" className="xl:col-span-2" bodyClassName="p-4">
          <div className="grid grid-cols-2 gap-3 text-sm md:grid-cols-4">
            <div className="rounded-lg border border-gray-100 bg-gray-50 px-3 py-2"><p className="metric-label">Model</p><p className="mt-0.5 font-mono text-slate-800">YOLOv8-m</p></div>
            <div className="rounded-lg border border-gray-100 bg-gray-50 px-3 py-2"><p className="metric-label">Latensi</p><p className="mt-0.5 font-mono text-slate-800">23 ms</p></div>
            <div className="rounded-lg border border-gray-100 bg-gray-50 px-3 py-2"><p className="metric-label">GPU Util</p><p className="mt-0.5 font-mono text-slate-800">62%</p></div>
            <div className="rounded-lg border border-gray-100 bg-gray-50 px-3 py-2"><p className="metric-label">Versi Aplikasi</p><p className="mt-0.5 font-mono text-slate-800">ATCS v0.1.0</p></div>
          </div>
        </Panel>
      </div>
    </div>
  )
}