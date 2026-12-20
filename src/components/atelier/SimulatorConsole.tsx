import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import {
  AlertTriangle,
  Ambulance,
  ArrowRight,
  CheckCircle2,
  Cpu,
  RotateCcw,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Sun,
  Thermometer,
  Users,
  Zap,
} from 'lucide-react'

/* ----------------------------------------------------------
 * 01 · CaseEase — Interactive Case Lifecycle Sandbox
 * ---------------------------------------------------------- */
const CASE_STAGES = [
  'FIR Intake',
  'Validation',
  'Investigation',
  'Role Handoff',
  'Docket Prep',
  'Citizen Notice',
  'Audit Sealed',
]

function CaseEaseConsole() {
  const cases = [
    { id: 'FIR-2025-0412', title: 'Property Boundary Dispute', office: 'Pune East Station' },
    { id: 'FIR-2025-0488', title: 'Online Payment Fraud Report', office: 'Cyber Cell Desk' },
    { id: 'FIR-2025-0501', title: 'Commercial Lease Breach', office: 'Civil Registry II' },
  ]
  const [selected, setSelected] = useState(0)
  const [stageIdx, setStageIdx] = useState(2)
  const [flagged, setFlagged] = useState(false)
  const [logs, setLogs] = useState<Array<{ time: string; msg: string; kind: 'ok' | 'warn' }>>([
    { time: '10:04:12', msg: 'Digital FIR intake validated & hashed.', kind: 'ok' },
    { time: '10:18:45', msg: 'Jurisdiction assigned to investigating desk.', kind: 'ok' },
  ])

  const stamp = () =>
    new Date().toLocaleTimeString('en-IN', {
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    })

  const advance = () => {
    if (stageIdx >= CASE_STAGES.length - 1) return
    const next = stageIdx + 1
    setStageIdx(next)
    setFlagged(false)
    setLogs((prev) => [
      { time: stamp(), msg: `Transitioned to ${CASE_STAGES[next]} · ledger signed.`, kind: 'ok' },
      ...prev.slice(0, 4),
    ])
  }

  const flagDoc = () => {
    setFlagged(true)
    setLogs((prev) => [
      {
        time: stamp(),
        msg: `SLA notice triggered at ${CASE_STAGES[stageIdx]} — missing attachment.`,
        kind: 'warn',
      },
      ...prev.slice(0, 4),
    ])
  }

  const resetCase = () => {
    setStageIdx(0)
    setFlagged(false)
    setLogs([{ time: stamp(), msg: `New case session opened for ${cases[selected].id}.`, kind: 'ok' }])
  }

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <div className="mb-4 flex flex-wrap gap-2">
          {cases.map((c, idx) => (
            <button
              key={c.id}
              type="button"
              onClick={() => {
                setSelected(idx)
                setStageIdx(1)
                setFlagged(false)
              }}
              className={`rounded-full border px-3 py-1.5 font-mono-tech text-[10px] tracking-[0.08em] transition-colors ${
                selected === idx
                  ? 'border-[#B9F36B] bg-[#B9F36B] text-[#10110F] font-semibold'
                  : 'border-[#EAE9E2]/14 bg-[#10110F] text-[#A5A59D] hover:text-[#EAE9E2]'
              }`}
            >
              {c.id}
            </button>
          ))}
        </div>

        <div className="rounded-lg border border-[#EAE9E2]/10 bg-[#10110F] p-5">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <div className="font-mono-tech text-[10px] tracking-[0.16em] text-[#B9F36B] uppercase">
                {cases[selected].office}
              </div>
              <h3 className="mt-1 font-display text-xl font-semibold text-[#EAE9E2]">
                {cases[selected].title}
              </h3>
            </div>
            <span
              className={`rounded-full border px-2.5 py-1 font-mono-tech text-[9.5px] tracking-[0.14em] uppercase ${
                flagged
                  ? 'border-amber-400/50 bg-amber-400/10 text-amber-300'
                  : 'border-[#B9F36B]/40 bg-[#B9F36B]/10 text-[#B9F36B]'
              }`}
            >
              {flagged ? 'Needs Doc' : CASE_STAGES[stageIdx]}
            </span>
          </div>

          {/* Interactive Lifecycle Progress Nodes */}
          <div className="mt-6 grid grid-cols-7 gap-1.5">
            {CASE_STAGES.map((label, i) => {
              const done = i < stageIdx
              const current = i === stageIdx
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => {
                    setStageIdx(i)
                    setFlagged(false)
                  }}
                  title={label}
                  className="group flex flex-col items-start gap-2 text-left"
                >
                  <span
                    className={`h-2 w-full rounded-full transition-colors ${
                      current
                        ? flagged
                          ? 'bg-amber-400'
                          : 'bg-[#B9F36B]'
                        : done
                          ? 'bg-[#B9F36B]/45'
                          : 'bg-[#EAE9E2]/10'
                    }`}
                  />
                  <span className="hidden truncate font-mono-tech text-[8.5px] text-[#A5A59D] sm:block">
                    0{i + 1}
                  </span>
                </button>
              )
            })}
          </div>

          <div className="mt-6 flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={advance}
              disabled={stageIdx >= CASE_STAGES.length - 1}
              className="inline-flex items-center gap-2 rounded-full bg-[#B9F36B] px-4 py-2 font-mono-tech text-[10.5px] font-semibold tracking-[0.12em] text-[#10110F] uppercase transition-colors hover:bg-[#EAE9E2] disabled:opacity-40"
            >
              <span>Advance Stage</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={flagDoc}
              className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 px-4 py-2 font-mono-tech text-[10.5px] tracking-[0.12em] text-amber-300 uppercase transition-colors hover:bg-amber-400/10"
            >
              <AlertTriangle className="h-3.5 w-3.5" />
              Flag Missing Doc
            </button>
            <button
              type="button"
              onClick={resetCase}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#EAE9E2]/16 px-3.5 py-2 font-mono-tech text-[10.5px] tracking-[0.12em] text-[#A5A59D] uppercase hover:text-[#EAE9E2]"
            >
              <RotateCcw className="h-3 w-3" />
              Reset
            </button>
          </div>
        </div>
      </div>

      {/* Immutable Citizen Audit Log */}
      <div className="flex flex-col rounded-lg border border-[#EAE9E2]/10 bg-[#10110F] p-5 lg:col-span-5">
        <div className="mb-3 flex items-center justify-between font-mono-tech text-[10px] tracking-[0.18em] text-[#A5A59D] uppercase">
          <span className="flex items-center gap-2">
            <ShieldCheck className="h-3.5 w-3.5 text-[#B9F36B]" />
            Audit Log
          </span>
          <span>Live Feed</span>
        </div>
        <div className="space-y-2.5">
          {logs.map((entry, idx) => (
            <motion.div
              key={`${entry.time}-${idx}`}
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-start gap-2.5 border-b border-[#EAE9E2]/8 pb-2.5 text-xs last:border-b-0"
            >
              <span className="shrink-0 font-mono-tech text-[10px] text-[#A5A59D]">{entry.time}</span>
              <span className={entry.kind === 'warn' ? 'text-amber-300' : 'text-[#EAE9E2]/85'}>
                {entry.msg}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ----------------------------------------------------------
 * 02 · City Flow Command — Live Emergency Corridor Control
 * ---------------------------------------------------------- */
function CityFlowConsole() {
  const [emergency, setEmergency] = useState(false)
  const [rushHour, setRushHour] = useState(false)

  const avgDelay = emergency ? 19 : rushHour ? 64 : 34
  const throughput = emergency ? 960 : rushHour ? 680 : 842

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="rounded-lg border border-[#EAE9E2]/10 bg-[#10110F] p-4 lg:col-span-8">
        <svg viewBox="0 0 600 220" className="h-[220px] w-full" aria-label="Traffic corridor simulation">
          {/* Grid streets */}
          {[55, 110, 165].map((y) => (
            <line key={y} x1="20" y1={y} x2="580" y2={y} stroke="rgba(234,233,226,0.12)" strokeWidth="2" />
          ))}
          {[120, 240, 360, 480].map((x) => (
            <line key={x} x1={x} y1="15" x2={x} y2="205" stroke="rgba(234,233,226,0.12)" strokeWidth="2" />
          ))}

          {/* Priority green corridor wave */}
          {emergency && (
            <motion.path
              d="M 20 110 L 580 110"
              stroke="#B9F36B"
              strokeWidth="4"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.7 }}
            />
          )}

          {/* Intersections */}
          {[120, 240, 360, 480].map((x, idx) => {
            const color = emergency ? '#B9F36B' : rushHour && idx % 2 === 1 ? '#f59e0b' : '#EAE9E2'
            return (
              <g key={x}>
                <circle cx={x} cy={110} r={emergency ? 10 : 7} fill="#10110F" stroke={color} strokeWidth="2.5" />
                <text
                  x={x}
                  y={90}
                  textAnchor="middle"
                  fill="#A5A59D"
                  fontSize="9"
                  fontFamily="monospace"
                >
                  J{idx + 1}
                </text>
              </g>
            )
          })}

          {/* Moving ambulance / signal dot */}
          <motion.circle
            cy={110}
            r={emergency ? 5.5 : 4}
            fill={emergency ? '#B9F36B' : '#EAE9E2'}
            animate={{ cx: [30, 570] }}
            transition={{
              duration: emergency ? 2.2 : rushHour ? 7 : 4.2,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        </svg>
      </div>

      <div className="flex flex-col justify-between gap-4 rounded-lg border border-[#EAE9E2]/10 bg-[#10110F] p-5 lg:col-span-4">
        <div className="space-y-3">
          <button
            type="button"
            onClick={() => setEmergency((v) => !v)}
            className={`flex w-full items-center justify-between rounded-lg border px-4 py-3 font-mono-tech text-[11px] tracking-[0.1em] uppercase transition-colors ${
              emergency
                ? 'border-[#B9F36B] bg-[#B9F36B] text-[#10110F] font-semibold'
                : 'border-[#EAE9E2]/14 bg-[#191B18] text-[#EAE9E2] hover:border-[#B9F36B]/50'
            }`}
          >
            <span className="flex items-center gap-2">
              <Ambulance className="h-4 w-4" />
              Emergency Corridor
            </span>
            <span>{emergency ? 'ON' : 'OFF'}</span>
          </button>

          <button
            type="button"
            onClick={() => setRushHour((v) => !v)}
            className={`flex w-full items-center justify-between rounded-lg border px-4 py-3 font-mono-tech text-[11px] tracking-[0.1em] uppercase transition-colors ${
              rushHour
                ? 'border-amber-400/60 bg-amber-400/15 text-amber-300'
                : 'border-[#EAE9E2]/14 bg-[#191B18] text-[#EAE9E2] hover:border-[#EAE9E2]/40'
            }`}
          >
            <span className="flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4" />
              Peak Surge Load
            </span>
            <span>{rushHour ? 'HIGH' : 'BASE'}</span>
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3 border-t border-[#EAE9E2]/10 pt-4">
          <div>
            <div className="font-mono-tech text-[9px] tracking-[0.16em] text-[#A5A59D] uppercase">
              Avg Delay
            </div>
            <div className="mt-1 font-display text-2xl font-semibold text-[#EAE9E2]">{avgDelay}s</div>
          </div>
          <div>
            <div className="font-mono-tech text-[9px] tracking-[0.16em] text-[#A5A59D] uppercase">
              Flow / min
            </div>
            <div className="mt-1 font-display text-2xl font-semibold text-[#B9F36B]">
              {throughput}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ----------------------------------------------------------
 * 03 · QuantCore AI — Interactive Backtest Strategy Lab
 * ---------------------------------------------------------- */
function QuantCoreConsole() {
  const [capital, setCapital] = useState(250000)
  const [rsiLimit, setRsiLimit] = useState(32)
  const [maWindow, setMaWindow] = useState(20)

  const curve = useMemo(() => {
    const pts: number[] = []
    let value = capital
    for (let i = 0; i < 28; i++) {
      const momentum = Math.sin(i * 0.48 + maWindow * 0.1) * 0.028
      const bias = (40 - rsiLimit) * 0.0007
      value = Math.max(capital * 0.72, value * (1 + momentum + bias + 0.004))
      pts.push(value)
    }
    return pts
  }, [capital, rsiLimit, maWindow])

  const min = Math.min(...curve)
  const max = Math.max(...curve)
  const endVal = Math.round(curve[curve.length - 1])
  const roi = (((endVal - capital) / capital) * 100).toFixed(1)

  const polyline = curve
    .map((v, i) => {
      const x = (i / (curve.length - 1)) * 560 + 20
      const y = 180 - ((v - min) / Math.max(1, max - min)) * 140
      return `${x},${y}`
    })
    .join(' ')

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="rounded-lg border border-[#EAE9E2]/10 bg-[#10110F] p-5 lg:col-span-8">
        <div className="mb-3 flex items-center justify-between font-mono-tech text-[10px] tracking-[0.16em] text-[#A5A59D] uppercase">
          <span>Simulated Equity Curve</span>
          <span className="text-[#B9F36B]">
            {Number(roi) >= 0 ? `+${roi}%` : `${roi}%`} · ₹{endVal.toLocaleString('en-IN')}
          </span>
        </div>
        <svg viewBox="0 0 600 200" className="h-[200px] w-full">
          <line x1="20" y1="180" x2="580" y2="180" stroke="rgba(234,233,226,0.12)" />
          <line x1="20" y1="110" x2="580" y2="110" stroke="rgba(234,233,226,0.06)" strokeDasharray="4 4" />
          <polyline fill="none" stroke="#B9F36B" strokeWidth="2.5" points={polyline} />
        </svg>
      </div>

      <div className="flex flex-col justify-center gap-5 rounded-lg border border-[#EAE9E2]/10 bg-[#10110F] p-5 lg:col-span-4">
        <label className="flex flex-col gap-1.5 font-mono-tech text-[10px] tracking-[0.14em] text-[#A5A59D] uppercase">
          <span>Capital: ₹{capital.toLocaleString('en-IN')}</span>
          <input
            type="range"
            min="100000"
            max="1000000"
            step="50000"
            value={capital}
            onChange={(e) => setCapital(Number(e.target.value))}
            className="accent-[#B9F36B]"
          />
        </label>
        <label className="flex flex-col gap-1.5 font-mono-tech text-[10px] tracking-[0.14em] text-[#A5A59D] uppercase">
          <span>RSI Entry: {rsiLimit}</span>
          <input
            type="range"
            min="20"
            max="45"
            step="1"
            value={rsiLimit}
            onChange={(e) => setRsiLimit(Number(e.target.value))}
            className="accent-[#B9F36B]"
          />
        </label>
        <label className="flex flex-col gap-1.5 font-mono-tech text-[10px] tracking-[0.14em] text-[#A5A59D] uppercase">
          <span>MA Window: {maWindow}d</span>
          <input
            type="range"
            min="7"
            max="50"
            step="1"
            value={maWindow}
            onChange={(e) => setMaWindow(Number(e.target.value))}
            className="accent-[#B9F36B]"
          />
        </label>
      </div>
    </div>
  )
}

/* ----------------------------------------------------------
 * 04 · Senate AI — Live Multi-Agent Debate Room
 * ---------------------------------------------------------- */
const DILEMMAS = [
  {
    q: 'Launch a freemium tier before Series A?',
    memo: 'Ship a capped usage-based free tier with clear enterprise upgrade gates to accelerate adoption while protecting gross margin.',
    votes: [
      { role: 'Legal', vote: 'Approve', note: 'Add clear fair-use SLA boundaries.' },
      { role: 'Finance', vote: 'Conditional', note: 'Cap inference budget per free org.' },
      { role: 'Marketing', vote: 'Approve', note: 'Strong bottom-up funnel driver.' },
      { role: 'CEO Arbiter', vote: 'Consensus', note: 'Proceed with 30-day telemetry check.' },
    ],
  },
  {
    q: 'Hire first sales lead or infra engineer?',
    memo: 'Prioritize an infra engineer first to stabilize RAG latency and reliability, then onboard sales with repeatable case-study demos.',
    votes: [
      { role: 'Operations', vote: 'Approve', note: 'Reduces incident load before scale.' },
      { role: 'Hiring', vote: 'Conditional', note: 'Target full-stack AI generalist.' },
      { role: 'Finance', vote: 'Approve', note: 'Extends runway via lower churn.' },
      { role: 'CEO Arbiter', vote: 'Consensus', note: 'Ship reliability first, sell second.' },
    ],
  },
]

function SenateConsole() {
  const [idx, setIdx] = useState(0)
  const active = DILEMMAS[idx]

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {DILEMMAS.map((d, i) => (
          <button
            key={d.q}
            type="button"
            onClick={() => setIdx(i)}
            className={`rounded-full border px-3.5 py-2 font-mono-tech text-[10.5px] transition-colors ${
              idx === i
                ? 'border-[#B9F36B] bg-[#B9F36B] text-[#10110F] font-semibold'
                : 'border-[#EAE9E2]/14 bg-[#10110F] text-[#A5A59D] hover:text-[#EAE9E2]'
            }`}
          >
            {d.q}
          </button>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {active.votes.map((v) => (
          <div key={v.role} className="rounded-lg border border-[#EAE9E2]/10 bg-[#10110F] p-4">
            <div className="flex items-center justify-between">
              <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[#A5A59D] uppercase">
                {v.role}
              </span>
              <CheckCircle2 className="h-3.5 w-3.5 text-[#B9F36B]" />
            </div>
            <div className="mt-2 font-display text-base font-semibold text-[#EAE9E2]">{v.vote}</div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#A5A59D]">{v.note}</p>
          </div>
        ))}
      </div>

      <div className="flex items-start gap-3 rounded-lg border border-[#B9F36B]/30 bg-[#B9F36B]/[0.06] p-4">
        <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#B9F36B]" />
        <p className="text-sm text-[#EAE9E2]/90">
          <strong className="font-mono-tech text-[10.5px] tracking-[0.14em] text-[#B9F36B] uppercase mr-2">
            Synthesized Plan:
          </strong>
          {active.memo}
        </p>
      </div>
    </div>
  )
}

/* ----------------------------------------------------------
 * 05 · Reducing Power Consumption — Room Automation Panel
 * ---------------------------------------------------------- */
function PowerConsole() {
  const [lux, setLux] = useState(640)
  const [temp, setTemp] = useState(26)
  const [occupied, setOccupied] = useState(true)

  const lightingLoad = !occupied ? 0 : lux > 700 ? 15 : lux > 450 ? 45 : 85
  const hvacLoad = !occupied ? 10 : temp > 29 ? 90 : temp > 25 ? 55 : 25
  const totalDraw = Math.round((lightingLoad * 0.4 + hvacLoad * 0.6))
  const savedPct = Math.max(0, 100 - totalDraw)

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="space-y-5 rounded-lg border border-[#EAE9E2]/10 bg-[#10110F] p-5 lg:col-span-6">
        <label className="flex flex-col gap-2 font-mono-tech text-[10.5px] tracking-[0.14em] text-[#A5A59D] uppercase">
          <span className="flex items-center justify-between">
            <span className="flex items-center gap-2"><Sun className="h-3.5 w-3.5 text-[#B9F36B]" /> Ambient Lux</span>
            <span className="text-[#EAE9E2]">{lux} lx</span>
          </span>
          <input type="range" min="100" max="1000" value={lux} onChange={(e) => setLux(Number(e.target.value))} className="accent-[#B9F36B]" />
        </label>

        <label className="flex flex-col gap-2 font-mono-tech text-[10.5px] tracking-[0.14em] text-[#A5A59D] uppercase">
          <span className="flex items-center justify-between">
            <span className="flex items-center gap-2"><Thermometer className="h-3.5 w-3.5 text-[#B9F36B]" /> Room Temp</span>
            <span className="text-[#EAE9E2]">{temp}°C</span>
          </span>
          <input type="range" min="18" max="36" value={temp} onChange={(e) => setTemp(Number(e.target.value))} className="accent-[#B9F36B]" />
        </label>

        <button
          type="button"
          onClick={() => setOccupied((v) => !v)}
          className={`flex w-full items-center justify-between rounded-lg border px-4 py-3 font-mono-tech text-[11px] tracking-[0.12em] uppercase transition-colors ${
            occupied
              ? 'border-[#B9F36B]/50 bg-[#B9F36B]/10 text-[#B9F36B]'
              : 'border-[#EAE9E2]/14 bg-[#191B18] text-[#A5A59D]'
          }`}
        >
          <span className="flex items-center gap-2"><Users className="h-4 w-4" /> Room Occupancy</span>
          <span>{occupied ? 'Occupied' : 'Empty · Eco Standby'}</span>
        </button>
      </div>

      <div className="grid grid-cols-3 gap-3 lg:col-span-6">
        <div className="flex flex-col justify-between rounded-lg border border-[#EAE9E2]/10 bg-[#10110F] p-5">
          <Zap className="h-4 w-4 text-[#B9F36B]" />
          <div>
            <div className="font-mono-tech text-[9.5px] tracking-[0.14em] text-[#A5A59D] uppercase">Light Relay</div>
            <div className="mt-1 font-display text-3xl font-semibold text-[#EAE9E2]">{lightingLoad}%</div>
          </div>
        </div>
        <div className="flex flex-col justify-between rounded-lg border border-[#EAE9E2]/10 bg-[#10110F] p-5">
          <Cpu className="h-4 w-4 text-[#B9F36B]" />
          <div>
            <div className="font-mono-tech text-[9.5px] tracking-[0.14em] text-[#A5A59D] uppercase">HVAC Duty</div>
            <div className="mt-1 font-display text-3xl font-semibold text-[#EAE9E2]">{hvacLoad}%</div>
          </div>
        </div>
        <div className="flex flex-col justify-between rounded-lg border border-[#B9F36B]/40 bg-[#B9F36B]/10 p-5">
          <Sparkles className="h-4 w-4 text-[#B9F36B]" />
          <div>
            <div className="font-mono-tech text-[9.5px] tracking-[0.14em] text-[#B9F36B] uppercase">Est. Saved</div>
            <div className="mt-1 font-display text-3xl font-semibold text-[#B9F36B]">{savedPct}%</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export function SimulatorConsole({ slug }: { slug: string }) {
  const titleMap: Record<string, string> = {
    caseease: 'Interactive Case Lifecycle Sandbox',
    'city-flow-command': 'Live Corridor & Emergency Signal Deck',
    'quantcore-ai': 'Interactive Strategy Backtest Lab',
    'senate-ai': 'Live Multi-Agent Debate Room',
    'reducing-power-consumption': 'Interactive Room Sensor Automation Panel',
  }

  return (
    <div className="rounded-xl border border-[#EAE9E2]/14 bg-[#191B18]/85 p-5 shadow-[0_24px_80px_rgba(0,0,0,0.4)] backdrop-blur-sm sm:p-7">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-[#EAE9E2]/10 pb-4">
        <div className="flex items-center gap-2.5">
          <span className="eyebrow-dot animate-slow-pulse" />
          <span className="font-mono-tech text-[11px] tracking-[0.18em] text-[#EAE9E2] uppercase">
            {titleMap[slug] ?? 'Interactive Sandbox'}
          </span>
        </div>
        <span className="rounded-full border border-[#EAE9E2]/12 bg-[#10110F] px-3 py-1 font-mono-tech text-[9.5px] tracking-[0.14em] text-[#A5A59D] uppercase">
          Client-Side Demo
        </span>
      </div>

      {slug === 'caseease' && <CaseEaseConsole />}
      {slug === 'city-flow-command' && <CityFlowConsole />}
      {slug === 'quantcore-ai' && <QuantCoreConsole />}
      {slug === 'senate-ai' && <SenateConsole />}
      {slug === 'reducing-power-consumption' && <PowerConsole />}
    </div>
  )
}
