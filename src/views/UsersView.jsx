import { useState } from 'react'
import { Check, Lock, ShieldAlert, UserRound, UserPlus, Users } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader'
import Panel from '../components/ui/Panel'
import StatusPill from '../components/ui/StatusPill'
import { CURRENT_USER, MODULE_GATES, ROLES, USERS, roleHasAccess } from '../data/mock'

export default function UsersView() {
  const [filter, setFilter] = useState('ALL')

  const list = filter === 'ALL' ? USERS : USERS.filter((u) => u.role === filter)

  return (
    <div>
      <PageHeader
        eyebrow="Administration · Pengguna"
        title="Users & Access"
        description="Peran pengguna dan kontrol akses modul — data ANPR dilindungi."
        actions={
          <>
            <StatusPill label={'ROLE AKTIF: ' + CURRENT_USER.role} tone="blue" pulse={false} />
            <button type="button" className="btn btn--primary"><UserPlus className="h-4 w-4" /> Undang Pengguna</button>
          </>
        }
      />

      <div className="mb-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <div className="metric-card">
          <p className="metric-label">Total Pengguna</p>
          <p className="text-xl font-bold text-slate-900">{USERS.length}</p>
          <p className="metric-footnote">{USERS.filter((u) => u.status === 'ACTIVE').length} AKTIF</p>
        </div>
        <div className="metric-card">
          <p className="metric-label">Peran</p>
          <p className="text-xl font-bold text-slate-900">{ROLES.length}</p>
          <p className="metric-footnote">TERKONFIGURASI</p>
        </div>
        <div className="metric-card">
          <p className="metric-label">Akses ANPR</p>
          <p className="text-xl font-bold text-rose-600">{ROLES.filter((r) => roleHasAccess(r.id, 'anpr')).length} PERAN</p>
          <p className="metric-footnote">RESTRICTED DATA</p>
        </div>
        <div className="metric-card">
          <p className="metric-label">Ditangguhkan</p>
          <p className="text-xl font-bold text-slate-900">{USERS.filter((u) => u.status !== 'ACTIVE').length}</p>
          <p className="metric-footnote">PERLU REVIEW</p>
        </div>
      </div>

      <div className="mb-4 grid grid-cols-1 gap-4 xl:grid-cols-12">
        <Panel
          title="Matriks Akses Modul"
          subtitle="Peran × modul · centang = diizinkan"
          icon={ShieldAlert}
          badge="MATRIX"
          badgeTone="violet"
          className="xl:col-span-7"
          bodyClassName="p-0"
        >
          <div className="overflow-x-auto">
            <table className="table-command" aria-label="Matriks akses modul">
              <thead>
                <tr>
                  <th>Modul</th>
                  {ROLES.map((r) => <th key={r.id} className="text-center">{r.label}</th>)}
                </tr>
              </thead>
              <tbody>
                {MODULE_GATES.map((m) => {
                  const sensitive = m.id === 'anpr'
                  return (
                    <tr key={m.id} className={sensitive ? 'bg-rose-50/50' : ''}>
                      <td className="font-medium text-slate-700">
                        {m.label}
                        {sensitive && (
                          <span className="ml-2 rounded-full border border-rose-200 bg-rose-50 px-2 py-0.5 font-mono text-[9px] tracking-widest text-rose-600">
                            SENSITIF
                          </span>
                        )}
                      </td>
                      {ROLES.map((r) => {
                        const ok = roleHasAccess(r.id, m.id)
                        return (
                          <td key={r.id} className="text-center">
                            {ok ? (
                              <Check className="mx-auto h-4 w-4 text-emerald-500" />
                            ) : (
                              <Lock className={'mx-auto h-4 w-4 ' + (sensitive ? 'text-rose-400' : 'text-slate-300')} />
                            )}
                          </td>
                        )
                      })}
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
          <div className="border-t border-gray-100 px-3 py-2.5 text-[11px] text-slate-500">
            Data ANPR hanya dapat diakses oleh <b>System Admin</b> dan <b>External Agency</b> yang terotorisasi.
          </div>
        </Panel>

        <Panel
          title="Peran"
          subtitle="Deskripsi peran operasional"
          icon={Users}
          badge={String(ROLES.length)}
          badgeTone="sky"
          className="xl:col-span-5"
          bodyClassName="p-3"
        >
          <ul className="w-full space-y-2">
            {ROLES.map((r) => (
              <li key={r.id} className="flex items-center gap-3 rounded-lg border border-gray-100 bg-gray-50/70 px-3 py-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                  <UserRound className="h-4 w-4" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold text-slate-800">{r.label}</span>
                  <span className="block truncate text-[11px] text-slate-500">{r.desc}</span>
                </span>
                <span className={'shrink-0 rounded-full px-2 py-0.5 font-mono text-[9px] tracking-widest ' + (roleHasAccess(r.id, 'anpr') ? 'bg-violet-50 text-violet-600' : 'bg-slate-100 text-slate-400')}>
                  ANPR {roleHasAccess(r.id, 'anpr') ? 'YA' : 'TIDAK'}
                </span>
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      <Panel
        title="Tabel Pengguna"
        subtitle="Akun operator & akses"
        icon={Users}
        badge={String(list.length)}
        badgeTone="emerald"
        bodyClassName="p-0"
        headerAction={
          <div className="flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white p-1 shadow-sm">
            <button
              type="button"
              onClick={() => setFilter('ALL')}
              className={'rounded-md px-2.5 py-1 text-[11px] font-semibold ' + (filter === 'ALL' ? 'bg-blue-600 text-white' : 'text-slate-500 hover:bg-gray-100')}
            >
              Semua
            </button>
            {ROLES.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setFilter(r.id)}
                className={'rounded-md px-2.5 py-1 text-[11px] font-semibold ' + (filter === r.id ? 'bg-blue-600 text-white' : 'text-slate-500 hover:bg-gray-100')}
              >
                {ROLES.find((x) => x.id === r.id)?.label}
              </button>
            ))}
          </div>
        }
      >
        <div className="overflow-x-auto">
          <table className="table-command" aria-label="Tabel pengguna">
            <thead>
              <tr><th>Pengguna</th><th>Username</th><th>Peran</th><th>Akses ANPR</th><th>Status</th><th>Aktivitas</th><th></th></tr>
            </thead>
            <tbody>
              {list.map((u) => {
                const role = ROLES.find((r) => r.id === u.role)
                const anpr = roleHasAccess(u.role, 'anpr')
                return (
                  <tr key={u.id} className={u.id === CURRENT_USER.id ? 'bg-blue-50/40' : ''}>
                    <td className="flex items-center gap-2 font-medium text-slate-800">
                      <UserRound className="h-3.5 w-3.5 text-slate-400" /> {u.name}
                      {u.id === CURRENT_USER.id && (
                        <span className="rounded-full bg-blue-600 px-1.5 py-0.5 font-mono text-[8px] text-white">ANDA</span>
                      )}
                    </td>
                    <td className="font-mono text-slate-600">{u.username}</td>
                    <td className="text-slate-600">{role?.label}</td>
                    <td>
                      {anpr ? (
                        <span className="rounded-full bg-violet-50 px-2 py-0.5 font-mono text-[9px] tracking-widest text-violet-600">DIJINKAN</span>
                      ) : (
                        <span className="flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 font-mono text-[9px] tracking-widest text-slate-400">
                          <Lock className="h-2.5 w-2.5" /> TERBATAS
                        </span>
                      )}
                    </td>
                    <td>
                      <span className={'rounded-full border px-2 py-0.5 font-mono text-[9px] tracking-widest ' + (u.status === 'ACTIVE' ? 'border-emerald-200 bg-emerald-50 text-emerald-700' : 'border-rose-200 bg-rose-50 text-rose-600')}>
                        {u.status}
                      </span>
                    </td>
                    <td className="font-mono text-slate-500">{u.lastActive}</td>
                    <td>
                      <button type="button" className="btn !px-2 !py-1">Kelola</button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </Panel>
    </div>
  )
}