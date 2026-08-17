import { useState } from 'react'
import { BarChart3, CalendarDays, Download, FileText, Gauge, RefreshCw, TrafficCone } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, ComposedChart, Bar } from 'recharts'
import PageHeader from '../components/ui/PageHeader'
import Panel from '../components/ui/Panel'
import StatusPill from '../components/ui/StatusPill'
import MetricCard from '../components/ui/MetricCard'
import { REPORTS, ROAD_SUMMARY, TRAFFIC_SERIES, VEHICLE_STATS } from '../data/mock'

const TOOLTIP = {
  backgroundColor: '#ffffff',
  border: '1px solid #e5e7eb',
  borderRadius: 8,
  color: '#334155',
  fontSize: 12,
  boxShadow: '0 6px 20px rgba(15,23,42,.1)',
}

const AXIS = { stroke: '#94a3b8', fontSize: 11, tickLine: false }

const TYPE_TONE = {
  DAILY: 'border-sky-200 bg-sky-50 text-sky-600',
  HOURLY: 'border-amber-200 bg-amber-50 text-amber-600',
  WEEKLY: 'border-emerald-200 bg-emerald-50 text-emerald-600',
  MONTHLY: 'border-violet-200 bg-violet-50 text-violet-600',
  SYSTEM: 'border-slate-200 bg-slate-50 text-slate-600',
  MODEL: 'border-rose-200 bg-rose-50 text-rose-600',
}

const CONG = { smooth: 'text-emerald-600', moderate: 'text-amber-600', heavy: 'text-rose-600' }

export default function ReportsView() {
  const [type, setType] = useState('ALL')

  const list = type === 'ALL' ? REPORTS : REPORTS.filter((r) => r.type === type)
  const roadHeavy = ROAD_SUMMARY.filter((r) => r.congestion === 'heavy').length

  return (
    <div>
      <PageHeader
        eyebrow="Reporting · Lalu Lintas"
        title="Reports & History"
        description="Volume kendaraan, kecepatan rata-rata, kemacetan, dan tren historis."
        actions={
          <>
            <StatusPill label="OTOMASI ON" tone="green" pulse={false} />
            <button type="button" className="btn"><RefreshCw className="h-3.5 w-3.5 text-slate-400" /> Refresh</button>
            <button type="button" className="btn btn--primary"><FileText className="h-4 w-4" /> Generate</button>
          </>
        }
      />

      <div className="mb-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <MetricCard label="Volume Hari Ini" value={VEHICLE_STATS.volumeToday.toLocaleString('id-ID')} sub={'kendaraan · puncak ' + VEHICLE_STATS.peak} tone="sky" icon={BarChart3} />
        <MetricCard label="Kecepatan Rata-rata" value={VEHICLE_STATS.avgSpeed + ' km/h'} sub="jaringan KBB" tone="emerald" icon={Gauge} />
        <MetricCard label="Index Kemacetan" value={VEHICLE_STATS.congestionIndex.toFixed(1)} sub={roadHeavy + ' ruas padat'} tone="amber" icon={TrafficCone} />
        <MetricCard label="Insiden 24 Jam" value={String(REPORTS.find((r) => r.id === 'RPT-260814')?.metrics.incidents ?? 0)} sub="terdeteksi AI" tone="rose" icon={BarChart3} />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <Panel
          title="Volume per Jam"
          subtitle="Mobil · motor · truk · bus"
          icon={BarChart3}
          badge="24 JAM"
          badgeTone="sky"
          className="xl:col-span-8"
          bodyClassName="p-3"
        >
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={TRAFFIC_SERIES} margin={{ top: 8, right: 8, bottom: 4, left: -12 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#eef2f7" vertical={false} />
              <XAxis dataKey="time" {...AXIS} axisLine={{ stroke: '#e2e8f0' }} />
              <YAxis {...AXIS} axisLine={false} />
              <Tooltip contentStyle={TOOLTIP} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Line type="monotone" dataKey="car" name="Mobil" stroke="#2563eb" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="motorcycle" name="Motor" stroke="#8b5cf6" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="truck" name="Truk" stroke="#0ea5e9" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="bus" name="Bus" stroke="#10b981" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </Panel>

        <Panel
          title="Komposisi Kendaraan"
          subtitle="Klasifikasi otomatis AI"
          icon={BarChart3}
          badgeTone="violet"
          className="xl:col-span-4"
          bodyClassName="p-3"
        >
          <ResponsiveContainer width="100%" height={210}>
            <PieChart>
              <Pie data={VEHICLE_STATS.classification} dataKey="value" nameKey="name" innerRadius={50} outerRadius={76} paddingAngle={2} strokeWidth={2}>
                {VEHICLE_STATS.classification.map((c) => <Cell key={c.name} fill={c.tone} />)}
              </Pie>
              <Tooltip contentStyle={TOOLTIP} />
            </PieChart>
          </ResponsiveContainer>
          <ul className="mt-2 px-2 pb-2">
            {VEHICLE_STATS.classification.map((c) => (
              <li key={c.name} className="flex items-center gap-2 py-0.5 text-xs text-slate-600">
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: c.tone }} />
                <span className="flex-1">{c.name}</span>
                <span className="font-mono tabular-nums text-slate-800">{c.value}%</span>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel
          title="Kecepatan Rata-rata & Index Kemacetan"
          subtitle="Tren per jam"
          icon={Gauge}
          badgeTone="emerald"
          className="xl:col-span-6"
          bodyClassName="p-3"
        >
          <ResponsiveContainer width="100%" height={260}>
            <ComposedChart data={TRAFFIC_SERIES} margin={{ top: 8, right: 8, bottom: 4, left: -12 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#eef2f7" vertical={false} />
              <XAxis dataKey="time" {...AXIS} axisLine={{ stroke: '#e2e8f0' }} />
              <YAxis yAxisId="speed" {...AXIS} axisLine={false} domain={[0, 60]} />
              <YAxis yAxisId="ci" orientation="right" {...AXIS} axisLine={false} domain={[0, 4]} />
              <Tooltip contentStyle={TOOLTIP} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Line yAxisId="speed" type="monotone" dataKey="speed" name="Speed (km/h)" stroke="#10b981" strokeWidth={2} dot={false} />
              <Bar yAxisId="ci" dataKey="ci" name="CI" fill="#f59e0b" radius={[3, 3, 0, 0]} opacity={0.7} />
            </ComposedChart>
          </ResponsiveContainer>
        </Panel>

        <Panel
          title="Ringkasan per Ruas Jalan"
          subtitle="Status kemacetan & volume"
          icon={TrafficCone}
          badgeTone="amber"
          className="xl:col-span-6"
          bodyClassName="p-0"
        >
          <div className="max-h-72 overflow-y-auto">
            <table className="table-command" aria-label="Ringkasan ruas jalan">
              <thead>
                <tr><th>Ruas Jalan</th><th>Kecamatan</th><th>Cam</th><th>Status</th><th>Speed</th><th>Volume</th></tr>
              </thead>
              <tbody>
                {ROAD_SUMMARY.map((r) => (
                  <tr key={r.road}>
                    <td className="max-w-44 truncate font-medium text-slate-700">{r.road}</td>
                    <td className="text-slate-500">{r.district}</td>
                    <td className="font-mono text-slate-600">{r.online}/{r.cameras}</td>
                    <td>
                      <span className={'font-mono text-[10px] font-semibold uppercase ' + CONG[r.congestion]}>
                        {r.congestion}
                      </span>
                    </td>
                    <td className="font-mono text-slate-700">{r.avgSpeed} km/h</td>
                    <td className="font-mono text-slate-700">{r.volume.toLocaleString('id-ID')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>

        <Panel
          title="Riwayat Laporan"
          subtitle="Ringkasan harian, mingguan & bulanan"
          icon={FileText}
          badge={String(list.length) + ' LAPORAN'}
          badgeTone="sky"
          className="xl:col-span-12"
          bodyClassName="p-3"
          headerAction={
            <div className="flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white p-1 shadow-sm">
              {['ALL', 'HOURLY', 'DAILY', 'WEEKLY', 'MONTHLY', 'SYSTEM', 'MODEL'].map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setType(t)}
                  className={'rounded-md px-2 py-0.5 font-mono text-[9px] font-semibold transition-colors ' + (type === t ? 'bg-blue-600 text-white' : 'text-slate-500 hover:bg-gray-100')}
                >
                  {t}
                </button>
              ))}
            </div>
          }
        >
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
            {list.map((r) => (
              <article key={r.id} className={'rounded-xl border border-gray-100 bg-gray-50/60 p-3.5 transition-shadow hover:shadow-md ' + (r.status === 'PENDING' ? 'opacity-80' : '')}>
                <div className="flex items-start justify-between gap-2">
                  <span className={'rounded-full border px-2 py-0.5 font-mono text-[9px] font-bold tracking-widest ' + TYPE_TONE[r.type]}>{r.type}</span>
                  <span className={'flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[9px] tracking-widest ' + (r.status === 'READY' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600')}>
                    <span className={'h-1.5 w-1.5 rounded-full ' + (r.status === 'READY' ? 'bg-emerald-500' : 'bg-amber-500 animate-pulse')} />
                    {r.status}
                  </span>
                </div>
                <h2 className="mt-2 text-sm font-bold text-slate-900">{r.title}</h2>
                <p className="mt-0.5 flex items-center gap-1.5 font-mono text-[10px] text-slate-400">
                  <CalendarDays className="h-3 w-3" /> {r.period} · {r.generated}
                </p>
                <p className="mt-2 rounded-lg bg-white p-2 text-[12px] leading-snug text-slate-600">{r.summary}</p>
                <div className="mt-3 flex gap-2">
                  <button type="button" className="btn btn--primary flex-1 !py-1.5 text-[11px]" disabled={r.status !== 'READY'}>
                    <Download className="h-3 w-3" /> {r.status === 'READY' ? 'Ekspor PDF' : 'Dijadwalkan'}
                  </button>
                  <button type="button" className="btn !py-1.5 text-[11px]" disabled={r.status !== 'READY'}>Buka</button>
                </div>
              </article>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  )
}