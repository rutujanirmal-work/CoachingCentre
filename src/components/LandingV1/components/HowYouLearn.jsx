import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react'
import { LuArrowRight, LuClock, LuUsers } from 'react-icons/lu'
import { EASE_LUXE } from '../../common/animations/variants'
import { V1_LEARN, V1_WEEK } from '../constants/learnContent'
import { V1_MENTOR_LIST } from '../constants/mentorsContent'
import { V1_SKILL_TYPES } from '../constants/shiftContent'

const DAY_MS = 5000
const mentorById = Object.fromEntries(V1_MENTOR_LIST.map((m) => [m.id, m]))

/* ---------- One day of the week ---------- */

function Day({ day, open, onOpen, playing }) {
  const t = V1_SKILL_TYPES[day.type]
  const mentor = mentorById[day.mentor]

  return (
    <li className={`relative overflow-hidden rounded-2xl transition-colors duration-300 ${open ? 'bg-white shadow-card ring-1 ring-line' : 'hover:bg-white/70'}`}>
      <button type="button" aria-expanded={open} onClick={onOpen} className="flex w-full items-center gap-4 px-4 py-3 text-left">
        <span
          className={`grid size-11 shrink-0 place-items-center rounded-xl font-mono text-[12px] font-bold uppercase transition-colors duration-300 ${
            open ? 'bg-ink-900 text-white' : 'bg-white text-ink-500 ring-1 ring-line'
          }`}
        >
          {day.day}
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex items-center gap-2">
            <span className={`size-1.5 shrink-0 rounded-full ${t.dot}`} />
            <span className="truncate text-[15px] font-semibold text-ink-900">{day.title}</span>
          </span>
          <span className="mt-0.5 flex items-center gap-1.5 text-[12.5px] text-ink-400">
            <LuClock aria-hidden className="size-3" />
            {day.time} · {day.mode}
          </span>
        </span>
        <img src={mentor.thumb} alt="" loading="lazy" decoding="async" className="size-8 shrink-0 rounded-full object-cover object-[50%_20%] ring-2 ring-white" />
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="detail"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE_LUXE }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 pl-[76px]">
              <p className="text-[14px] leading-relaxed text-ink-500">{day.what}</p>
              <p className="mt-3 flex items-start gap-2 rounded-xl bg-surface-soft px-3 py-2.5 text-[13.5px] leading-snug ring-1 ring-line">
                <LuArrowRight aria-hidden className="mt-0.5 size-3.5 shrink-0 text-growth-600" />
                <span>
                  <span className="font-semibold text-ink-900">{V1_LEARN.outcome}: </span>
                  <span className="text-ink-700">{day.outcome}</span>
                </span>
              </p>
              <p className="mt-3 text-[12.5px] text-ink-400">
                {V1_LEARN.ledBy} <span className="font-semibold text-ink-700">{mentor.name}</span>
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Time left before the next day opens */}
      {open && playing && (
        <motion.span
          aria-hidden
          className="absolute bottom-0 left-0 h-[3px] bg-gradient-to-r from-brand-500 to-growth-500"
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: DAY_MS / 1000, ease: 'linear' }}
        />
      )}
    </li>
  )
}

/* ---------- Section ---------- */

function HowYouLearn() {
  const { eyebrow, title, titleAccent, text, image, badges, batch, weekLabel } = V1_LEARN
  const stageRef = useRef(null)
  const inView = useInView(stageRef, { margin: '-25% 0px -25% 0px' })
  const reduceMotion = useReducedMotion()
  const [active, setActive] = useState(0)
  const [auto, setAuto] = useState(true)
  const [hold, setHold] = useState(false)
  const playing = inView && auto && !hold && !reduceMotion

  // Walks through the week on its own while on screen, until the visitor picks a day
  useEffect(() => {
    if (!playing) return
    const t = setTimeout(() => setActive((a) => (a + 1) % V1_WEEK.length), DAY_MS)
    return () => clearTimeout(t)
  }, [playing, active])

  const pick = (i) => {
    setAuto(false)
    setActive(i)
  }

  return (
    <section id="how-you-learn" aria-labelledby="v1-learn-title" className="relative overflow-x-clip bg-surface-soft px-5 py-20 sm:px-8 lg:py-28">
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
            <h2 id="v1-learn-title" className="mt-5 text-[length:clamp(1.85rem,3.2vw,2.75rem)] leading-[1.06] font-bold tracking-[-0.03em]">
              <span className="block">{title}</span>
              <span className="text-gradient-brand block pb-1">{titleAccent}</span>
            </h2>
          </div>
          <p className="max-w-lg text-base leading-relaxed text-ink-500 lg:justify-self-end lg:text-[17px]">{text}</p>
        </motion.div>

        <div ref={stageRef} className="mx-auto mt-12 grid w-full gap-6 lg:mt-14 lg:h-[652px] lg:w-4/5 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-8">
          {/* The office */}
          <motion.figure
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, ease: EASE_LUXE }}
            className="relative min-h-[320px] overflow-hidden rounded-[28px] shadow-[0_30px_80px_-36px_rgb(15_43_66/0.45)] ring-1 ring-line"
          >
            <img src={image.src} alt={image.alt} loading="lazy" width="1672" height="941" className="absolute inset-0 size-full object-cover object-[60%_50%]" />
            <span aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink-900/80 to-transparent" />

            <span className="absolute top-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-[12px] font-semibold text-ink-900 backdrop-blur">
              <LuUsers aria-hidden className="size-3.5 text-brand-600" />
              {batch}
            </span>
            <figcaption className="absolute inset-x-4 bottom-4 flex flex-wrap gap-2">
              {badges.map((b) => (
                <span key={b} className="rounded-full bg-white/15 px-3 py-1.5 text-[12px] font-semibold text-white ring-1 ring-white/25 backdrop-blur-md">
                  {b}
                </span>
              ))}
            </figcaption>
          </motion.figure>

          {/* The week */}
          <div onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
            <p className="px-1 font-mono text-[10px] tracking-[0.16em] text-ink-400 uppercase">{weekLabel}</p>
            <ul className="mt-3 flex flex-col gap-1.5">
              {V1_WEEK.map((d, i) => (
                <Day key={d.day} day={d} open={i === active} onOpen={() => pick(i)} playing={playing} />
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HowYouLearn
