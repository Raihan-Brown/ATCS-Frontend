import { useState } from 'react'
import SidebarNavigation from './SidebarNavigation'
import TopHeader from './TopHeader'
import { DEFAULT_VIEW, VIEWS } from '../views/registry'

export default function DashboardLayout() {
  const [active, setActive] = useState(DEFAULT_VIEW)
  const [navParam, setNavParam] = useState(null)
  const [collapsed, setCollapsed] = useState(false)
  const [navOpen, setNavOpen] = useState(false)
  const View = VIEWS[active] || VIEWS[DEFAULT_VIEW]

  const navigate = (id, param) => {
    setActive(id)
    if (param) setNavParam(param)
    else setNavParam(null)
    setNavOpen(false)
  }

  return (
    <div className="flex h-screen overflow-hidden bg-slate-100 text-slate-800">
      {navOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/30 lg:hidden"
          onClick={() => setNavOpen(false)}
          aria-hidden="true"
        />
      )}
      <div
        className={[
          'fixed inset-y-0 left-0 z-50 transition-transform duration-200 lg:static lg:z-auto lg:translate-x-0',
          navOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full lg:shadow-none',
        ].join(' ')}
      >
        <SidebarNavigation
          active={active}
          onSelect={(id) => navigate(id)}
          collapsed={collapsed}
          onToggleCollapsed={() => setCollapsed((c) => !c)}
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <TopHeader activeId={active} onNavigate={navigate} onOpenNav={() => setNavOpen(true)} />
        <main className="min-h-0 flex-1 overflow-y-auto bg-slate-100">
          <div className="mx-auto w-full max-w-[1760px] p-5">
            <View onNavigate={navigate} navParam={navParam} />
          </div>
        </main>
      </div>
    </div>
  )
}