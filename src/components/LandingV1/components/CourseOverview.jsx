import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'motion/react'
import { LuCheck, LuHammer, LuHandshake } from 'react-icons/lu'
import { EASE_LUXE } from '../../common/animations/variants'
import { SECTION_IDS } from '../../common/constants/siteInfo'
import { V1_FACTS, V1_MONTHS, V1_OVERVIEW, V1_SOFT_TRACK } from '../constants/overviewContent'
import InternCard from './InternCard'

const MONTH_MS = 5200

// The 4 months as a track. Months light up one after another; hovering one holds it.
function MonthTrack() {
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.4 })
  const reduceMotion = useReducedMotion()
  const [active, setActive] = useState(0)
  const [held, setHeld] = useState(false)

  useEffect(() => {
    if (!inView || held || reduceMotion) return
    const id = setTimeout(() => setActive((a) => (a + 1) % V1_MONTHS.length), MONTH_MS)
    return () => clearTimeout(id)
  }, [inView, held, reduceMotion, active])

  const fill = (active / (V1_MONTHS.length - 1)) * 100

  return (
    <ol ref={ref} className="relative mt-10 flex flex-col gap-2" onMouseLeave={() => setHeld(false)}>
      {/* Track line behind the dots, filled up to the active month */}
      <span aria-hidden className="absolute top-8 bottom-8 left-[19px] w-0.5 rounded-full bg-line">
        <motion.span
          className="absolute inset-x-0 top-0 rounded-full bg-gradient-to-b from-brand-500 to-growth-500"
          initial={false}
          animate={{ height: `${fill}%` }}
          transition={{ duration: 0.7, ease: EASE_LUXE }}
        />
      </span>

      {V1_MONTHS.map((m, i) => {
        const on = i === active
        const past = i < active
        return (
          <li
            key={m.month}
            onMouseEnter={() => {
              setHeld(true)
              setActive(i)
            }}
            className="relative grid grid-cols-[40px_1fr] gap-4"
          >
            <span className="relative z-10 mt-5 grid size-10 place-items-center">
              {on && (
                <motion.span
                  layoutId="v1-month-ring"
                  className="absolute inset-0 rounded-full bg-brand-500/15"
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
              <span
                className={`relative grid size-6 place-items-center rounded-full font-mono text-[10px] font-semibold transition-colors duration-500 ${
                  on || past ? 'bg-gradient-to-br from-brand-600 to-growth-500 text-white' : 'bg-white text-ink-400 ring-2 ring-line'
                }`}
              >
                {i + 1}
              </span>
            </span>

            <div
              className={`rounded-2xl p-5 transition-all duration-500 ${
                on ? 'bg-white shadow-float ring-1 ring-line' : 'ring-1 ring-transparent'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p>
                  <span className={`font-mono text-[10px] tracking-[0.16em] uppercase ${on ? 'text-brand-700' : 'text-ink-400'}`}>
                    {m.month}
                  </span>
                  <span className={`block font-display text-xl font-bold tracking-tight transition-colors ${on ? 'text-ink-900' : 'text-ink-500'}`}>
                    {m.title}
                    <span className={`ml-2 font-sans text-sm font-medium tracking-normal ${on ? 'text-brand-700' : 'text-ink-400'}`}>
                      · {m.theme}
                    </span>
                  </span>
                </p>
                <span className="flex gap-1.5">
                  {m.tools.map(({ name, Icon, color }) => (
                    <span
                      key={name}
                      title={name}
                      className={`grid size-8 place-items-center rounded-lg bg-white ring-1 ring-line transition-all duration-500 ${
                        on ? 'shadow-card' : 'opacity-50 grayscale'
                      }`}
                      style={{ color }}
                    >
                      <Icon aria-hidden className="size-4" />
                      <span className="sr-only">{name}</span>
                    </span>
                  ))}
                </span>
              </div>
              <p className={`pt-2 text-[15px] leading-relaxed transition-colors ${on ? 'text-ink-700' : 'text-ink-400'}`}>{m.detail}</p>
              <motion.div
                initial={false}
                animate={{ height: on ? 'auto' : 0, opacity: on ? 1 : 0 }}
                transition={{ duration: 0.5, ease: EASE_LUXE }}
                className="overflow-hidden"
              >
                <ul className="mt-4 grid gap-x-5 gap-y-2.5 border-t border-line pt-4 sm:grid-cols-2">
                  {m.topics.map((t) => (
                    <li key={t} className="flex items-start gap-2 text-sm leading-snug text-ink-700">
                      <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-growth-50 text-growth-600">
                        <LuCheck aria-hidden className="size-2.5" strokeWidth={3.5} />
                      </span>
                      {t}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 flex flex-wrap items-center gap-2 rounded-xl bg-brand-50 px-3 py-2.5 text-sm text-ink-900">
                  <span className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.14em] text-brand-700 uppercase">
                    <LuHammer aria-hidden className="size-3.5" />
                    {V1_OVERVIEW.buildLabel}
                  </span>
                  <span className="font-semibold">{m.build}</span>
                </p>
              </motion.div>
            </div>
          </li>
        )
      })}
    </ol>
  )
}

// The professional-skills track that runs next to all four months
function SoftTrack() {
  const { label, title, detail, items } = V1_SOFT_TRACK
  return (
    <div className="relative mt-4 ml-14 overflow-hidden rounded-2xl bg-ink-900 p-5 text-white sm:p-6">
      <div aria-hidden className="absolute -top-20 -right-16 size-56 rounded-full bg-[radial-gradient(circle,rgb(31_179_107/0.35),transparent_65%)]" />
      <p className="relative flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-growth-400 uppercase">
        <LuHandshake aria-hidden className="size-3.5" /> {label}
      </p>
      <p className="relative mt-1 font-display text-xl font-bold tracking-tight text-white">{title}</p>
      <p className="relative mt-2 text-[15px] leading-relaxed text-night-300">{detail}</p>
      <ul className="relative mt-4 flex flex-wrap gap-1.5">
        {items.map((item) => (
          <li key={item} className="rounded-full bg-white/10 px-3 py-1 text-[13px] text-night-100 ring-1 ring-white/10">
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

function CourseOverview() {
  const { eyebrow, title, titleAccent, text, skillsTitle, skills } = V1_OVERVIEW

  return (
    <section
      id={SECTION_IDS.program}
      aria-labelledby="v1-program-title"
      className="relative scroll-mt-20 overflow-x-clip bg-gradient-to-b from-white via-brand-50/60 to-white px-5 py-20 sm:px-8 lg:py-28"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
        {/* Card first on desktop; on phones the heading comes first */}
        <div className="order-2 mt-16 lg:sticky lg:top-28 lg:order-1 lg:mt-0 lg:self-start">
          <InternCard />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: EASE_LUXE }}
          className="order-1 lg:order-2"
        >
          <p className="flex items-center gap-3 font-mono text-[11px] tracking-[var(--tracking-label)] text-brand-700 uppercase">
            <span aria-hidden className="h-px w-8 bg-brand-600/50" />
            {eyebrow}
          </p>
          <h2 id="v1-program-title" className="mt-5 text-[length:clamp(1.85rem,3.2vw,2.75rem)] leading-[1.06] font-bold tracking-[-0.03em]">
            {title} <span className="text-gradient-brand">{titleAccent}</span>
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-500 lg:text-[17px]">{text}</p>

          {/* Every service at a glance */}
          <p className="mt-7 font-mono text-[10px] tracking-[0.16em] text-ink-400 uppercase">{skillsTitle}</p>
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {skills.map((skill, i) => (
              <motion.li
                key={skill}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, ease: EASE_LUXE, delay: 0.2 + i * 0.03 }}
                className="rounded-full bg-white px-3 py-1.5 text-[13px] font-medium text-ink-700 ring-1 ring-line"
              >
                {skill}
              </motion.li>
            ))}
          </ul>
          <MonthTrack />
          <SoftTrack />
        </motion.div>
      </div>

      {/* Quick facts */}
      <dl className="mx-auto mt-14 grid max-w-7xl grid-cols-2 gap-px overflow-hidden rounded-[24px] bg-line ring-1 ring-line lg:mt-20 lg:grid-cols-4">
        {V1_FACTS.map(({ Icon, value, label }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, ease: EASE_LUXE, delay: i * 0.08 }}
            className="flex flex-col gap-3 bg-white p-5 sm:flex-row sm:items-center sm:gap-4 sm:p-6"
          >
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600">
              <Icon aria-hidden className="size-5" />
            </span>
            <div className="flex flex-col">
              <dt className="order-2 text-sm leading-snug text-ink-500">{label}</dt>
              <dd className="order-1 font-display text-xl font-bold tracking-tight text-ink-900">{value}</dd>
            </div>
          </motion.div>
        ))}
      </dl>
    </section>
  )
}

export default CourseOverview
