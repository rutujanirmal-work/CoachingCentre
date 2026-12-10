import { useEffect, useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from 'motion/react'
import {
  LuArrowRight,
  LuCheck,
  LuCheckCheck,
  LuChevronLeft,
  LuMic,
  LuPhone,
  LuPlus,
  LuUser,
  LuVideo,
  LuZap,
} from 'react-icons/lu'
import { EASE_LUXE } from '../../common/animations/variants'
import { SECTION_IDS } from '../../common/constants/siteInfo'
import { V1_DEMO, V1_DEMO_SCENARIOS } from '../constants/automationDemoContent'

// The story, in 7 beats. `node` = the workflow step that is running (5 = all done),
// `chat` = how many chat messages are on the phone.
const STEPS = [
  { node: 0, chat: 1 },
  { node: 1, chat: 1, typing: true },
  { node: 1, chat: 2 },
  { node: 2, chat: 3 },
  { node: 3, chat: 4 },
  { node: 4, chat: 6 },
  { node: 5, chat: 6 },
]
const LAST = STEPS.length - 1

// How long each beat stays on screen (ms)
const STEP_MS = { first: 1800, step: 1900, finale: 4500 }

// Where each node sits on the desktop canvas (centre, in % of the canvas)
const POS = [
  [16, 27],
  [50, 27],
  [84, 27],
  [66, 73],
  [34, 73],
]

const wirePath = ([x1, y1], [x2, y2]) =>
  y1 === y2
    ? `M ${x1} ${y1} L ${x2} ${y2}`
    : `M ${x1} ${y1} C ${x1} ${(y1 + y2) / 2 + 12}, ${x2} ${(y1 + y2) / 2 - 12}, ${x2} ${y2}`

function useIsDesktop() {
  const query = '(min-width: 1024px)'
  const [match, setMatch] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const onChange = () => setMatch(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  return match
}

const pop = {
  initial: { opacity: 0, scale: 0.85, y: 10 },
  animate: { opacity: 1, scale: 1, y: 0 },
  exit: { opacity: 0, scale: 0.9 },
}

/* ---------- Workflow canvas ---------- */

function NodeCard({ node, state, compact = false }) {
  const { Icon, app, title, color } = node
  const active = state === 'active'
  const done = state === 'done'
  return (
    <div
      className={`relative flex items-center gap-3 rounded-2xl border bg-night-900/95 p-3 backdrop-blur transition-all duration-500 ${
        active
          ? 'border-brand-400/70 shadow-[0_0_0_4px_rgb(43_169_230/0.15),0_18px_50px_-10px_rgb(43_169_230/0.55)]'
          : 'border-white/10 shadow-[0_12px_30px_-12px_rgb(0_0_0/0.6)]'
      } ${compact ? '' : '@3xl:p-4'}`}
    >
      <span
        className="grid size-10 shrink-0 place-items-center rounded-xl bg-white shadow-sm @3xl:size-12"
        style={{ color }}
      >
        <Icon aria-hidden className="size-5 @3xl:size-6" />
      </span>
      <span className="min-w-0">
        <span className="block truncate font-mono text-[10px] tracking-[0.12em] text-night-300 uppercase">{app}</span>
        <span className="block truncate text-sm font-semibold text-white @3xl:text-[15px]">{title}</span>
      </span>

      {active && (
        <span className="absolute -top-2.5 right-3 flex items-center gap-1.5 rounded-full bg-brand-500 px-2 py-0.5 font-mono text-[9px] tracking-[0.14em] text-white uppercase">
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-white opacity-75" />
            <span className="relative inline-flex size-1.5 rounded-full bg-white" />
          </span>
          Running
        </span>
      )}
      {done && (
        <span className="absolute -top-2 -right-2 grid size-5 place-items-center rounded-full bg-growth-500 text-white ring-2 ring-night-950">
          <LuCheck aria-hidden className="size-3" strokeWidth={3} />
        </span>
      )}
    </div>
  )
}

const nodeState = (i, running) => (i < running ? 'done' : i === running ? 'active' : 'idle')

// Desktop: nodes laid out on a canvas, joined by wires that draw themselves
function FlowCanvas({ nodes, step, scenarioId }) {
  const running = STEPS[step].node
  const shown = Math.min(running + 1, nodes.length)
  return (
    <div className="@container relative flex-1">
      <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible">
        {POS.slice(0, -1).map((from, i) => {
          const to = POS[i + 1]
          const d = wirePath(from, to)
          const visible = i + 1 < shown
          const live = i + 1 === running || (running === nodes.length && i === nodes.length - 2)
          return (
            <g key={i}>
              <motion.path
                d={d}
                fill="none"
                stroke="rgb(255 255 255 / 0.18)"
                strokeWidth="1.5"
                vectorEffect="non-scaling-stroke"
                initial={false}
                animate={{ pathLength: visible ? 1 : 0, opacity: visible ? 1 : 0 }}
                transition={{ duration: 0.7, ease: EASE_LUXE }}
              />
              {visible && (
                <motion.path
                  d={d}
                  fill="none"
                  pathLength="100"
                  stroke={live || running === nodes.length ? '#2ba9e6' : '#1fb36b'}
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray="1.5 9"
                  vectorEffect="non-scaling-stroke"
                  animate={{ strokeDashoffset: [0, -21] }}
                  transition={{ duration: 1.1, ease: 'linear', repeat: Infinity }}
                />
              )}
            </g>
          )
        })}
      </svg>

      <AnimatePresence>
        {nodes.slice(0, shown).map((node, i) => (
          <motion.div
            key={`${scenarioId}-${i}`}
            {...pop}
            transition={{ duration: 0.5, ease: EASE_LUXE }}
            className="absolute w-[29cqw] -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${POS[i][0]}%`, top: `${POS[i][1]}%` }}
          >
            <span className="mb-1.5 block font-mono text-[10px] tracking-[0.14em] text-night-500">STEP {i + 1}</span>
            <NodeCard node={node} state={nodeState(i, running)} />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}

// Mobile / tablet: the same nodes as a vertical pipeline
function FlowList({ nodes, step, scenarioId }) {
  const running = STEPS[step].node
  return (
    <ol className="relative flex flex-1 flex-col gap-3 px-4 py-4">
      <span aria-hidden className="absolute top-8 bottom-8 left-[2.35rem] w-px bg-white/10" />
      {nodes.map((node, i) => (
        <motion.li
          key={`${scenarioId}-${i}`}
          animate={{ opacity: i <= running ? 1 : 0.3 }}
          transition={{ duration: 0.4 }}
          className="relative"
        >
          <NodeCard node={node} state={nodeState(i, running)} compact />
        </motion.li>
      ))}
    </ol>
  )
}

function Canvas({ scenario, step, isDesktop }) {
  const { nodes, business, workflow, id } = scenario
  const running = STEPS[step].node
  const finished = running === nodes.length
  const logs = nodes.slice(0, Math.min(running + 1, nodes.length)).map((n, i) => ({ ...n, i }))

  return (
    <div className="relative flex h-full min-h-0 flex-col overflow-hidden rounded-[24px] bg-night-950 ring-1 ring-white/10 shadow-float">
      {/* Dot grid, like a workflow editor */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 [background-image:radial-gradient(rgb(255_255_255/0.09)_1px,transparent_1px)] [background-size:22px_22px]"
      />
      <div aria-hidden className="pointer-events-none absolute -top-32 left-1/3 size-[28rem] rounded-full bg-[radial-gradient(circle,rgb(20_125_181/0.22),transparent_65%)]" />

      {/* Editor top bar */}
      <div className="relative flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3">
        <div className="flex min-w-0 items-center gap-3">
          <span aria-hidden className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="size-2.5 rounded-full bg-white/15" />
          </span>
          <span className="truncate text-sm text-night-300">
            <span className="font-semibold text-white">{business}</span> / {workflow}
          </span>
        </div>
        <span className="flex shrink-0 items-center gap-2 rounded-full bg-growth-500/15 px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] text-growth-400 uppercase">
          <span className="relative h-3.5 w-6 rounded-full bg-growth-500">
            <span className="absolute top-0.5 right-0.5 size-2.5 rounded-full bg-white" />
          </span>
          Active
        </span>
      </div>

      {isDesktop ? (
        <FlowCanvas nodes={nodes} step={step} scenarioId={id} />
      ) : (
        <FlowList nodes={nodes} step={step} scenarioId={id} />
      )}

      {/* Bottom: execution log, replaced by the finale once the run is done */}
      <div className="relative h-[108px] shrink-0 border-t border-white/10 bg-night-900/80">
        <AnimatePresence mode="wait" initial={false}>
          {finished ? (
            <motion.div
              key="finale"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.5, ease: EASE_LUXE }}
              className="flex h-full items-center justify-between gap-4 bg-gradient-to-r from-brand-700/40 via-brand-600/20 to-growth-500/20 px-5"
            >
              <div className="min-w-0">
                <p className="font-display text-lg font-bold tracking-tight text-white sm:text-xl">{V1_DEMO.finale.title}</p>
                <p className="mt-0.5 hidden text-sm text-night-300 sm:block">{V1_DEMO.finale.detail}</p>
              </div>
              <a
                href={`#${SECTION_IDS.enquire}`}
                className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-white py-2 pr-2 pl-4 text-sm font-semibold text-ink-900 transition hover:bg-brand-50"
              >
                <span className="hidden sm:inline">{V1_DEMO.finale.cta}</span>
                <span className="sm:hidden">Book demo</span>
                <span className="grid size-7 place-items-center rounded-full bg-ink-900 text-white transition-transform duration-300 group-hover:-rotate-45">
                  <LuArrowRight aria-hidden className="size-4" />
                </span>
              </a>
            </motion.div>
          ) : (
            <motion.div key="log" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="h-full px-4 py-3 font-mono text-[11px] leading-relaxed">
              <p className="mb-1 tracking-[0.14em] text-night-500 uppercase">Execution log</p>
              <ul className="flex flex-col">
                <AnimatePresence initial={false}>
                  {logs.slice(-3).map((n) => (
                    <motion.li
                      key={`${id}-${n.i}`}
                      layout
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.35 }}
                      className={`truncate ${n.i === running ? 'text-growth-400' : 'text-night-300'}`}
                    >
                      <span className="text-night-500">› 19:02:0{n.i + 1}</span> {n.app}: {n.log}
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

/* ---------- Phone with the WhatsApp chat ---------- */

const bubble = {
  initial: { opacity: 0, y: 16, scale: 0.96 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0 },
}

function Tick() {
  return <LuCheckCheck aria-hidden className="ml-1 inline size-3.5 text-[#53bdeb]" />
}

function Message({ msg, time }) {
  if (msg.from === 'system') {
    return (
      <span className="self-center rounded-lg bg-[#d1f4e0] px-2.5 py-1 text-[11px] font-semibold text-growth-700 shadow-sm">
        {msg.text}
      </span>
    )
  }
  if (msg.from === 'card') {
    return (
      <div className="max-w-[86%] self-end rounded-lg rounded-tr-none bg-[#d9fdd3] p-1 shadow-sm">
        <div className="rounded-md bg-white p-2.5">
          <p className="font-mono text-[9px] tracking-[0.14em] text-ink-400 uppercase">{msg.brand}</p>
          <p className="mt-0.5 text-[13px] font-semibold text-ink-900">{msg.title}</p>
          <p className="text-[11px] text-ink-500">{msg.meta}</p>
        </div>
        <p className="py-1.5 text-center text-[12.5px] font-semibold text-[#027eb5]">{msg.action}</p>
      </div>
    )
  }
  const out = msg.from === 'out'
  return (
    <div
      className={`max-w-[84%] rounded-lg px-2.5 pt-1.5 pb-1 text-[12.5px] leading-snug text-[#111b21] shadow-sm ${
        out ? 'self-end rounded-tr-none bg-[#d9fdd3]' : 'self-start rounded-tl-none bg-white'
      }`}
    >
      {msg.text}
      <span className="float-right mt-1.5 ml-2 text-[10px] text-[#667781]">
        {time}
        {out && <Tick />}
      </span>
    </div>
  )
}

function Phone({ scenario, step }) {
  const { chat, business, initials, avatar, id } = scenario
  const { chat: count, typing } = STEPS[step]
  const messages = chat.slice(0, count)

  return (
    <div className="relative mx-auto aspect-[9/18.5] h-full max-h-[640px] rounded-[2.6rem] bg-ink-900 p-[9px] shadow-[0_30px_80px_-20px_rgb(15_43_66/0.55)] ring-1 ring-ink-700">
      <span aria-hidden className="absolute top-[18px] left-1/2 z-20 h-[18px] w-[72px] -translate-x-1/2 rounded-full bg-ink-900" />
      <div className="relative flex h-full flex-col overflow-hidden rounded-[2.1rem] bg-[#efeae2]">
        {/* Status bar */}
        <div className="flex h-9 shrink-0 items-end justify-between bg-[#008069] px-6 pb-1 text-[11px] font-semibold text-white">
          <span>7:02</span>
          <span aria-hidden className="flex items-center gap-1">
            <span className="h-2 w-3.5 rounded-[2px] border border-white/80" />
          </span>
        </div>
        {/* Chat header */}
        <div className="flex shrink-0 items-center gap-2 bg-[#008069] px-2 pt-1 pb-2.5 text-white">
          <LuChevronLeft aria-hidden className="size-5" />
          <span className="grid size-8 shrink-0 place-items-center rounded-full text-[11px] font-bold" style={{ backgroundColor: avatar }}>
            {initials}
          </span>
          <span className="min-w-0 flex-1 leading-tight">
            <span className="block truncate text-[13px] font-semibold">{business}</span>
            <span className="block text-[10.5px] text-white/80">{typing ? 'AI is typing…' : 'online'}</span>
          </span>
          <LuVideo aria-hidden className="size-4" />
          <LuPhone aria-hidden className="ml-2 size-4" />
        </div>

        {/* Messages: newest at the bottom, older ones slide up and out */}
        <div aria-live="polite" className="flex min-h-0 flex-1 flex-col justify-end gap-1.5 overflow-hidden px-2.5 py-3">
          <span className="mb-auto self-center rounded-md bg-white/80 px-2 py-0.5 text-[10px] text-[#54656f] shadow-sm">TODAY</span>
          <AnimatePresence initial={false}>
            {messages.map((msg, i) => (
              <motion.div
                key={`${id}-${i}`}
                layout
                {...bubble}
                transition={{ duration: 0.4, ease: EASE_LUXE }}
                className="flex flex-col"
              >
                <Message msg={msg} time={`7:0${2 + Math.floor(i / 2)} PM`} />
              </motion.div>
            ))}
            {typing && (
              <motion.div key="typing" layout {...bubble} transition={{ duration: 0.3 }} className="flex flex-col">
                <span className="flex items-center gap-1 self-end rounded-lg rounded-tr-none bg-[#d9fdd3] px-3 py-2.5 shadow-sm">
                  {[0, 0.15, 0.3].map((d) => (
                    <motion.span
                      key={d}
                      className="size-1.5 rounded-full bg-[#667781]"
                      animate={{ y: [0, -3, 0] }}
                      transition={{ duration: 0.8, repeat: Infinity, delay: d }}
                    />
                  ))}
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Input bar */}
        <div aria-hidden className="flex shrink-0 items-center gap-1.5 px-2 pt-1 pb-4">
          <span className="flex h-9 flex-1 items-center gap-2 rounded-full bg-white px-3 text-[12px] text-[#8696a0]">
            <LuPlus className="size-4" /> Message
          </span>
          <span className="grid size-9 place-items-center rounded-full bg-[#00a884] text-white">
            <LuMic className="size-4" />
          </span>
        </div>
      </div>
    </div>
  )
}

/* ---------- Top row: scenario switch + time race ---------- */

function ScenarioChips({ active, onPick, progress }) {
  const listRef = useRef(null)

  // On small screens the chips scroll sideways: keep the playing one in view
  useEffect(() => {
    const list = listRef.current
    const chip = list?.querySelector('[aria-selected="true"]')
    if (!list || !chip) return
    list.scrollTo({ left: chip.offsetLeft - list.clientWidth / 2 + chip.clientWidth / 2, behavior: 'smooth' })
  }, [active])

  return (
    <div ref={listRef} role="tablist" aria-label="Pick a business" className="relative -mx-1 -my-1 flex min-w-0 gap-1.5 overflow-x-auto p-1 [scrollbar-width:none]">
      {V1_DEMO_SCENARIOS.map(({ id, chip, ChipIcon }) => {
        const on = id === active
        return (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={on}
            onClick={() => onPick(id)}
            className={`relative isolate flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-300 ${
              on ? 'text-white' : 'bg-white text-ink-500 ring-1 ring-line hover:text-ink-900'
            }`}
          >
            {on && (
              <motion.span
                layoutId="v1-demo-chip"
                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                className="absolute inset-0 -z-10 overflow-hidden rounded-full bg-ink-900"
              >
                {/* How far this business's story has played */}
                <motion.span
                  aria-hidden
                  className="absolute inset-y-0 left-0 bg-gradient-to-r from-brand-600/70 to-growth-500/70"
                  initial={false}
                  animate={{ width: `${progress * 100}%` }}
                  transition={{ duration: 0.6, ease: EASE_LUXE }}
                />
              </motion.span>
            )}
            <ChipIcon aria-hidden className="size-4" />
            {chip}
          </button>
        )
      })}
    </div>
  )
}

function Race({ scenario, step }) {
  const frac = step / LAST
  const botNow = (scenario.bot * frac).toFixed(1)
  const humanNow = Math.round(scenario.human * frac)
  const done = step === LAST
  const times = Math.round((scenario.human * 60) / scenario.bot)

  return (
    <div className="flex items-stretch gap-2 text-sm">
      <div className="flex min-w-[150px] flex-col justify-center rounded-2xl bg-white px-4 py-2 ring-1 ring-line">
        <span className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.14em] text-brand-700 uppercase">
          <LuZap aria-hidden className="size-3" /> Automation
        </span>
        <span className="font-display text-xl font-bold tracking-tight text-ink-900 tabular-nums">{botNow} sec</span>
      </div>
      <div className="flex min-w-[150px] flex-col justify-center rounded-2xl bg-white px-4 py-2 ring-1 ring-line">
        <span className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.14em] text-amber-700 uppercase">
          <LuUser aria-hidden className="size-3" /> By hand
        </span>
        <span className="font-display text-xl font-bold tracking-tight text-ink-400 tabular-nums">{humanNow} min</span>
      </div>
      <AnimatePresence>
        {done && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="hidden flex-col justify-center rounded-2xl bg-gradient-to-br from-brand-600 to-growth-500 px-4 py-2 text-white shadow-primary sm:flex"
          >
            <span className="font-mono text-[10px] tracking-[0.14em] uppercase opacity-80">Faster</span>
            <span className="font-display text-xl font-bold tracking-tight">{times}×</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

/* ---------- Section ---------- */

function AutomationDemo() {
  const { eyebrow, title, titleAccent, text } = V1_DEMO
  const isDesktop = useIsDesktop()
  const reduceMotion = useReducedMotion()
  const stageRef = useRef(null)
  const [scenarioIndex, setScenarioIndex] = useState(0)
  const [step, setStep] = useState(0)
  const inView = useInView(stageRef, { amount: 0.35 })

  // Plays on its own while on screen: each business runs start to finish, then the next one starts
  useEffect(() => {
    if (reduceMotion || !inView) return
    const finished = step === LAST
    const id = setTimeout(
      () => {
        if (finished) {
          setScenarioIndex((i) => (i + 1) % V1_DEMO_SCENARIOS.length)
          setStep(0)
        } else {
          setStep((s) => s + 1)
        }
      },
      finished ? STEP_MS.finale : step === 0 ? STEP_MS.first : STEP_MS.step,
    )
    return () => clearTimeout(id)
  }, [reduceMotion, inView, step])

  const shownStep = reduceMotion ? LAST : step
  const scenario = V1_DEMO_SCENARIOS[scenarioIndex]

  const pick = (id) => {
    setScenarioIndex(V1_DEMO_SCENARIOS.findIndex((s) => s.id === id))
    setStep(0)
  }

  return (
    <section aria-labelledby="v1-demo-title" className="relative py-20 lg:py-28">
      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.9, ease: EASE_LUXE }}
        className="mx-auto grid max-w-7xl gap-6 px-5 sm:px-8 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-16"
      >
        <div>
          <p className="flex items-center gap-3 font-mono text-[11px] tracking-[var(--tracking-label)] text-brand-700 uppercase">
            <span aria-hidden className="h-px w-8 bg-brand-600/50" />
            {eyebrow}
          </p>
          <h2 id="v1-demo-title" className="mt-5 text-[length:clamp(1.85rem,3.2vw,2.75rem)] leading-[1.06] font-bold tracking-[-0.03em]">
            {title} <span className="text-gradient-brand">{titleAccent}</span>
          </h2>
        </div>
        <p className="max-w-md text-base leading-relaxed text-ink-500 lg:justify-self-end lg:text-[17px]">{text}</p>
      </motion.div>

      {/* The stage */}
      <motion.div
        ref={stageRef}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 1, ease: EASE_LUXE, delay: 0.1 }}
        className="mx-auto mt-10 flex max-w-7xl flex-col gap-5 px-5 sm:px-8 lg:mt-14"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <ScenarioChips active={scenario.id} onPick={pick} progress={shownStep / LAST} />
          <Race scenario={scenario} step={shownStep} />
        </div>

        <div className="grid grid-cols-[minmax(0,1fr)] gap-5 lg:h-[clamp(540px,calc(100svh-200px),640px)] lg:grid-cols-[minmax(0,1fr)_auto]">
          <div className="order-2 min-h-[560px] lg:order-1 lg:min-h-0">
            <Canvas scenario={scenario} step={shownStep} isDesktop={isDesktop} />
          </div>
          <div className="order-1 h-[560px] lg:order-2 lg:h-full lg:min-h-0">
            <Phone scenario={scenario} step={shownStep} />
          </div>
        </div>
      </motion.div>
    </section>
  )
}

export default AutomationDemo
