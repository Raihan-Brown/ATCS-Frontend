import { BarChart3, TrendingUp } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts'
import PageHeader from '../components/ui/PageHeader'
import Panel from '../components/ui/Panel'
import { TRAFFIC_SERIES, VEHICLE_STATS } from '../data/mock'

const TOOLTIP = {
  backgroundColor: '#ffffff',
  border: '1px solid #e5e7eb',
  borderRadius: 8,
  color: '#334155',
  fontSize: 12,
  boxShadow: '0 6px 20px rgba(15,23,42,.1)',
}

const AXIS = { stroke: '#94a3b8', fontSize: 11, tickLine: false }

const HEAT = [
  { zone: 'Sudirman', h1: 12, h2: 24, h3: 41, h4: 68, h5: 88, h6: 64 },
  { zone: 'Soekarno-Hatta', h1: 18, h2: 30, h3: 52, h4: 79, h5: 95, h6: 73 },
  { zone: 'Buah Batu', h1: 10, h2: 20, h3: 36, h4: 54, h5: 71, h6: 52 },
  { zone: 'Asia Afrika', h1: 8, h2: 15, h3: 25, h4: 38, h5: 51, h6: 40 },
  { zone: 'Dago', h1: 6, h2: 12, h3: 19, h4: 28, h5: 37, h6: 26 },
]

function heatBg(v) {
  if (v < 20) return 'bg-slate-50 text-slate-400'
  if (v < 45) return 'bg-sky-100 text-sky-700'
  if (v < 70) return 'bg-amber-100 text-amber-700'
  return 'bg-rose-100 text-rose-700'
}

export default function AnalyticsView() {
  return (
    <div>
      <PageHeader
        eyebrow='Analytics'
        title='Traffic & Crowd Intelligence'
        description='Historical density, flow and trend analysis across the city.'
        actions={
          <span className='flex items-center gap-2 rounded-md border border-gray-200 bg-white px-2 py-1 font-mono text-[10px] tracking-widest text-slate-500'>
            <TrendingUp className='h-3.5 w-3.5 text-emerald-500' /> +3.2% VS SIANG HARI
          </span>
        }
      />

      <div className='grid grid-cols-1 gap-4 xl:grid-cols-12'>
        <Panel
          title='Road Volume · Time Series'
          subtitle='Cars · motorcycles · trucks · CI'
          icon={BarChart3}
          badge='13H'
          badgeTone='sky'
          className='xl:col-span-8'
          bodyClassName='p-3'
        >
          <ResponsiveContainer width='100%' height={300}>
            <LineChart data={TRAFFIC_SERIES} margin={{ top: 8, right: 8, bottom: 4, left: -16 }}>
              <CartesianGrid strokeDasharray='3 3' stroke='#eef2f7' vertical={false} />
              <XAxis dataKey='time' {...AXIS} axisLine={{ stroke: '#e2e8f0' }} />
              <YAxis {...AXIS} axisLine={false} />
              <Tooltip contentStyle={TOOLTIP} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Line type='monotone' dataKey='car' name='Cars' stroke='#2563eb' strokeWidth={2} dot={false} />
              <Line type='monotone' dataKey='motorcycle' name='Motorcycles' stroke='#8b5cf6' strokeWidth={2} dot={false} />
              <Line type='monotone' dataKey='truck' name='Trucks' stroke='#0ea5e9' strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </Panel>

        <Panel
          title='Vehicle Classification'
          subtitle='84,210 vehicles detected today'
          icon={BarChart3}
          badgeTone='violet'
          className='xl:col-span-4'
          bodyClassName='p-3'
        >
          <ResponsiveContainer width='100%' height={220}>
            <PieChart>
              <Pie data={VEHICLE_STATS.classification} dataKey='value' nameKey='name' innerRadius={52} outerRadius={78} paddingAngle={2} strokeWidth={2}>
                {VEHICLE_STATS.classification.map((c) => <Cell key={c.name} fill={c.tone} />)}
              </Pie>
              <Tooltip contentStyle={TOOLTIP} />
            </PieChart>
          </ResponsiveContainer>
          <ul className='mt-3 px-2 pb-2'>
            {VEHICLE_STATS.classification.map((c) => (
              <li key={c.name} className='flex items-center gap-2 py-0.5 text-xs text-slate-600'>
                <span className='h-2 w-2 rounded-full' style={{ backgroundColor: c.tone }} />
                <span className='flex-1'>{c.name}</span>
                <span className='font-mono tabular-nums text-slate-800'>{c.value}%</span>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel
          title='Congestion Index by Corridor'
          subtitle='LOS band · current snapshot'
          icon={BarChart3}
          badgeTone='amber'
          className='xl:col-span-6'
          bodyClassName='p-3'
        >
          <ResponsiveContainer width='100%' height={260}>
            <BarChart data={[
              { name: 'Soekarno-Hatta', ci: 2.7 },
              { name: 'Sudirman', ci: 2.35 },
              { name: 'Buah Batu', ci: 2.1 },
              { name: 'Asia Afrika', ci: 1.8 },
              { name: 'Dago', ci: 1.1 },
              { name: 'Gatot Subroto', ci: 0.9 },
              { name: 'Pasteur', ci: 0.6 },
            ]} margin={{ top: 8, right: 8, bottom: 4, left: -20 }}>
              <CartesianGrid strokeDasharray='3 3' stroke='#eef2f7' vertical={false} />
              <XAxis dataKey='name' {...AXIS} axisLine={{ stroke: '#e2e8f0' }} interval={0} />
              <YAxis {...AXIS} axisLine={false} domain={[0, 3]} />
              <Tooltip contentStyle={TOOLTIP} />
              <Bar dataKey='ci' name='Congestion Index'>
                {[
                  { name: 'Soekarno-Hatta', ci: 2.7 },
                  { name: 'Sudirman', ci: 2.35 },
                  { name: 'Buah Batu', ci: 2.1 },
                  { name: 'Asia Afrika', ci: 1.8 },
                  { name: 'Dago', ci: 1.1 },
                  { name: 'Gatot Subroto', ci: 0.9 },
                  { name: 'Pasteur', ci: 0.6 },
                ].map((c) => <Cell key={c.name} fill={c.ci >= 2.4 ? '#e11d48' : c.ci >= 1.5 ? '#f59e0b' : '#10b981'} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Panel>

        <Panel
          title='Traffic Density Heatmap'
          subtitle='Corridor × hour · congestion intensity'
          icon={BarChart3}
          badgeTone='rose'
          className='xl:col-span-6'
          bodyClassName='p-3'
        >
          <div className='overflow-x-auto'>
            <table className='table-command' aria-label='Traffic density heatmap'>
              <thead>
                <tr>
                  <th className='!bg-transparent'>Corridor</th>
                  <th className='!bg-transparent'>06-08</th>
                  <th className='!bg-transparent'>08-10</th>
                  <th className='!bg-transparent'>10-12</th>
                  <th className='!bg-transparent'>12-14</th>
                  <th className='!bg-transparent'>14-16</th>
                  <th className='!bg-transparent'>16-18</th>
                </tr>
              </thead>
              <tbody>
                {HEAT.map((row) => (
                  <tr key={row.zone}>
                    <td className='font-medium text-slate-700'>{row.zone}</td>
                    {[row.h1, row.h2, row.h3, row.h4, row.h5, row.h6].map((v, i) => (
                      <td key={i}>
                        <span className={'inline-block w-full rounded px-1 py-0.5 text-center font-mono text-[10px] tabular-nums ' + heatBg(v)}>{v}</span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className='mt-2 px-1 text-[11px] text-slate-400'>Density normalized 0–100 per time window. Red = severe congestion.</p>
        </Panel>
      </div>
    </div>
  )
}
