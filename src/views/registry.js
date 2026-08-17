import {
  Camera, CreditCard, Cpu, FileText, LayoutDashboard, Map, MonitorPlay,
  ScanLine, Settings, ShieldAlert, Users,
} from 'lucide-react'
import DashboardView from './DashboardView'
import CameraMapView from './CameraMapView'
import LiveView from './LiveView'
import IncidentsView from './IncidentsView'
import AnprView from './AnprView'
import ReportsView from './ReportsView'
import CamerasView from './CamerasView'
import AIConfigView from './AIConfigView'
import SubscriptionView from './SubscriptionView'
import UsersView from './UsersView'
import SettingsView from './SettingsView'

export const NAV = [
  {
    label: 'Monitoring',
    items: [
      { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { id: 'map', label: 'Camera Map', icon: Map },
      { id: 'live', label: 'Live View', icon: MonitorPlay },
      { id: 'incidents', label: 'Incidents', icon: ShieldAlert },
      { id: 'anpr', label: 'ANPR', icon: ScanLine },
    ],
  },
  {
    label: 'Reporting',
    items: [{ id: 'reports', label: 'Reports & History', icon: FileText }],
  },
  {
    label: 'Administration',
    items: [
      { id: 'cameras', label: 'Cameras', icon: Camera },
      { id: 'ai-config', label: 'AI Configuration', icon: Cpu },
      { id: 'subscription', label: 'Subscription', icon: CreditCard },
      { id: 'users', label: 'Users & Access', icon: Users },
    ],
  },
  {
    label: 'System',
    items: [{ id: 'settings', label: 'Settings', icon: Settings }],
  },
]

export const VIEWS = {
  dashboard: DashboardView,
  map: CameraMapView,
  live: LiveView,
  incidents: IncidentsView,
  anpr: AnprView,
  reports: ReportsView,
  cameras: CamerasView,
  'ai-config': AIConfigView,
  subscription: SubscriptionView,
  users: UsersView,
  settings: SettingsView,
}

export const DEFAULT_VIEW = 'dashboard'

export function findNavItem(id) {
  for (const group of NAV) {
    const item = group.items.find((i) => i.id === id)
    if (item) return { ...item, group: group.label }
  }
  return null
}
