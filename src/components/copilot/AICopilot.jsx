import { useMemo, useState } from 'react'
import { Bot, Send, Sparkles } from 'lucide-react'
import { CAMERAS, CROWD_ZONES, INCIDENTS, TRAFFIC_CORRIDORS } from '../../data/mock'

const SUGGESTIONS = [
  'Which intersection is the most congested?',
  'Show all active incidents.',
  'How many cameras are offline?',
  'Drone status on Lembang Ridge',
]

function answerFor(raw) {
  const q = raw.toLowerCase()
  const mostCongested = TRAFFIC_CORRIDORS.slice().sort((a, b) => b.ci - a.ci)[0]
  const active = INCIDENTS.filter((i) => i.status !== 'RESOLVED')
  const offline = CAMERAS.filter((c) => c.status === 'offline')
  const busiestCrowd = CROWD_ZONES.slice().sort((a, b) => b.people - a.people)[0]

  if (q.includes('congest') || q.includes('macet') || q.includes('padat')) {
    return {
      text: mostCongested.name + ' currently has the highest Congestion Index (' + mostCongested.ci.toFixed(2) + ', LOS ' + mostCongested.los + '). Queue reaches approximately ' + mostCongested.queue + ' m with delay ' + mostCongested.delay + ' s. Recommended: extend green time and reroute via alternate corridor.',
      intent: 'TRAFFIC',
    }
  }
  if (q.includes('incident') || q.includes('accident') || q.includes('kecelakaan') || q.includes('anomaly')) {
    const lines = active.map((i) => i.id + ' · ' + i.type + ' (' + i.severity + ') · ' + i.location + ' · ' + i.status).join('\n')
    return { text: 'Active incidents (' + active.length + '):\n' + lines, intent: 'INCIDENTS' }
  }
  if (q.includes('offline') || q.includes('camera') || q.includes('kamera') || q.includes('signal')) {
    const lines = offline.length
      ? offline.map((c) => c.id + ' · ' + c.name + ' · offline for 2h+').join('\n')
      : 'All camera nodes are reporting in. Camera network at 98.6% availability.'
    return { text: lines, intent: 'CAMERAS' }
  }
  if (q.includes('drone') || q.includes('sensor') || q.includes('iot') || q.includes('device')) {
    return { text: 'Patrol drone DRN-02 is airborne over Lembang Ridge (battery 44%, telemetry nominal). 1 flood sensor (FL-02) is in WATCH state at Cidurian Culvert. 12 drone assets and 896 municipal IoT nodes are reporting.', intent: 'IOT' }
  }
  if (q.includes('crowd') || q.includes('keramaian')) {
    return { text: busiestCrowd.name + ' holds the highest crowd at ' + busiestCrowd.people.toLocaleString() + ' people (level ' + busiestCrowd.level + '). Loitering tags: ' + busiestCrowd.loitering + '. Re-identification events: ' + busiestCrowd.reid + '.', intent: 'CROWD' }
  }
  if (q.includes('traffic') || q.includes('lalu')) {
    return { text: 'City-wide volume is 84,210 vehicles today; average speed 42 km/h. Soekarno-Hatta carries the heaviest load at CI 2.7. Peak hour observed at 17:00.', intent: 'TRAFFIC' }
  }
  return { text: 'Task received. I can query traffic, incidents, cameras, crowd, sensors, system health, and historical reports. Try: "Which intersection is the most congested?"', intent: 'GENERAL' }
}

function toTextBlocks(text) {
  return text.split('\n').filter((l) => l.trim().length)
}

export default function AICopilot({ className = '' }) {
  const [messages, setMessages] = useState(() => [
    { id: 1, role: 'system', text: 'Operator first-line assistant. Accessing live city intelligence feed...' },
  ])
  const [input, setInput] = useState('')
  const pending = useMemo(() => messages.some((m) => m.pending), [messages])

  function ask(text) {
    const cleaned = text.trim()
    if (!cleaned || cleaned.length < 2) return
    setMessages((prev) => [
      ...prev,
      { id: Date.now(), role: 'user', text: cleaned },
      { id: Date.now() + 1, role: 'ai', text: 'Querying telemetry...', intent: 'LOADING', pending: true },
    ])
    setTimeout(() => {
      const res = answerFor(cleaned)
      setMessages((prev) =>
        prev.map((m) => (m.pending ? { id: m.id, role: 'ai', text: res.text, intent: res.intent } : m))
      )
    }, 500)
  }

  function onSubmit(e) {
    e.preventDefault()
    ask(input)
    setInput('')
  }

  return (
    <section className={'panel flex h-full min-h-0 flex-col ' + className} aria-label='AI Copilot'>
      <header className='panel-header'>
        <span className='flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-violet-50 text-violet-600'>
          <Bot className='h-4 w-4' />
        </span>
        <div className='min-w-0'>
          <h2 className='panel-title'>Omni-AI Copilot</h2>
          <p className='panel-subtitle'>Operator intelligence · query live city</p>
        </div>
        <span className='ml-auto rounded-full border border-violet-200 bg-violet-50 px-2 py-0.5 font-mono text-[10px] tracking-widest text-violet-600'>ONLINE</span>
      </header>

      <div className='flex min-h-0 flex-1 flex-col'>
        <div className='flex-1 space-y-3 overflow-y-auto p-4'>
          {messages.map((m) => (
            <div key={m.id} className={'flex ' + (m.role === 'user' ? 'justify-end' : 'justify-start')}>
              <div
                className={
                  'max-w-[88%] rounded-lg px-3 py-2 text-sm leading-relaxed ' +
                  (m.role === 'user' ? 'bg-blue-600 text-white' : m.role === 'system' ? 'border border-gray-100 bg-gray-50 text-slate-500' : 'bg-gray-100 text-slate-800')
                }
              >
                <p className={
                  'mb-0.5 font-mono text-[9px] uppercase tracking-widest ' +
                  (m.role === 'user' ? 'text-blue-200' : m.role === 'system' ? 'text-slate-400' : 'text-slate-400')
                }>
                  {m.role === 'user' ? 'OPERATOR' : m.role === 'system' ? 'OMNI-INTEL' : m.intent && m.intent !== 'LOADING' ? m.intent : 'OMNI-AI'}
                </p>
                {toTextBlocks(m.text).map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className='border-t border-gray-100 p-3'>
          <div className='mb-2 flex flex-wrap gap-1.5'>
            {SUGGESTIONS.map((s) => (
              <button key={s} type='button' onClick={() => ask(s)} className='flex items-center gap-1 rounded-full border border-gray-200 bg-white px-2 py-1 text-[11px] text-slate-500 hover:border-blue-300 hover:text-blue-600'>
                <Sparkles className='h-3 w-3 text-violet-400' /> {s}
              </button>
            ))}
          </div>
          <form onSubmit={onSubmit} className='flex gap-2'>
            <input
              type='text'
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder='Ask the city: congestion, incidents, cameras, sensors...'
              className='input-command flex-1'
            />
            <button
              type='submit'
              aria-label='Send command'
              className='btn btn--primary !px-3 disabled:opacity-40'
              disabled={!input.trim() || pending}
            >
              <Send className='h-4 w-4' />
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
