export const TONE_BOX = {
  car: 'border-blue-400/70 bg-blue-400/10 text-blue-600',
  motorcycle: 'border-violet-400/70 bg-violet-400/10 text-violet-600',
  truck: 'border-amber-400/80 bg-amber-400/10 text-amber-600',
  bus: 'border-emerald-400/70 bg-emerald-400/10 text-emerald-700',
  sky: 'border-sky-400/70 bg-sky-400/10 text-sky-600',
  emerald: 'border-emerald-400/70 bg-emerald-400/10 text-emerald-700',
  rose: 'border-rose-400/80 bg-rose-400/10 text-rose-600',
  violet: 'border-violet-400/70 bg-violet-400/10 text-violet-600',
  amber: 'border-amber-400/80 bg-amber-400/10 text-amber-600',
}

export function boxTone(o) {
  return TONE_BOX[o.type] || TONE_BOX[o.tone] || TONE_BOX.sky
}