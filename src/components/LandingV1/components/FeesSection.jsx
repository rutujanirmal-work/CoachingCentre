import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react'
import { LuArrowRight, LuShieldCheck } from 'react-icons/lu'
import { SiWhatsapp } from 'react-icons/si'
import { EASE_LUXE } from '../../common/animations/variants'
import { BRAND, COURSE, SECTION_IDS, whatsappLink } from '../../common/constants/siteInfo'
import { V1_FEES, V1_PLANS } from '../constants/feesContent'

const inr = (n) => `₹${Math.round(n).toLocaleString('en-IN')}`

/* ---------- Route line: YOU → PRO ---------- */

function Route() {
  const { from, to, duration } = V1_FEES.pass
  const reduceMotion = useReducedMotion()
  return (
    <div className="mt-6 grid grid-cols-[auto_1fr_auto] items-center gap-4 sm:gap-6">
      <div>
        <p className="font-display text-[40px] leading-none font-bold tracking-[-0.03em] sm:text-[52px]">{from.code}</p>
        <p className="mt-1.5 text-[12px] text-ink-400">{from.label}</p>
      </div>
      <div className="relative flex flex-col items-center gap-2 pb-5">
        <span className="font-mono text-[10px] tracking-[0.16em] whitespace-nowrap text-ink-400 uppercase">{duration}</span>
        <span className="relative block h-px w-full border-t-2 border-dashed border-ink-900/20">
          <motion.span
            aria-hidden
            className="absolute -top-[5px] left-0 size-2 rounded-full bg-gradient-to-r from-brand-500 to-growth-500 shadow-[0_0_12px_rgb(34_197_94/0.7)]"
            animate={reduceMotion ? undefined : { left: ['0%', '100%'] }}
            transition={{ duration: 3.2, ease: 'easeInOut', repeat: Infinity, repeatDelay: 0.6 }}
          />
        </span>
      </div>
      <div className="text-right">
        <p className="text-gradient-brand font-display text-[40px] leading-none font-bold tracking-[-0.03em] sm:text-[52px]">{to.code}</p>
        <p className="mt-1.5 text-[12px] text-ink-400">{to.label}</p>
      </div>
    </div>
  )
}

/* ---------- Seat map: 30 seats, the taken ones dimmed ---------- */

function SeatMap() {
  const { left, total, mapLabel } = V1_FEES.stub
  const taken = total - left
  return (
    <div role="img" aria-label={mapLabel(left, total)} className="grid grid-cols-10 gap-1.5">
      {Array.from({ length: total }, (_, i) => (
        <motion.span
          key={i}
          className={`block aspect-square rounded-[4px] ${i < taken ? 'bg-white/25' : 'bg-white shadow-[0_0_10px_rgb(255_255_255/0.5)]'}`}
          initial={{ opacity: 0, scale: 0.4 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35, delay: 0.2 + i * 0.025, ease: EASE_LUXE }}
        />
      ))}
    </div>
  )
}

/* ---------- The admission pass ---------- */

function AdmissionPass() {
  const { pass, stub } = V1_FEES
  const [planId, setPlanId] = useState('full')
  const plan = V1_PLANS.find((p) => p.id === planId)
  const reduceMotion = useReducedMotion()

  // Gentle 3D tilt that follows the pointer
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-4, 4]), { stiffness: 140, damping: 18 })
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [3, -3]), { stiffness: 140, damping: 18 })

  const onMove = (e) => {
    if (reduceMotion) return
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }
  const onLeave = () => {
    mx.set(0)
    my.set(0)
  }

  return (
    <div className="[perspective:1600px]">
      <motion.article
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={{ rotateX, rotateY }}
        aria-label={pass.brand}
        className="relative flex flex-col drop-shadow-[0_40px_60px_rgb(0_0_0/0.45)] lg:flex-row"
      >
        {/* Main part */}
        <div className="flex-1 rounded-t-[28px] bg-white p-6 text-ink-900 sm:p-8 lg:rounded-l-[28px] lg:rounded-tr-none">
          <div className="flex items-center justify-between gap-4">
            <span className="flex items-center gap-2.5">
              <img src={BRAND.logo} alt={BRAND.name} className="h-7 w-auto" />
              <span className="font-mono text-[10px] tracking-[0.18em] whitespace-nowrap text-ink-400 uppercase">{pass.brand}</span>
            </span>
            <span className="hidden font-mono text-[11px] whitespace-nowrap text-ink-400 sm:inline">No. {pass.number}</span>
          </div>

          <Route />

          <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-y border-dashed border-line py-5 sm:grid-cols-4">
            {pass.fields.map((f) => (
              <div key={f.label}>
                <dt className="font-mono text-[9.5px] tracking-[0.16em] text-ink-400 uppercase">{f.label}</dt>
                <dd className="mt-1 text-[14px] font-semibold">{f.value}</dd>
              </div>
            ))}
          </dl>

          {/* Fare */}
          <div className="mt-5 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-[9.5px] tracking-[0.16em] text-ink-400 uppercase">{pass.fareLabel}</p>
              <div role="radiogroup" aria-label={pass.fareLabel} className="mt-2.5 inline-flex rounded-full bg-surface-soft p-1 ring-1 ring-line">
                {V1_PLANS.map((p) => {
                  const on = p.id === planId
                  return (
                    <button
                      key={p.id}
                      type="button"
                      role="radio"
                      aria-checked={on}
                      onClick={() => setPlanId(p.id)}
                      className={`relative rounded-full px-3 py-2 text-[12.5px] font-semibold whitespace-nowrap transition-colors sm:px-4 ${on ? 'text-white' : 'text-ink-500 hover:text-ink-900'}`}
                    >
                      {on && <motion.span layoutId="fare-pill" className="absolute inset-0 rounded-full bg-ink-900" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
                      <span className="relative">{p.label}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="min-h-[74px] sm:text-right">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={plan.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3, ease: EASE_LUXE }}
                >
                  <p className="flex items-baseline gap-1.5 sm:justify-end">
                    {plan.tag && (
                      <span className="mr-1 self-center rounded-full bg-growth-500/12 px-2 py-0.5 font-mono text-[9.5px] font-bold tracking-[0.12em] text-growth-700 uppercase">
                        {plan.tag}
                      </span>
                    )}
                    <span className="font-display text-[38px] leading-none font-bold tracking-[-0.03em] tabular-nums">{plan.price}</span>
                    <span className="text-[13px] text-ink-400">{plan.per}</span>
                  </p>
                  <p className="mt-1.5 text-[12.5px] text-ink-500">{plan.detail}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <p className="mt-5 text-[12px] leading-relaxed text-ink-400">
            <span className="font-mono text-[9.5px] tracking-[0.16em] uppercase">{pass.includesLabel}: </span>
            {pass.includes.join(' · ')}
          </p>
        </div>

        {/* Tear-off stub */}
        <div className="relative flex flex-col gap-5 overflow-hidden rounded-b-[28px] bg-gradient-to-br from-brand-600 via-brand-700 to-growth-600 p-6 text-white sm:p-7 lg:w-[280px] lg:rounded-r-[28px] lg:rounded-bl-none">
          {/* Perforation notches, cut in the page colour */}
          <span aria-hidden className="absolute -top-3.5 -left-3.5 size-7 rounded-full bg-ink-900" />
          <span aria-hidden className="absolute -top-3.5 -right-3.5 size-7 rounded-full bg-ink-900 lg:hidden" />
          <span aria-hidden className="absolute -bottom-3.5 -left-3.5 hidden size-7 rounded-full bg-ink-900 lg:block" />
          <span aria-hidden className="absolute inset-x-6 top-0 border-t-2 border-dashed border-white/40 lg:inset-x-auto lg:inset-y-6 lg:left-0 lg:border-t-0 lg:border-l-2" />

          <div className="flex items-end justify-between">
            <div>
              <p className="font-mono text-[9.5px] tracking-[0.16em] text-white/70 uppercase">{stub.seatsLabel}</p>
              <p className="mt-1 font-display text-[44px] leading-none font-bold tabular-nums">
                {stub.left}
                <span className="text-[18px] text-white/60"> / {stub.total}</span>
              </p>
            </div>
            <span className="text-right text-[11.5px] leading-tight text-white/75">
              Batch
              <br />
              <span className="font-semibold text-white">{COURSE.nextBatch}</span>
            </span>
          </div>

          <SeatMap />

          <span aria-hidden className="block h-10 rounded-sm bg-[repeating-linear-gradient(90deg,#fff_0_2px,transparent_2px_4px,#fff_4px_5px,transparent_5px_9px,#fff_9px_12px,transparent_12px_14px)] opacity-80" />

          <div className="mt-auto flex flex-col gap-2.5">
            <a
              href={`#${SECTION_IDS.enquire}`}
              className="group inline-flex items-center justify-between gap-2 rounded-full bg-white py-2.5 pr-2.5 pl-5 text-sm font-semibold text-ink-900 transition hover:bg-night-100"
            >
              {stub.cta}
              <span className="grid size-7 place-items-center rounded-full bg-ink-900 text-white transition-transform duration-300 group-hover:-rotate-45">
                <LuArrowRight aria-hidden className="size-4" />
              </span>
            </a>
            <a
              href={whatsappLink(stub.ctaAltMessage(plan.label))}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 py-1 text-[13px] font-semibold text-white/90 transition hover:text-white"
            >
              <SiWhatsapp aria-hidden className="size-4" />
              {stub.ctaAlt}
            </a>
          </div>
        </div>
      </motion.article>
    </div>
  )
}

/* ---------- Payback slider ---------- */

function PaybackSlider() {
  const { roi, trust } = V1_FEES
  const [n, setN] = useState(roi.start)
  const earnRef = useRef(null)
  const prev = useRef(roi.start * roi.project)
  const earned = n * roi.project
  const multiple = earned / COURSE.fee
  const breakEven = Math.ceil(COURSE.fee / roi.project)
  const fill = ((n - roi.min) / (roi.max - roi.min)) * 100

  // Rolls the earnings number to the new value
  useEffect(() => {
    const node = earnRef.current
    if (!node) return
    const controls = animate(prev.current, earned, {
      duration: 0.5,
      ease: 'easeOut',
      onUpdate: (v) => {
        node.textContent = inr(v)
      },
    })
    prev.current = earned
    return () => controls.stop()
  }, [earned])

  return (
    <div className="mt-6 grid gap-6 rounded-[24px] bg-white/[0.04] p-6 ring-1 ring-white/10 sm:p-7 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-10">
      <div>
        <div className="flex items-baseline justify-between gap-4">
          <label htmlFor="roi-clients" className="text-[14px] font-semibold text-white">
            {roi.label}
          </label>
          <span className="font-display text-[28px] leading-none font-bold text-white tabular-nums">{n}</span>
        </div>
        <input
          id="roi-clients"
          type="range"
          min={roi.min}
          max={roi.max}
          value={n}
          onChange={(e) => setN(Number(e.target.value))}
          style={{ background: `linear-gradient(90deg, var(--color-brand-500) 0%, var(--color-growth-500) ${fill}%, rgb(255 255 255 / 0.12) ${fill}%)` }}
          className="mt-4 h-2 w-full cursor-pointer appearance-none rounded-full [&::-moz-range-thumb]:size-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-white [&::-webkit-slider-thumb]:size-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-[0_0_0_6px_rgb(255_255_255/0.15)]"
        />
        <div className="mt-2 flex justify-between font-mono text-[10px] text-night-100/50">
          <span>{roi.min}</span>
          <span>{roi.hint}</span>
          <span>{roi.max}</span>
        </div>
      </div>

      <dl className="grid grid-cols-3 gap-4 lg:gap-8">
        <div>
          <dt className="font-mono text-[9.5px] tracking-[0.16em] text-night-100/60 uppercase">{roi.earnLabel}</dt>
          <dd ref={earnRef} className="text-gradient-brand-dark mt-1.5 font-display text-[22px] leading-none font-bold whitespace-nowrap tabular-nums sm:text-[26px]">
            {inr(earned)}
          </dd>
        </div>
        <div>
          <dt className="font-mono text-[9.5px] tracking-[0.16em] text-night-100/60 uppercase">{roi.returnLabel}</dt>
          <dd className="mt-1.5 font-display text-[22px] leading-none font-bold text-white tabular-nums sm:text-[26px]">{multiple.toFixed(1)}×</dd>
        </div>
        <div>
          <dt className="font-mono text-[9.5px] tracking-[0.16em] text-night-100/60 uppercase">{roi.recoveredLabel}</dt>
          <dd className={`mt-1.5 font-display text-[15px] leading-tight font-bold sm:text-[16px] ${n >= breakEven ? 'text-growth-500' : 'text-night-100/70'}`}>
            {n >= breakEven ? `After client ${breakEven}` : 'Not yet'}
          </dd>
        </div>
      </dl>

      <div className="flex flex-col gap-2 border-t border-white/10 pt-4 text-[12px] text-night-100/60 sm:flex-row sm:items-center sm:justify-between lg:col-span-2">
        <span>{roi.note}</span>
        <span className="flex items-center gap-1.5 text-night-100/85">
          <LuShieldCheck aria-hidden className="size-4 shrink-0 text-growth-500" />
          {trust}
        </span>
      </div>
    </div>
  )
}

/* ---------- Section ---------- */

function FeesSection() {
  const { eyebrow, title, titleAccent, text } = V1_FEES

  return (
    <section id={SECTION_IDS.fees} aria-labelledby="v1-fees-title" className="relative overflow-hidden bg-ink-900 px-5 py-20 text-white sm:px-8 lg:py-28">
      {/* Backdrop: soft glows and a faint grid */}
      <span aria-hidden className="pointer-events-none absolute top-1/3 left-1/2 size-[720px] -translate-x-1/2 rounded-full bg-brand-600/20 blur-[140px]" />
      <span aria-hidden className="pointer-events-none absolute -right-40 bottom-0 size-[420px] rounded-full bg-growth-500/15 blur-[120px]" />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgb(255_255_255/0.04)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.04)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)] bg-[size:56px_56px]"
      />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, ease: EASE_LUXE }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="inline-flex items-center gap-3 font-mono text-[11px] tracking-[var(--tracking-label)] text-growth-500 uppercase">
            <span aria-hidden className="h-px w-8 bg-growth-500/50" />
            {eyebrow}
            <span aria-hidden className="h-px w-8 bg-growth-500/50" />
          </p>
          <h2 id="v1-fees-title" className="mt-5 text-[length:clamp(1.85rem,3.4vw,3rem)] leading-[1.06] font-bold tracking-[-0.03em] text-white">
            <span className="block">{title}</span>
            <span className="text-gradient-brand-dark block pb-1">{titleAccent}</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-night-100/80 lg:text-[17px]">{text}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1, ease: EASE_LUXE }}
          className="mx-auto mt-14 w-full lg:w-4/5"
        >
          <AdmissionPass />
          <PaybackSlider />
        </motion.div>
      </div>
    </section>
  )
}

export default FeesSection
