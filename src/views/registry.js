import {
  BarChart3, Bell, CloudSun, Cpu, FileText, LayoutDashboard, Map, MonitorPlay,
  Route, Settings, ShieldAlert, Sparkles, Users,
} from 'lucide-react'
import CommandCenter from './CommandCenter'
import GISMapView from './GISMapView'
import LiveView from './LiveView'
import IncidentsView from './IncidentsView'
import AnalyticsView from './AnalyticsView'
import PredictionView from './PredictionView'
import TrafficView from './TrafficView'
import CrowdView from './CrowdView'
import WeatherView from './WeatherView'
import IoTView from './IoTView'
import AlertsView from './AlertsView'
import ReportsView from './ReportsView'
import SettingsView from './SettingsView'

export const NAV = [
  {
    label: 'Monitoring',
    items: [
      { id: 'command', label: 'Command Center', icon: LayoutDashboard },
      { id: 'gis', label: 'GIS Map', icon: Map },
      { id: 'live', label: 'Live View', icon: MonitorPlay },
      { id: 'incidents', label: 'Incidents', icon: ShieldAlert },
    ],
  },
  {
    label: 'Intelligence',
    items: [
      { id: 'analytics', label: 'Analytics', icon: BarChart3 },
      { id: 'prediction', label: 'AI Prediction', icon: Sparkles },
      { id: 'traffic', label: 'Traffic', icon: Route },
      { id: 'crowd', label: 'Crowd', icon: Users },
    ],
  },
  {
    label: 'Environment & Infra',
    items: [
      { id: 'weather', label: 'Weather', icon: CloudSun },
      { id: 'iot', label: 'IoT Devices', icon: Cpu },
      { id: 'alerts', label: 'Alerts', icon: Bell },
    ],
  },
  {
    label: 'Governance',
    items: [
      { id: 'reports', label: 'Reports', icon: FileText },
      { id: 'settings', label: 'Settings', icon: Settings },
    ],
  },
]

export const VIEWS = {
  command: CommandCenter,
  gis: GISMapView,
  live: LiveView,
  incidents: IncidentsView,
  analytics: AnalyticsView,
  prediction: PredictionView,
  traffic: TrafficView,
  crowd: CrowdView,
  weather: WeatherView,
  iot: IoTView,
  alerts: AlertsView,
  reports: ReportsView,
  settings: SettingsView,
}

export function findNavItem(id) {
  for (const group of NAV) {
    const item = group.items.find((i) => i.id === id)
    if (item) return { ...item, group: group.label }
  }
  return null
}
