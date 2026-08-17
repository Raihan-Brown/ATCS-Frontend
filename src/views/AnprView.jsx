import { useMemo, useState } from 'react'
import { Camera, Download, FileDown, Lock, ScanLine, Search, ShieldAlert } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader'
import Panel from '../components/ui/Panel'
import StatusPill from '../components/ui/StatusPill'
import { ANPR_RECORDS, CAMERAS, CURRENT_USER, roleHasAccess } from '../data/mock'

const SENSITIVE_NOTICE = 'Data ANPR bersifat sensitif. Akses dibatasi untuk peran berwenang (System Admin & External Agency).'

const MAX_DATE = ANPR_RECORDS.reduce((m, r) => (r.date > m ? r.date : m), ANPR_RECORDS[0].date)
const WEEK_START = new Date(Date.parse(MAX_DATE + 'T00:00:00') - 6 * 86400000).toISOString().slice(0, 10)

function RestrictedGate({ role }) {
  return (
    <div className="mx-auto max-w-md">
      <div className="flex flex-col items-center gap-4 rounded-2xl border border-rose-200 bg-white p-8 text-center shadow-sm">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-rose-50 text-rose-500">
          <Lock className="h-7 w-7" />
        </span>
        <div>
          <h2 className="text-lg font-bold text-slate-900">Akses Terbatas</h2>
          <p className="mt-1 text-sm text-slate-500">
            Peran <b>{role}</b> tidak memiliki otorisasi untuk mengakses data ANPR.
          </p>
        </div>
        <button type="button" className="btn btn--primary">Ajukan Akses</button>
        <p className="text-[11px] text-slate-400">{SENSITIVE_NOTICE}</p>
      </div>
    </div>
  )
}

function SnapshotStrip({ plate, id }) {
  return (
    <div className="vision-frame relative h-10 w-24 shrink-0 overflow-hidden rounded border border-gray-300">
      <span className="absolute inset-0 flex items-center justify-center gap-0.5 font-mono text-[9px] font-bold text-white">
        {plate.split('').map((ch, i) => (
          <span key={i} className="flex h-5 w-3 items-center justify-center rounded-[2px] bg-slate-800/80 text-white">
            {ch}
          </span>
        ))}
      </span>
      <span className="absolute bottom-0 left-0 right-0 h-1 bg-cyan-400/60" />
      <span className="absolute left-0.5 top-0.5 font-mono text-[6px] text-slate-300">{id.slice(-3)}</span>
    </div>
  )
}

export default function AnprView() {
  const [query, setQuery] = useState('')
  const [camera, setCamera] = useState('ALL')
  const [range, setRange] = useState('today')

  const allowed = roleHasAccess(CURRENT_USER.roleId, 'anpr')

  const list = useMemo(() => {
    let items = ANPR_RECORDS
    if (query.trim()) items = items.filter((r) => r.plate.toLowerCase().includes(query.toLowerCase()))
    if (camera !== 'ALL') items = items.filter((r) => r.cameraId === camera)
    if (range === 'today') items = items.filter((r) => r.date === MAX_DATE)
    else if (range === 'week') items = items.filter((r) => r.date >= WEEK_START && r.date <= MAX_DATE)
    return items
  }, [query, camera, range])

  if (!allowed) {
    return (
      <div>
        <PageHeader
          eyebrow="Monitoring · ANPR"
          title="ANPR — Pengenalan Plat Nomor"
          description="Pencarian data plat nomor dari kamera CCTV."
          actions={<StatusPill label="AKSES: TERBATAS" tone="red" pulse={false} />}
        />
        <RestrictedGate role={CURRENT_USER.role + ' (' + CURRENT_USER.name + ')'} />
      </div>
    )
  }

  return (
    <div>
      <PageHeader
        eyebrow="Monitoring · ANPR"
        title="ANPR — Pengenalan Plat Nomor"
        description="Pencarian dan export data plat nomor hasil deteksi kamera CCTV."
        actions={
          <>
            <StatusPill label="AKSES: DIJINKAN" tone="violet" pulse={false} />
            <button type="button" className="btn"><FileDown className="h-3.5 w-3.5 text-slate-400" /> Export CSV</button>
          </>
        }
      />

      <div className="mb-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <div className="metric-card">
          <p className="metric-label">Pembacaan Hari Ini</p>
          <p className="text-xl font-bold text-slate-900">{ANPR_RECORDS.length * 118}</p>
          <p className="metric-footnote">PLAT TERDETEKSI</p>
        </div>
        <div className="metric-card">
          <p className="metric-label">Kamera Aktif ANPR</p>
          <p className="text-xl font-bold text-emerald-700">{CAMERAS.filter((c) => c.tier === 'enterprise').length}</p>
          <p className="metric-footnote">TIER ENTERPRISE</p>
        </div>
        <div className="metric-card">
          <p className="metric-label">Akurasi</p>
          <p className="text-xl font-bold text-slate-900">91.4%</p>
          <p className="metric-footnote">7 HARI TERAKHIR</p>
        </div>
        <div className="metric-card">
          <p className="metric-label">Hits Tersaring</p>
          <p className="text-xl font-bold text-rose-600">7</p>
          <p className="metric-footnote">TANDA DAFTAR DIREKTORI</p>
        </div>
      </div>

      <Panel
        title="Riwayat Pembacaan Plat"
        subtitle="Filter: nomor plat, kamera, rentang waktu"
        icon={ScanLine}
        badge={String(list.length) + ' READ'}
        badgeTone="violet"
        bodyClassName="p-3"
      >
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <div className="relative min-w-52">
            <Search className="pointer-events-none absolute left-2.5 top-2.5 h-4 w-4 text-slate-400" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari plat nomor, mis. D 1483 JD"
              className="input-command pl-9"
              aria-label="Cari plat"
            />
          </div>
          <select value={camera} onChange={(e) => setCamera(e.target.value)} className="input-command w-auto" aria-label="Filter kamera">
            <option value="ALL">Semua Kamera</option>
            {CAMERAS.filter((c) => c.tier === 'enterprise').map((c) => (
              <option key={c.id} value={c.id}>{c.id} · {c.name}</option>
            ))}
          </select>
          <select value={range} onChange={(e) => setRange(e.target.value)} className="input-command w-auto" aria-label="Rentang waktu">
            <option value="today">Hari Ini</option>
            <option value="week">7 Hari</option>
            <option value="all">Semua</option>
          </select>
          <span className="ml-auto font-mono text-[10px] tracking-widest text-slate-400">
            <Lock className="mr-1 inline h-3 w-3 text-rose-400" /> {SENSITIVE_NOTICE}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="table-command" aria-label="Riwayat ANPR">
            <thead>
              <tr>
                <th>Snapshot</th>
                <th>Plat Nomor</th>
                <th>Jenis</th>
                <th>Kamera</th>
                <th>Lokasi</th>
                <th>Kecamatan</th>
                <th>Waktu</th>
                <th>Speed</th>
                <th>Arah</th>
                <th>Conf</th>
              </tr>
            </thead>
            <tbody>
              {list.map((r) => (
                  <tr key={r.id}>
                    <td><SnapshotStrip plate={r.plate} id={r.id} /></td>
                    <td className="font-mono text-[13px] font-bold tracking-widest text-slate-900">{r.plate}</td>
                    <td className="text-slate-600">{r.vehicleType}</td>
                    <td className="font-mono text-slate-700">{r.cameraId}</td>
                    <td className="max-w-40 truncate text-slate-600">{r.location}</td>
                    <td className="text-slate-500">{r.district}</td>
                    <td className="font-mono text-slate-700">{r.dateLabel} · {r.timestamp}</td>
                    <td className="font-mono text-slate-700">{r.speed} km/h</td>
                    <td className="text-slate-600">{r.direction}</td>
                    <td>
                      <span className="rounded-full bg-emerald-50 px-2 py-0.5 font-mono text-[9px] text-emerald-700">{Math.round(r.confidence * 100)}%</span>
                    </td>
</tr>
              ))}
            </tbody>
          </table>
          {list.length === 0 && (
            <div className="flex flex-col items-center gap-2 py-12 text-sm text-slate-400">
              <Camera className="h-6 w-6" />
              Tidak ada pembacaan yang cocok. Coba ubah filter.
            </div>
          )}
        </div>

        <div className="mt-3 flex items-center gap-2 border-t border-gray-100 pt-2.5">
          <button type="button" className="btn"><Download className="h-3.5 w-3.5 text-slate-400" /> Ekspor Hasil ({list.length})</button>
          <span className="ml-auto flex items-center gap-1.5 font-mono text-[10px] tracking-widest text-slate-400">
            <ShieldAlert className="h-3.5 w-3.5 text-violet-500" /> LOG AUDIT TERAKTIVASI
          </span>
        </div>
      </Panel>

      <div className="mt-4 rounded-xl border border-violet-200 bg-violet-50 p-3 text-[12px] text-violet-800">
        <b>Kebijakan akses:</b> data ANPR hanya digunakan untuk keperluan pemantauan lalu lintas yang sah oleh instansi berwenang. Akses dicatat dalam log audit.
      </div>
    </div>
  )
}