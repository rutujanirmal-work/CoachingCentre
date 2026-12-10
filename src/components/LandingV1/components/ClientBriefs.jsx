import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, animate, motion, useInView, useReducedMotion } from 'motion/react'
import { LuArrowRight, LuMail } from 'react-icons/lu'
import { SiInstagram, SiWhatsapp } from 'react-icons/si'
import { EASE_LUXE } from '../../common/animations/variants'
import { SECTION_IDS } from '../../common/constants/siteInfo'
import { V1_BRIEF_CATEGORIES, V1_BRIEF_LIST, V1_BRIEFS } from '../constants/briefsContent'
import { V1_SKILL_TYPES } from '../constants/shiftContent'

const BRIEF_MS = 7000

const CHANNELS = {
  whatsapp: { Icon: SiWhatsapp, color: '#25D366', label: 'WhatsApp' },
  instagram: { Icon: SiInstagram, color: '#E4405F', label: 'Instagram DM' },
  email: { Icon: LuMail, color: '#147db5', label: 'Email' },
}

const AVATAR = {
  bots: 'from-brand-600 to-brand-400',
  crm: 'from-growth-600 to-growth-400',
  growth: 'from-[#e4405f] to-[#f59e0b]',
  apps: 'from-[#7c4ddb] to-[#a78bfa]',
}

const initials = (name) =>
  name
    .split(/\s+/)
    .filter((w) => /^[A-Za-z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join('')

function Avatar({ brief, size = 'size-10 text-sm' }) {
  return (
    <span className={`grid shrink-0 place-items-center rounded-full bg-gradient-to-br font-bold text-white ${AVATAR[brief.cat]} ${size}`}>
      {initials(brief.client)}
    </span>
  )
}

/* ---------- Filters ---------- */

function Filters({ cat, onPick }) {
  const items = [{ id: 'all', label: V1_BRIEFS.all }, ...V1_BRIEF_CATEGORIES]
  return (
    <div role="tablist" aria-label="Filter briefs" className="-mx-1 -my-1 flex min-w-0 gap-1.5 overflow-x-auto p-1 [scrollbar-width:none]">
      {items.map(({ id, label, Icon }) => {
        const on = id === cat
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
                layoutId="v1-briefs-filter"
                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                className="absolute inset-0 -z-10 rounded-full bg-ink-900"
              />
            )}
            {Icon && <Icon aria-hidden className="size-4" />}
            {label}
          </button>
        )
      })}
    </div>
  )
}

/* ---------- Inbox ---------- */

function Inbox({ briefs, active, onPick, playing }) {
  const listRef = useRef(null)

  // Keep the open brief in view inside the list (sideways on phones, up/down on desktop)
  useEffect(() => {
    const list = listRef.current
    const item = list?.querySelector('[aria-current="true"]')
    if (!list || !item) return
    if (list.scrollWidth > list.clientWidth + 2) {
      list.scrollTo({ left: item.offsetLeft - 8, behavior: 'smooth' })
    } else {
      list.scrollTo({ top: item.offsetTop - list.clientHeight / 2 + item.clientHeight / 2, behavior: 'smooth' })
    }
  }, [active, briefs])

  return (
    <div className="flex min-h-0 min-w-0 flex-col overflow-hidden rounded-[24px] bg-white ring-1 ring-line shadow-card">
      <div className="flex items-center justify-between border-b border-line px-5 py-4">
        <p className="font-display text-[15px] font-bold tracking-tight text-ink-900">{V1_BRIEFS.inboxLabel}</p>
        <span className="rounded-full bg-brand-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-brand-700">{briefs.length}</span>
      </div>
      <ul
        ref={listRef}
        className="relative flex min-h-0 flex-1 gap-2 overflow-x-auto p-2 [scrollbar-width:thin] lg:flex-col lg:gap-1 lg:overflow-x-hidden lg:overflow-y-auto"
      >
        {briefs.map((b) => {
          const on = b.id === active
          const ch = CHANNELS[b.channel]
          return (
            <li key={b.id} className="w-[280px] shrink-0 lg:w-auto">
              <button
                type="button"
                aria-current={on}
                onClick={() => onPick(b.id)}
                className={`relative flex w-full gap-3 overflow-hidden rounded-2xl p-3 text-left transition-colors duration-300 ${
                  on ? 'bg-brand-50 ring-1 ring-brand-200' : 'ring-1 ring-line hover:bg-surface-soft lg:ring-0'
                }`}
              >
                <Avatar brief={b} />
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-2">
                    <span className="truncate text-[14px] font-semibold text-ink-900">{b.client}</span>
                    <ch.Icon aria-label={ch.label} className="size-3.5 shrink-0" style={{ color: ch.color }} />
                    <span className="ml-auto shrink-0 font-mono text-[10px] text-ink-400">{b.month}</span>
                  </span>
                  <span className="mt-0.5 line-clamp-2 text-[13px] leading-snug text-ink-500">{b.message}</span>
                </span>
                {/* Time left before the next brief opens */}
                {on && playing && (
                  <motion.span
                    key={b.id}
                    aria-hidden
                    className="absolute bottom-0 left-0 h-[3px] bg-gradient-to-r from-brand-500 to-growth-500"
                    initial={{ width: '0%' }}
                    animate={{ width: '100%' }}
                    transition={{ duration: BRIEF_MS / 1000, ease: 'linear' }}
                  />
                )}
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

/* ---------- Delivery card for one brief ---------- */

function Delivery({ brief }) {
  const d = V1_BRIEFS.delivery
  const ch = CHANNELS[brief.channel]
  const cat = V1_BRIEF_CATEGORIES.find((c) => c.id === brief.cat)

  return (
    <motion.article
      key={brief.id}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8, transition: { duration: 0.2 } }}
      transition={{ duration: 0.5, ease: EASE_LUXE }}
      className="relative flex h-full flex-col p-6 sm:p-7"
    >
      {/* Client */}
      <header className="flex flex-wrap items-center gap-4">
        <Avatar brief={brief} size="size-12 text-base" />
        <div className="min-w-0 flex-1">
          <h3 className="font-display text-xl font-bold tracking-tight text-ink-900">{brief.client}</h3>
          <p className="text-sm text-ink-500">
            {brief.type} · {cat.label}
          </p>
        </div>
        <div className="flex items-center gap-3">
          {/* Delivered stamp */}
          <motion.span
            aria-hidden
            initial={{ opacity: 0, scale: 1.8, rotate: -20 }}
            animate={{ opacity: 1, scale: 1, rotate: -8 }}
            transition={{ type: 'spring', stiffness: 300, damping: 14, delay: 2.1 }}
            className="hidden rounded-lg border-2 border-growth-500 px-2.5 py-0.5 font-mono text-[11px] font-bold tracking-[0.2em] text-growth-600 uppercase sm:block"
          >
            {d.delivered} ✓
          </motion.span>
          <span className="rounded-full bg-ink-900 px-3 py-1 font-mono text-[10px] tracking-[0.14em] text-white uppercase">{brief.month}</span>
        </div>
      </header>

      {/* The brief, as it came in */}
      <div className="mt-5">
        <p className="flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-ink-400 uppercase">
          {d.brief}
          <span className="flex items-center gap-1 normal-case tracking-normal">
            · <ch.Icon aria-hidden className="size-3" style={{ color: ch.color }} /> {ch.label}
          </span>
        </p>
        <motion.blockquote
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.15 }}
          className="mt-2 rounded-2xl rounded-tl-sm bg-surface-soft px-5 py-4 text-[16px] leading-relaxed text-ink-700 ring-1 ring-line"
        >
          “{brief.message}”
        </motion.blockquote>
      </div>

      <div className="mt-5 flex flex-1 flex-col gap-5">
        {/* How you'll solve it: the skills this brief teaches */}
        <div>
          <p className="font-mono text-[10px] tracking-[0.16em] text-ink-400 uppercase">{d.learn}</p>
          <ol className="mt-3 grid gap-x-6 gap-y-3.5 md:grid-cols-2">
            {brief.learn.map((l, i) => {
              const t = V1_SKILL_TYPES[l.type]
              return (
                <motion.li
                  key={l.skill}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, ease: EASE_LUXE, delay: 0.4 + i * 0.18 }}
                  className="flex gap-3"
                >
                  <span className={`mt-0.5 grid size-6 shrink-0 place-items-center rounded-full font-mono text-[11px] font-bold ring-1 ${t.chip}`}>
                    {i + 1}
                  </span>
                  <span className="min-w-0">
                    <span className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                      <span className="text-[15px] font-semibold text-ink-900">{l.skill}</span>
                      <span className="flex items-center gap-1 text-[11px] text-ink-400">
                        <span className={`size-1.5 rounded-full ${t.dot}`} />
                        {t.label}
                      </span>
                    </span>
                    <span className="mt-0.5 block text-[13.5px] leading-snug text-ink-500">{l.how}</span>
                  </span>
                </motion.li>
              )
            })}
          </ol>
        </div>

        {/* What it changes for the business, in one strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE_LUXE, delay: 1.1 }}
          className="relative mt-auto flex flex-col gap-4 overflow-hidden rounded-2xl bg-ink-900 px-6 py-5 text-white sm:flex-row sm:items-center sm:justify-between"
        >
          <span aria-hidden className="pointer-events-none absolute -top-16 -right-10 size-44 rounded-full bg-growth-500/25 blur-3xl" />
          <span aria-hidden className="pointer-events-none absolute -bottom-20 left-1/3 size-44 rounded-full bg-brand-500/20 blur-3xl" />
          <div className="relative">
            <p className="font-mono text-[10px] tracking-[0.16em] text-growth-400 uppercase">{d.impact}</p>
            <p className="mt-1 font-display text-lg leading-snug font-bold">{brief.metric}</p>
          </div>
          <div className="relative flex items-end gap-5">
            <div>
              <p className="font-mono text-[10px] tracking-[0.14em] text-night-300 uppercase">{d.before}</p>
              <p className="font-display text-2xl font-bold text-night-300 line-through decoration-[#dc3d43] decoration-2">{brief.before}</p>
            </div>
            <LuArrowRight aria-hidden className="mb-2 size-5 text-night-300" />
            <div>
              <p className="font-mono text-[10px] tracking-[0.14em] text-growth-400 uppercase">{d.after}</p>
              <motion.p
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: 'spring', stiffness: 260, damping: 16, delay: 1.5 }}
                className="text-gradient-brand-dark origin-left pb-0.5 font-display text-4xl leading-none font-bold"
              >
                {brief.after}
              </motion.p>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.article>
  )
}

/* ---------- Portfolio strip: all 12 deliveries at a glance ---------- */

function PortfolioStrip() {
  const { footer } = V1_BRIEFS
  const ref = useRef(null)
  const countRef = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.4 })
  const reduceMotion = useReducedMotion()

  // Count up to 12 as the strip comes into view
  useEffect(() => {
    if (!inView || reduceMotion || !countRef.current) return
    const ctrl = animate(0, Number(footer.count), {
      duration: 1.6,
      ease: 'easeOut',
      onUpdate: (v) => {
        if (countRef.current) countRef.current.textContent = String(Math.round(v)).padStart(2, '0')
      },
    })
    return () => ctrl.stop()
  }, [inView, reduceMotion, footer.count])

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, ease: EASE_LUXE }}
      className="relative mx-auto mt-10 flex w-full flex-col gap-6 overflow-hidden rounded-[24px] bg-ink-900 px-6 py-6 text-white sm:px-8 lg:w-4/5 lg:flex-row lg:items-center lg:gap-8"
    >
      <span aria-hidden className="pointer-events-none absolute -top-24 -left-16 size-60 rounded-full bg-brand-500/25 blur-3xl" />
      <span aria-hidden className="pointer-events-none absolute -right-16 -bottom-24 size-60 rounded-full bg-growth-500/20 blur-3xl" />

      {/* Count + the 12 clients as a stack of avatars */}
      <div className="relative flex shrink-0 items-center gap-4">
        <span ref={countRef} className="text-gradient-brand-dark font-display text-6xl leading-none font-bold tabular-nums">
          {footer.count}
        </span>
        <div>
          <p className="font-display text-[17px] leading-tight font-bold">{footer.label}</p>
          <ul aria-hidden className="mt-2 flex">
            {V1_BRIEF_LIST.map((b, i) => (
              <motion.li
                key={b.id}
                initial={{ opacity: 0, x: -6 }}
                animate={inView ? { opacity: 1, x: 0 } : undefined}
                transition={{ duration: 0.3, delay: 0.3 + i * 0.06 }}
                className={`-ml-1.5 first:ml-0 ${i >= 8 ? 'hidden sm:block' : ''}`}
              >
                <Avatar brief={b} size="size-6 text-[8px] ring-2 ring-ink-900" />
              </motion.li>
            ))}
          </ul>
        </div>
      </div>

      <p className="relative text-[14.5px] leading-relaxed text-night-100/80 lg:flex-1">{footer.text}</p>

      <a
        href={`#${SECTION_IDS.enquire}`}
        className="group relative inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-gradient-to-r from-brand-600 to-growth-500 py-2.5 pr-2.5 pl-5 text-sm font-semibold text-white shadow-primary transition hover:brightness-110 lg:self-auto"
      >
        {footer.cta}
        <span className="grid size-7 place-items-center rounded-full bg-white text-ink-900 transition-transform duration-300 group-hover:-rotate-45">
          <LuArrowRight aria-hidden className="size-4" />
        </span>
      </a>
    </motion.div>
  )
}

/* ---------- Section ---------- */

function ClientBriefs() {
  const { eyebrow, title, titleAccent, text, illustration } = V1_BRIEFS
  const stageRef = useRef(null)
  const inView = useInView(stageRef, { margin: '-25% 0px -25% 0px' })
  const reduceMotion = useReducedMotion()
  const [cat, setCat] = useState('all')
  const [active, setActive] = useState(V1_BRIEF_LIST[0].id)
  const [auto, setAuto] = useState(true)
  const [hold, setHold] = useState(false)

  const briefs = cat === 'all' ? V1_BRIEF_LIST : V1_BRIEF_LIST.filter((b) => b.cat === cat)
  const brief = briefs.find((b) => b.id === active) ?? briefs[0]
  const playing = inView && auto && !hold && !reduceMotion

  // Opens the next brief on its own while on screen, until the visitor picks one
  useEffect(() => {
    if (!playing) return
    const t = setTimeout(() => {
      const i = briefs.findIndex((b) => b.id === brief.id)
      setActive(briefs[(i + 1) % briefs.length].id)
    }, BRIEF_MS)
    return () => clearTimeout(t)
  }, [playing, brief, briefs])

  const pickCat = (id) => {
    setCat(id)
    const list = id === 'all' ? V1_BRIEF_LIST : V1_BRIEF_LIST.filter((b) => b.cat === id)
    setActive(list[0].id)
  }
  const pickBrief = (id) => {
    setAuto(false)
    setActive(id)
  }

  return (
    <section id="projects" aria-labelledby="v1-briefs-title" className="relative overflow-x-clip px-5 py-20 sm:px-8 lg:py-28">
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
            <h2 id="v1-briefs-title" className="mt-5 text-[length:clamp(1.85rem,3.2vw,2.75rem)] leading-[1.06] font-bold tracking-[-0.03em]">
              <span className="block">{title}</span>
              <span className="text-gradient-brand block pb-1">{titleAccent}</span>
            </h2>
          </div>
          <p className="max-w-lg text-base leading-relaxed text-ink-500 lg:justify-self-end lg:text-[17px]">{text}</p>
        </motion.div>

        <div ref={stageRef} className="mx-auto mt-12 w-full lg:mt-14 lg:w-4/5">
          <Filters cat={cat} onPick={pickCat} />

          <div
            onMouseEnter={() => setHold(true)}
            onMouseLeave={() => setHold(false)}
            className="mt-5 grid grid-cols-[minmax(0,1fr)] gap-4 lg:h-[546px] lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)] lg:gap-5"
          >
            <Inbox briefs={briefs} active={brief.id} onPick={pickBrief} playing={playing} />
            <div className="relative min-h-[600px] overflow-hidden rounded-[24px] bg-white shadow-[0_30px_80px_-36px_rgb(15_43_66/0.35)] ring-1 ring-line lg:min-h-0">
              <AnimatePresence mode="wait" initial={false}>
                <Delivery key={brief.id} brief={brief} />
              </AnimatePresence>
            </div>
          </div>

          <p className="mt-4 text-center font-mono text-[10px] tracking-[0.14em] text-ink-400 uppercase">{illustration}</p>
        </div>

        <PortfolioStrip />
      </div>
    </section>
  )
}

export default ClientBriefs
