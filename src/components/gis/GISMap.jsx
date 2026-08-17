import { useEffect, useState } from 'react'
import L from 'leaflet'
import { MapContainer, TileLayer, Marker, Tooltip, useMap } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import { Layers, MapPin, MonitorPlay, ShieldAlert } from 'lucide-react'
import { LAYER_TYPES, REGION } from '../../data/mock'

function markerClass(p) {
  if (p.kind === 'camera') {
    if (p.offline) return 'cam-marker cam-marker--offline'
    if (p.congestion === 'heavy') return 'cam-marker cam-marker--heavy'
    if (p.congestion === 'moderate') return 'cam-marker cam-marker--mod'
    return 'cam-marker'
  }
  if (p.kind === 'incident') return 'cam-marker cam-marker--incident'
  if (p.kind === 'congestion') return 'cam-marker cam-marker--cong'
  return 'cam-marker'
}

function makeIcon(p, highlight) {
  return L.divIcon({
    className: '',
    iconSize: [16, 16],
    html: `<div class="${markerClass(p)}${highlight ? ' cam-marker--selected' : ''}"></div>`,
  })
}

function FitSelected({ selected, points }) {
  const map = useMap()
  useEffect(() => {
    if (!selected) return
    const point = (points || []).find((p) => p.id === selected)
    if (!point) return
    map.flyTo(point.coords, Math.max(map.getZoom(), 15), { duration: 0.7 })
  }, [selected, points, map])
  return null
}

function MapSizeWatcher() {
  const map = useMap()
  useEffect(() => {
    map.invalidateSize()
    const el = map.getContainer()
    if (!el || typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(() => map.invalidateSize())
    ro.observe(el)
    return () => ro.disconnect()
  }, [map])
  return null
}

export default function GISMap({
  className = '',
  center = REGION.center,
  zoom = REGION.zoom,
  points = [],
  layers,
  onToggleLayer,
  selected,
  onSelect,
  showLayerControl = true,
  showLegend = true,
  overlay,
}) {
  const [showLayers, setShowLayers] = useState(true)

  const countsByKind = (points || []).reduce((acc, p) => {
    acc[p.kind] = (acc[p.kind] || 0) + 1
    if (p.kind === 'camera') acc.cameras = (acc.cameras || 0) + 1
    return acc
  }, {})

  const KIND_BY_LAYER = { cameras: 'camera', incidents: 'incident', congestion: 'congestion' }
  const visiblePoints = (points || []).filter((p) => layers[p.kind] !== false)

  return (
    <div className={`relative overflow-hidden rounded-xl border border-gray-200 bg-slate-50 ${className}`}>
      <div className="absolute inset-0">
        <MapContainer
          center={center}
          zoom={zoom}
          className="h-full w-full"
          style={{ height: '100%', width: '100%' }}
          scrollWheelZoom
          zoomControl
          attributionControl
        >
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/">CARTO</a>'
        />

        {visiblePoints.map((p) => (
          <Marker
            key={p.id}
            position={p.coords}
            icon={makeIcon(p, selected === p.id)}
            eventHandlers={{ click: () => onSelect && onSelect(p) }}
            keyboard
          >
            <Tooltip direction="top" offset={[0, -12]}>
              <div className="font-medium">
                <span className="text-slate-500">{p.sub || 'ATCS KBB'}</span>
                <br />
                {p.label}
              </div>
            </Tooltip>
          </Marker>
        ))}

        <FitSelected selected={selected} points={points} />
        <MapSizeWatcher />
        </MapContainer>
      </div>

      {showLayerControl && (
        <div className="absolute left-3 top-3 z-[1000] flex max-w-[16rem] flex-col items-start gap-1.5">
          <button
            type="button"
            className="btn !px-2.5 !py-1.5 text-xs shadow-sm"
            onClick={() => setShowLayers((v) => !v)}
            aria-expanded={showLayers}
            aria-label="Toggle map layers"
          >
            <Layers className="h-3.5 w-3.5 text-blue-600" />
            <span className="hidden sm:inline">Layers</span>
            <span className="ml-0.5 rounded bg-slate-100 px-1.5 text-[10px] text-slate-500">{LAYER_TYPES.filter((l) => layers[l.id] !== false).length}</span>
          </button>
          {showLayers && (
            <div className="rounded-lg border border-gray-200 bg-white p-1.5 shadow-sm">
              {LAYER_TYPES.map((layer) => (
                <label
                  key={layer.id}
                  className="flex cursor-pointer items-center gap-2 rounded-md px-2 py-1 text-xs font-medium text-slate-600 hover:bg-gray-50"
                >
                  <input
                    type="checkbox"
                    className="h-3.5 w-3.5 accent-blue-600"
                    checked={layers[layer.id] !== false}
                    onChange={() => onToggleLayer && onToggleLayer(layer.id)}
                  />
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: layer.color }} aria-hidden="true" />
                  {layer.label}
                  <span className="ml-auto font-mono text-[10px] text-slate-400">{countsByKind[KIND_BY_LAYER[layer.id] || layer.id] || 0}</span>
                </label>
              ))}
            </div>
          )}
        </div>
      )}

      {showLegend && (
        <div className="pointer-events-none absolute bottom-3 left-3 z-[1000] flex flex-wrap items-center gap-3 rounded-md border border-gray-200 bg-white/95 px-3 py-2 font-mono text-[9px] tracking-wider text-slate-500 shadow-sm">
          <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-emerald-500" />CAM</span>
          <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-amber-500" />PADAT</span>
          <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-rose-500" />MACET</span>
          <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-slate-300" />OFF</span>
          <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-rose-500" />INSIDEN</span>
        </div>
      )}

      {overlay && <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[1000]">{overlay}</div>}
    </div>
  )
}

export function MapDetailCard({ point, onClose, onOpenCamera, onOpenIncident }) {
  if (!point) return null
  const isCamera = point.kind === 'camera'
  const isIncident = point.kind === 'incident'
  return (
    <div className="pointer-events-auto absolute left-3 top-3 z-[1000] w-72 rounded-lg border border-gray-200 bg-white p-3 shadow-md">
      <div className="flex items-start gap-2">
        <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-blue-50 text-blue-600">
          <MapPin className="h-3.5 w-3.5" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-mono text-[9px] uppercase tracking-widest text-slate-400">
            {isCamera ? 'CCTV CAMERA' : isIncident ? 'INSIDEN' : 'KEMACETAN'}
          </p>
          <p className="text-sm font-semibold text-slate-800">{point.label}</p>
          {point.sub && <p className="truncate text-[11px] text-slate-500">{point.sub}</p>}
        </div>
        <button type="button" onClick={onClose} className="btn btn--ghost !px-1.5 !py-0.5 text-slate-400" aria-label="Close">
          ×
        </button>
      </div>
      <div className="mt-2 grid grid-cols-2 gap-1.5 border-t border-gray-100 pt-2 font-mono text-[10px]">
        <span className="text-slate-400">LAT</span><span className="text-slate-700 tabular-nums">{point.coords[0].toFixed(5)}</span>
        <span className="text-slate-400">LON</span><span className="text-slate-700 tabular-nums">{point.coords[1].toFixed(5)}</span>
      </div>
      {isCamera && (
        <div className="mt-2 flex flex-wrap gap-1.5 font-mono text-[10px]">
          <span className={'rounded-full border px-2 py-0.5 ' + (point.offline ? 'border-slate-200 bg-slate-100 text-slate-500' : 'border-emerald-200 bg-emerald-50 text-emerald-700')}>
            {point.offline ? 'OFFLINE' : 'ONLINE'}
          </span>
          {!point.offline && (
            <span className={'rounded-full border px-2 py-0.5 ' + (point.congestion === 'heavy' ? 'border-rose-200 bg-rose-50 text-rose-600' : point.congestion === 'moderate' ? 'border-amber-200 bg-amber-50 text-amber-600' : 'border-emerald-200 bg-emerald-50 text-emerald-700')}>
              {point.congestion}
            </span>
          )}
        </div>
      )}
      <div className="mt-2 flex gap-2">
        {isCamera && (
          <button type="button" className="btn btn--primary flex-1 !py-1 text-[11px]" onClick={() => onOpenCamera && onOpenCamera(point.cameraId)}>
            <MonitorPlay className="h-3 w-3" /> Live
          </button>
        )}
        {isIncident && (
          <button type="button" className="btn btn--primary flex-1 !py-1 text-[11px]" onClick={() => onOpenIncident && onOpenIncident(point.id)}>
            <ShieldAlert className="h-3 w-3" /> Insiden
          </button>
        )}
        {!isCamera && !isIncident && onOpenCamera && (
          <button type="button" className="btn btn--primary flex-1 !py-1 text-[11px]" onClick={() => onOpenCamera && onOpenCamera()}>
            Buka Live
          </button>
        )}
      </div>
    </div>
  )
}