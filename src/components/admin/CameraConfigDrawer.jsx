import { useEffect, useState } from 'react'
import { Camera, MonitorPlay, Save, X } from 'lucide-react'
import AiModuleToggles from '../vision/AiModuleToggles'

export default function CameraConfigDrawer({ camera, onClose, onSave, onNavigate }) {
  const [draft, setDraft] = useState(() => ({ ...camera, modules: { ...camera.modules } }))

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  useEffect(() => {
    setDraft({ ...camera, modules: { ...camera.modules } })
  }, [camera.id]) // eslint-disable-line react-hooks/exhaustive-deps

  const set = (patch) => setDraft((prev) => ({ ...prev, ...patch }))

  return (
    <div className="fixed inset-0 z-[2000] flex items-start justify-end bg-slate-900/40 p-0 sm:p-4" role="dialog" aria-modal="true" aria-label={'Konfigurasi ' + camera.id} onClick={onClose}>
      <aside
        className="h-full w-full overflow-y-auto border-l border-gray-200 bg-white p-5 shadow-2xl sm:h-auto sm:max-h-[92vh] sm:w-[26rem] sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
              <Camera className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-base font-bold text-slate-900">{camera.id} · {camera.name}</h2>
              <p className="font-mono text-[10px] tracking-widest text-slate-400">{camera.road} · {camera.district}</p>
            </div>
          </div>
          <button type="button" onClick={onClose} className="btn btn--ghost !px-2 !py-1" aria-label="Tutup konfigurasi">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className={'rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-widest ' + (camera.status === 'offline' ? 'border-slate-200 bg-slate-100 text-slate-500' : 'border-emerald-200 bg-emerald-50 text-emerald-700')}>
            {camera.status.toUpperCase()}
          </span>
          <span className="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 font-mono text-[10px] tracking-widest text-blue-700">
            TIER {camera.tier.toUpperCase()}
          </span>
          <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-mono text-[10px] tracking-widest text-slate-500">
            {camera.fps} FPS
          </span>
        </div>

        <div className="mt-5 space-y-4">
          <div>
            <p className="metric-label mb-1.5">Arah Jalan (Road Direction)</p>
            <select
              value={draft.direction}
              onChange={(e) => set({ direction: e.target.value })}
              className="input-command"
              aria-label="Arah jalan"
            >
              <option>Dua arah</option>
              <option>Satu arah Utara–Selatan</option>
              <option>Satu arah Selatan–Utara</option>
              <option>Satu arah Barat–Timur</option>
              <option>Satu arah Timur–Barat</option>
            </select>
          </div>

          <div>
            <div className="mb-1 flex items-center justify-between">
              <p className="metric-label">Posisi Garis Hitung (Counting Line)</p>
              <span className="font-mono text-xs text-slate-700">{draft.countingLine?.position ?? 58}%</span>
            </div>
            <input
              type="range"
              min="20"
              max="90"
              value={draft.countingLine?.position ?? 58}
              onChange={(e) => set({ countingLine: { ...draft.countingLine, position: Number(e.target.value) } })}
              className="w-full accent-blue-600"
              aria-label="Posisi garis hitung"
            />
            <div className="mt-1.5 grid grid-cols-2 gap-2">
              <label className="block">
                <span className="metric-label">Lajur Masuk (IN)</span>
                <select
                  value={draft.countingLine?.laneIn ?? 2}
                  onChange={(e) => set({ countingLine: { ...draft.countingLine, laneIn: Number(e.target.value) } })}
                  className="input-command mt-1"
                  aria-label="Lajur masuk"
                >
                  <option value={1}>1</option>
                  <option value={2}>2</option>
                  <option value={3}>3</option>
                  <option value={4}>4</option>
                </select>
              </label>
              <label className="block">
                <span className="metric-label">Lajur Keluar (OUT)</span>
                <select
                  value={draft.countingLine?.laneOut ?? 2}
                  onChange={(e) => set({ countingLine: { ...draft.countingLine, laneOut: Number(e.target.value) } })}
                  className="input-command mt-1"
                  aria-label="Lajur keluar"
                >
                  <option value={1}>1</option>
                  <option value={2}>2</option>
                  <option value={3}>3</option>
                  <option value={4}>4</option>
                </select>
              </label>
            </div>
          </div>

          <div>
            <p className="metric-label mb-1.5">Modul AI per Kamera</p>
            <AiModuleToggles camera={draft} onChange={(id, value) => set({ modules: { ...draft.modules, [id]: value } })} />
          </div>
        </div>

        <div className="mt-6 flex gap-2">
          <button type="button" className="btn btn--primary flex-1" onClick={() => onSave && onSave(draft)}>
            <Save className="h-4 w-4" /> Simpan Konfigurasi
          </button>
          <button type="button" className="btn" onClick={() => { onClose(); if (onNavigate) onNavigate('live', { cameraId: camera.id }) }}>
            <MonitorPlay className="h-3.5 w-3.5 text-slate-400" /> Live
          </button>
        </div>
      </aside>
    </div>
  )
}