import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react'
import { LuArrowRight, LuCheck } from 'react-icons/lu'
import { SiWhatsapp } from 'react-icons/si'
import { EASE_LUXE } from '../../common/animations/variants'
import { whatsappLink } from '../../common/constants/siteInfo'
import { V1_CAREER, V1_PATHS } from '../constants/careerContent'

const PATH_MS = 7000

/* ---------- Path tabs ---------- */

function PathTabs({ active, onPick, playing }) {
  return (
    <div role="tablist" aria-label={V1_CAREER.tabsLabel} className="grid grid-cols-3 gap-2 sm:gap-3">
      {V1_PATHS.map((p, i) => {
        const on = i === active
        return (
          <button
            key={p.id}
            type="button"
            role="tab"
            id={`career-tab-${p.id}`}
            aria-selected={on}
            aria-controls="career-panel"
            onClick={() => onPick(i)}
            className={`relative flex flex-col items-start gap-2 overflow-hidden rounded-2xl p-3 text-left transition-colors duration-300 sm:flex-row sm:items-center sm:gap-3 sm:p-4 ${
              on ? 'bg-ink-900 text-white shadow-card' : 'bg-white text-ink-900 ring-1 ring-line hover:ring-brand-500/40'
            }`}
          >
            <span className={`grid size-9 shrink-0 place-items-center rounded-xl sm:size-10 ${on ? 'bg-white/10 text-white' : 'bg-brand-50 text-brand-700'}`}>
              <p.Icon aria-hidden className="size-[18px]" />
            </span>
            <span className="min-w-0">
              <span className="block text-[14px] leading-tight font-semibold sm:text-[15px]">{p.label}</span>
              <span className={`mt-0.5 hidden text-[12.5px] sm:block ${on ? 'text-night-100/80' : 'text-ink-400'}`}>{p.short}</span>
            </span>
            {on && playing && (
              <motion.span
                key={`bar-${p.id}`}
                aria-hidden
                className="absolute bottom-0 left-0 h-[3px] bg-gradient-to-r from-brand-500 to-growth-500"
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: PATH_MS / 1000, ease: 'linear' }}
              />
            )}
          </button>
        )
      })}
    </div>
  )
}

/* ---------- The proof document: offer letter, invoice or revenue report ---------- */

function ProofDoc({ doc }) {
  return (
    <div className="relative w-full max-w-[330px] rounded-2xl bg-white p-5 text-ink-900 shadow-[0_30px_60px_-24px_rgb(0_0_0/0.55)]">
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-[10px] tracking-[0.16em] text-ink-400 uppercase">{doc.kind}</span>
        <span className="flex gap-1" aria-hidden>
          <span className="size-1.5 rounded-full bg-brand-500" />
          <span className="size-1.5 rounded-full bg-growth-500" />
        </span>
      </div>
      <p className="mt-3 text-[11.5px] text-ink-400">
        {doc.from} <span aria-hidden>→</span> <span className="font-semibold text-ink-700">{doc.to}</span>
      </p>
      <p className="mt-1.5 font-display text-[18px] leading-tight font-bold">{doc.title}</p>

      <dl className="mt-4 divide-y divide-dashed divide-line border-y border-dashed border-line text-[12.5px]">
        {doc.lines.map(([k, v]) => (
          <div key={k} className="flex justify-between gap-3 py-2">
            <dt className="text-ink-500">{k}</dt>
            <dd className="shrink-0 font-semibold">{v}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-4 flex items-end justify-between gap-3">
        <div>
          <p className="text-[11px] text-ink-400">{doc.amountLabel}</p>
          <p className="text-gradient-brand font-display text-[20px] leading-tight font-bold whitespace-nowrap sm:text-[24px]">{doc.amount}</p>
        </div>
        <span className="rotate-[-8deg] rounded-md border-2 border-growth-600 px-2 py-1 font-mono text-[10px] font-bold tracking-[0.12em] text-growth-600 uppercase">
          {doc.stamp}
        </span>
      </div>
    </div>
  )
}

/* ---------- One path ---------- */

function PathPanel({ path }) {
  const { supportLabel, note, cta, ctaMessage } = V1_CAREER

  return (
    <motion.div
      key={path.id}
      id="career-panel"
      role="tabpanel"
      aria-labelledby={`career-tab-${path.id}`}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.45, ease: EASE_LUXE }}
      className="grid h-full overflow-hidden rounded-[28px] bg-white ring-1 ring-line lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]"
    >
      {/* Proof */}
      <div className="relative flex flex-col items-center justify-center gap-5 overflow-hidden bg-ink-900 px-6 py-10">
        <span aria-hidden className="pointer-events-none absolute -top-20 -left-16 size-56 rounded-full bg-brand-500/30 blur-3xl" />
        <span aria-hidden className="pointer-events-none absolute -right-16 -bottom-20 size-56 rounded-full bg-growth-500/25 blur-3xl" />
        <p className="relative text-center text-[13px] text-night-100/80">{path.who}</p>
        <motion.div
          className="relative w-full"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE_LUXE, delay: 0.1 }}
        >
          <div className="flex justify-center">
            <ProofDoc doc={path.doc} />
          </div>
        </motion.div>
      </div>

      {/* Plan */}
      <div className="flex flex-col p-6 sm:p-8">
        <p className="font-mono text-[10px] tracking-[0.16em] text-ink-400 uppercase">{V1_CAREER[path.rolesKey]}</p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {path.roles.map((r) => (
            <li key={r} className="rounded-full bg-surface-soft px-3 py-1.5 text-[13px] font-medium text-ink-700 ring-1 ring-line">
              {r}
            </li>
          ))}
        </ul>

        <p className="mt-6 font-mono text-[10px] tracking-[0.16em] text-ink-400 uppercase">{supportLabel}</p>
        <ol className="mt-3 flex flex-col gap-3.5">
          {path.support.map((s) => (
            <li key={s.title} className="flex gap-3">
              <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-growth-500 text-white">
                <LuCheck aria-hidden className="size-3" strokeWidth={3} />
              </span>
              <p className="text-[14px] leading-relaxed text-ink-500">
                <span className="font-semibold text-ink-900">{s.title}: </span>
                {s.text}
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-6 flex flex-col gap-4 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between lg:mt-auto">
          <p className="max-w-xs text-[12px] leading-snug text-ink-400">{note}</p>
          <a
            href={whatsappLink(ctaMessage(path.label.toLowerCase()))}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-ink-900 py-2.5 pr-2.5 pl-4 text-sm font-semibold text-white transition hover:bg-ink-700 sm:self-auto"
          >
            <SiWhatsapp aria-hidden className="size-4 text-growth-500" />
            {cta}
            <span className="grid size-7 place-items-center rounded-full bg-white text-ink-900 transition-transform duration-300 group-hover:-rotate-45">
              <LuArrowRight aria-hidden className="size-4" />
            </span>
          </a>
        </div>
      </div>
    </motion.div>
  )
}

/* ---------- Section ---------- */

function CareerOutcomes() {
  const { eyebrow, title, titleAccent, text } = V1_CAREER
  const stageRef = useRef(null)
  const inView = useInView(stageRef, { margin: '-25% 0px -25% 0px' })
  const reduceMotion = useReducedMotion()
  const [active, setActive] = useState(0)
  const [auto, setAuto] = useState(true)
  const [hold, setHold] = useState(false)
  const playing = inView && auto && !hold && !reduceMotion

  // Shows each path in turn while on screen, until the visitor picks one
  useEffect(() => {
    if (!playing) return
    const t = setTimeout(() => setActive((a) => (a + 1) % V1_PATHS.length), PATH_MS)
    return () => clearTimeout(t)
  }, [playing, active])

  const pick = (i) => {
    setAuto(false)
    setActive(i)
  }

  return (
    <section id="careers" aria-labelledby="v1-career-title" className="relative overflow-x-clip px-5 py-20 sm:px-8 lg:py-28">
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
            <h2 id="v1-career-title" className="mt-5 text-[length:clamp(1.85rem,3.2vw,2.75rem)] leading-[1.06] font-bold tracking-[-0.03em]">
              <span className="block">{title}</span>
              <span className="text-gradient-brand block pb-1">{titleAccent}</span>
            </h2>
          </div>
          <p className="max-w-lg text-base leading-relaxed text-ink-500 lg:justify-self-end lg:text-[17px]">{text}</p>
        </motion.div>

        <div
          ref={stageRef}
          onMouseEnter={() => setHold(true)}
          onMouseLeave={() => setHold(false)}
          className="mx-auto mt-12 flex w-full flex-col gap-4 lg:mt-14 lg:w-4/5"
        >
          <PathTabs active={active} onPick={pick} playing={playing} />
          <div className="lg:h-[520px]">
            <AnimatePresence mode="wait">
              <PathPanel key={V1_PATHS[active].id} path={V1_PATHS[active]} />
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CareerOutcomes
