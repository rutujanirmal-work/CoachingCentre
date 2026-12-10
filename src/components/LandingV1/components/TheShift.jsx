import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react'
import { LuArrowRight, LuCheck, LuSparkles, LuX } from 'react-icons/lu'
import { EASE_LUXE } from '../../common/animations/variants'
import ReadinessCheck from './ReadinessCheck'
import { V1_ROLES, V1_SHIFT, V1_SKILL_TYPES } from '../constants/shiftContent'

const TAB_MS = 6500
const STRIKE = { backgroundImage: 'linear-gradient(#dc3d43, #dc3d43)', backgroundPosition: '0 55%' }

/* ---------- Industry tabs ---------- */

function IndustryTabs({ active, onPick, playing }) {
  const listRef = useRef(null)

  // On small screens the tabs scroll sideways: keep the open one in view
  useEffect(() => {
    const list = listRef.current
    const tab = list?.querySelector('[aria-selected="true"]')
    if (!list || !tab) return
    list.scrollTo({ left: tab.offsetLeft - list.clientWidth / 2 + tab.clientWidth / 2, behavior: 'smooth' })
  }, [active])

  return (
    <div
      ref={listRef}
      role="tablist"
      aria-label={V1_SHIFT.tabsLabel}
      className="relative -mx-1 -my-1 flex min-w-0 gap-1.5 overflow-x-auto p-1 [scrollbar-width:none] lg:justify-between lg:gap-1"
    >
      {V1_ROLES.map(({ where, tab, Icon }, i) => {
        const on = i === active
        return (
          <button
            key={where}
            type="button"
            role="tab"
            id={`v1-shift-tab-${i}`}
            aria-selected={on}
            aria-controls="v1-shift-panel"
            onClick={() => onPick(i)}
            className={`relative isolate flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold lg:px-3.5 transition-colors duration-300 ${
              on ? 'text-white' : 'bg-white text-ink-500 ring-1 ring-line hover:text-ink-900'
            }`}
          >
            {on && (
              <motion.span
                layoutId="v1-shift-tab"
                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                className="absolute inset-0 -z-10 overflow-hidden rounded-full bg-ink-900"
              >
                {/* Time left before the next industry opens */}
                {playing && (
                  <motion.span
                    key={active}
                    aria-hidden
                    className="absolute inset-y-0 left-0 bg-gradient-to-r from-brand-600/70 to-growth-500/70"
                    initial={{ width: '0%' }}
                    animate={{ width: '100%' }}
                    transition={{ duration: TAB_MS / 1000, ease: 'linear' }}
                  />
                )}
              </motion.span>
            )}
            <Icon aria-hidden className="size-4" />
            {tab ?? where}
          </button>
        )
      })}
    </div>
  )
}

/* ---------- Before / now panel for one industry ---------- */

function DemandPanel({ role }) {
  const { before, after, changed } = V1_SHIFT
  const { old, next, why, Icon, where } = role

  return (
    <motion.div
      key={where}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10, transition: { duration: 0.25 } }}
      transition={{ duration: 0.55, ease: EASE_LUXE }}
    >
      <div className="grid items-stretch gap-3 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1.25fr)] lg:gap-4">
        {/* Earlier */}
        <div className="rounded-[22px] bg-surface-soft p-6 ring-1 ring-line sm:p-7">
          <span className="inline-flex rounded-full bg-ink-900/[0.06] px-3 py-1 font-mono text-[10px] tracking-[0.14em] text-ink-500 uppercase">
            {before.year}
          </span>
          <p className="mt-5 text-sm text-ink-400">{before.role}</p>
          <p className="mt-1 font-display text-2xl font-bold tracking-tight text-ink-500">{old.title}</p>
          <p className="mt-5 font-mono text-[10px] tracking-[0.16em] text-ink-400 uppercase">{before.skills}</p>
          <ul className="mt-3 divide-y divide-line">
            {old.skills.map((sk, i) => (
              <li key={sk.name} className="flex gap-3 py-3 first:pt-1 last:pb-0">
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-[#fdecec] text-[#dc3d43]">
                  <LuX aria-hidden className="size-3.5" strokeWidth={3} />
                </span>
                <div className="min-w-0">
                  <p className="text-[15px] font-semibold">
                    <motion.span
                      className="bg-no-repeat text-ink-500 [box-decoration-break:clone]"
                      style={STRIKE}
                      initial={{ backgroundSize: '0% 1.5px' }}
                      animate={{ backgroundSize: '100% 1.5px' }}
                      transition={{ duration: 0.5, ease: 'easeOut', delay: 0.5 + i * 0.15 }}
                    >
                      {sk.name}
                    </motion.span>
                  </p>
                  <p className="mt-0.5 text-sm text-ink-400">{sk.note}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Arrow between the two */}
        <div aria-hidden className="grid place-items-center">
          <motion.span
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 300, damping: 18, delay: 0.75 }}
            className="grid size-12 rotate-90 place-items-center rounded-full bg-gradient-to-br from-brand-600 to-growth-500 text-white shadow-primary lg:rotate-0"
          >
            <LuArrowRight className="size-5" />
          </motion.span>
        </div>

        {/* Now */}
        <div className="relative overflow-hidden rounded-[22px] bg-white p-6 shadow-[0_30px_80px_-36px_rgb(15_43_66/0.4)] ring-1 ring-brand-500/25 sm:p-7">
          <span aria-hidden className="pointer-events-none absolute -top-24 -right-24 size-56 rounded-full bg-brand-100/60 blur-3xl" />
          <div className="relative flex items-center justify-between gap-3">
            <span className="inline-flex rounded-full bg-gradient-to-r from-brand-600 to-growth-500 px-3 py-1 font-mono text-[10px] tracking-[0.14em] text-white uppercase">
              {after.year}
            </span>
            <Icon aria-hidden className="size-5 text-brand-500" />
          </div>
          <p className="relative mt-5 text-sm text-ink-500">{after.role}</p>
          <motion.p
            initial={{ opacity: 0, y: 8, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.5, ease: EASE_LUXE, delay: 0.9 }}
            className="text-gradient-brand relative mt-1 pb-1 font-display text-2xl font-bold tracking-tight sm:text-[28px]"
          >
            {next.title}
          </motion.p>
          <p className="relative mt-5 font-mono text-[10px] tracking-[0.16em] text-ink-400 uppercase">{after.skills}</p>
          <ul className="relative mt-3 divide-y divide-line">
            {next.skills.map((sk, i) => {
              const t = V1_SKILL_TYPES[sk.type]
              return (
                <motion.li
                  key={sk.name}
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.45, ease: EASE_LUXE, delay: 1.05 + i * 0.1 }}
                  className="flex gap-3 py-3 first:pt-1 last:pb-0"
                >
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand-600 to-growth-500 text-white">
                    <LuCheck aria-hidden className="size-3.5" strokeWidth={3} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                      <p className="text-[15px] font-semibold text-ink-900">{sk.name}</p>
                      <span className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-medium ring-1 ${t.chip}`}>
                        <span className={`size-1.5 rounded-full ${t.dot}`} />
                        {t.label}
                      </span>
                    </div>
                    <p className="mt-0.5 text-sm text-ink-500">{sk.note}</p>
                  </div>
                </motion.li>
              )
            })}
          </ul>
        </div>
      </div>

      {/* What changed, in one line */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 1.5 }}
        className="mx-auto mt-6 flex max-w-3xl items-start gap-3 text-[15px] leading-relaxed text-ink-500 lg:justify-center lg:text-center"
      >
        <LuSparkles aria-hidden className="mt-1 size-4 shrink-0 text-brand-500" />
        <span>
          <span className="font-semibold text-ink-900">{changed}: </span>
          {why}
        </span>
      </motion.p>
    </motion.div>
  )
}

/* ---------- Stage: industry tabs + before/now panel + readiness check ---------- */

function ShiftStage() {
  const ref = useRef(null)
  const inView = useInView(ref, { margin: '-30% 0px -30% 0px' })
  const reduceMotion = useReducedMotion()
  const [active, setActive] = useState(0)
  const [auto, setAuto] = useState(true)
  const [hold, setHold] = useState(false)
  const playing = inView && auto && !hold && !reduceMotion

  // Opens the next industry on its own while on screen, until the visitor picks one
  useEffect(() => {
    if (!playing) return
    const t = setTimeout(() => setActive((a) => (a + 1) % V1_ROLES.length), TAB_MS)
    return () => clearTimeout(t)
  }, [playing, active])

  const pick = (i) => {
    setAuto(false)
    setActive(i)
  }

  return (
    <div ref={ref} className="relative mx-auto mt-12 w-full lg:mt-16 lg:w-4/5">
      <IndustryTabs active={active} onPick={pick} playing={playing} />

      <div
        id="v1-shift-panel"
        role="tabpanel"
        aria-labelledby={`v1-shift-tab-${active}`}
        onMouseEnter={() => setHold(true)}
        onMouseLeave={() => setHold(false)}
        className="mt-8 min-h-[520px] lg:min-h-[460px]"
      >
        <AnimatePresence mode="wait" initial={false}>
          <DemandPanel key={active} role={V1_ROLES[active]} />
        </AnimatePresence>
      </div>

      <p className="mt-4 text-center font-mono text-[10px] tracking-[0.14em] text-ink-400 uppercase">{V1_SHIFT.illustration}</p>

      <ReadinessCheck />
    </div>
  )
}

/* ---------- Section ---------- */

function TheShift() {
  const { eyebrow, title, titleAccent, text } = V1_SHIFT
  return (
    <section aria-labelledby="v1-shift-title" className="relative overflow-x-clip px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, ease: EASE_LUXE }}
          className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-16"
        >
          <div>
            <p className="flex items-center gap-3 font-mono text-[11px] tracking-[var(--tracking-label)] text-brand-700 uppercase">
              <span aria-hidden className="h-px w-8 bg-brand-600/50" />
              {eyebrow}
            </p>
            <h2 id="v1-shift-title" className="mt-5 text-[length:clamp(1.85rem,3.2vw,2.75rem)] leading-[1.06] font-bold tracking-[-0.03em]">
              <span className="block">{title}</span>
              <span className="text-gradient-brand block pb-1">{titleAccent}</span>
            </h2>
          </div>
          <p className="max-w-lg text-base leading-relaxed text-ink-500 lg:justify-self-end lg:text-[17px]">{text}</p>
        </motion.div>

        <ShiftStage />
      </div>
    </section>
  )
}

export default TheShift
