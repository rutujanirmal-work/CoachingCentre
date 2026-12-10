import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { LuArrowRight, LuCheck, LuLock, LuPhone } from 'react-icons/lu'
import { SiWhatsapp } from 'react-icons/si'
import { EASE_LUXE } from '../../common/animations/variants'
import { BRAND, COURSE, SECTION_IDS, whatsappLink } from '../../common/constants/siteInfo'
import { V1_ENQUIRY } from '../constants/enquiryContent'

const BATCH_START = new Date(COURSE.nextBatchStart).getTime()

// The next four Saturdays: demo classes run on Saturdays
function nextSaturdays(count = 4) {
  const d = new Date()
  d.setHours(12, 0, 0, 0)
  d.setDate(d.getDate() + (((6 - d.getDay() + 7) % 7) || 7))
  return Array.from({ length: count }, (_, i) => {
    const day = new Date(d)
    day.setDate(d.getDate() + i * 7)
    return {
      id: day.toISOString().slice(0, 10),
      weekday: day.toLocaleDateString('en-IN', { weekday: 'short' }),
      date: day.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }),
      full: day.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' }),
    }
  })
}

/* ---------- Countdown to the batch start ---------- */

function Digit({ value }) {
  return (
    <span className="relative inline-flex h-[1em] overflow-hidden">
      <AnimatePresence initial={false} mode="popLayout">
        <motion.span
          key={value}
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.45, ease: EASE_LUXE }}
          className="block leading-none tabular-nums"
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

function Countdown() {
  const { countdownLabel, units, started } = V1_ENQUIRY
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [])

  const left = Math.max(0, BATCH_START - now)
  if (!left) return <p className="mt-8 text-[15px] font-semibold text-growth-500">{started}</p>

  const s = Math.floor(left / 1000)
  const parts = [Math.floor(s / 86400), Math.floor((s % 86400) / 3600), Math.floor((s % 3600) / 60), s % 60]

  return (
    <div className="mt-9">
      <p className="font-mono text-[10px] tracking-[0.16em] text-night-100/60 uppercase">{countdownLabel}</p>
      <div className="mt-3 grid grid-cols-4 gap-2 sm:gap-3" role="timer" aria-label={`${parts[0]} days ${parts[1]} hours left`}>
        {parts.map((v, i) => (
          <div key={units[i]} className="rounded-2xl bg-white/[0.06] px-2 py-4 text-center ring-1 ring-white/10 backdrop-blur">
            <p aria-hidden className="font-display text-[34px] font-bold text-white sm:text-[44px]">
              {String(v)
                .padStart(2, '0')
                .split('')
                .map((ch, k) => (
                  <Digit key={k} value={ch} />
                ))}
            </p>
            <p className="mt-2 font-mono text-[9.5px] tracking-[0.16em] text-night-100/60 uppercase">{units[i]}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ---------- Choice chips ---------- */

function Chips({ label, options, value, onChange, cols = '' }) {
  return (
    <fieldset>
      <legend className="font-mono text-[9.5px] tracking-[0.16em] text-ink-400 uppercase">{label}</legend>
      <div className={`mt-2.5 gap-2 ${cols || 'flex flex-wrap'}`}>
        {options.map((o) => {
          const on = o.id === value
          return (
            <button
              key={o.id}
              type="button"
              aria-pressed={on}
              onClick={() => onChange(o.id)}
              className={`rounded-xl px-3.5 py-2 text-[13px] font-semibold transition ${
                on ? 'bg-ink-900 text-white shadow-card' : 'bg-surface-soft text-ink-700 ring-1 ring-line hover:ring-brand-500/40'
              }`}
            >
              {o.node ?? o.id}
            </button>
          )
        })}
      </div>
    </fieldset>
  )
}

/* ---------- Booking form ---------- */

function BookingForm() {
  const { form, done, message } = V1_ENQUIRY
  const [days] = useState(() => nextSaturdays())
  const [day, setDay] = useState(days[0].id)
  const [mode, setMode] = useState(form.modes[0])
  const [time, setTime] = useState(form.slots[0])
  const [who, setWho] = useState(form.who[0])
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [sent, setSent] = useState(null)

  const pickedDay = days.find((d) => d.id === day)
  const field =
    'w-full rounded-xl bg-surface-soft px-4 py-3 text-[15px] text-ink-900 ring-1 ring-line outline-none placeholder:text-ink-400 focus:bg-white focus:ring-2 focus:ring-brand-500'

  const submit = (e) => {
    e.preventDefault()
    const link = whatsappLink(message({ name: name.trim(), phone, who, day: pickedDay.full, time, mode }))
    setSent(link)
    window.open(link, '_blank', 'noopener')
  }

  return (
    <div className="relative overflow-hidden rounded-[28px] bg-white p-6 text-ink-900 shadow-[0_40px_90px_-30px_rgb(0_0_0/0.6)] sm:p-8">
      <AnimatePresence mode="wait" initial={false}>
        {sent ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: EASE_LUXE }}
            className="flex min-h-[460px] flex-col items-center justify-center text-center lg:min-h-[597px]"
          >
            <motion.span
              className="grid size-20 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-growth-500 text-white shadow-primary"
              initial={{ scale: 0, rotate: -30 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 16, delay: 0.1 }}
            >
              <LuCheck aria-hidden className="size-9" strokeWidth={3} />
            </motion.span>
            <h3 className="mt-6 text-[24px] font-bold">{done.title(name.trim().split(' ')[0])}</h3>
            <p className="mt-2 rounded-full bg-surface-soft px-4 py-1.5 text-[13.5px] font-semibold text-ink-700 ring-1 ring-line">
              {pickedDay.weekday} {pickedDay.date} · {time} · {mode}
            </p>
            <p className="mt-4 max-w-sm text-[14.5px] leading-relaxed text-ink-500">{done.text}</p>
            <a
              href={sent}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-semibold text-white transition hover:brightness-105"
            >
              <SiWhatsapp aria-hidden className="size-4" />
              {done.reopen}
            </a>
            <button type="button" onClick={() => setSent(null)} className="mt-3 text-[13px] font-semibold text-ink-400 underline-offset-4 hover:text-ink-900 hover:underline">
              {done.edit}
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={submit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col gap-5"
          >
            <div>
              <h3 className="text-[22px] leading-tight font-bold">{form.title}</h3>
              <p className="mt-1 text-[14px] text-ink-500">{form.sub}</p>
            </div>

            <Chips
              label={form.dayLabel}
              value={day}
              onChange={setDay}
              cols="grid grid-cols-4"
              options={days.map((d) => ({
                id: d.id,
                node: (
                  <span className="flex flex-col items-center leading-tight">
                    <span className="text-[10px] font-medium uppercase opacity-70">{d.weekday}</span>
                    <span className="whitespace-nowrap">{d.date}</span>
                  </span>
                ),
              }))}
            />

            <div className="grid gap-5">
              <Chips label={form.modeLabel} value={mode} onChange={setMode} cols="grid grid-cols-2" options={form.modes.map((m) => ({ id: m }))} />
              <Chips label={form.timeLabel} value={time} onChange={setTime} cols="grid grid-cols-3" options={form.slots.map((s) => ({ id: s }))} />
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2">
              <label className="sr-only" htmlFor="v1-enq-name">
                {form.name}
              </label>
              <input
                id="v1-enq-name"
                required
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={form.name}
                className={field}
              />
              <label className="sr-only" htmlFor="v1-enq-phone">
                {form.phone}
              </label>
              <input
                id="v1-enq-phone"
                required
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                pattern="[6-9][0-9]{9}"
                title={form.phoneHint}
                maxLength={10}
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                placeholder={form.phone}
                className={field}
              />
            </div>

            <Chips label={form.whoLabel} value={who} onChange={setWho} options={form.who.map((w) => ({ id: w }))} />

            <div>
              <button
                type="submit"
                className="group inline-flex w-full items-center justify-between gap-2 rounded-full bg-gradient-to-r from-brand-600 to-growth-500 py-3 pr-3 pl-6 text-[15px] font-semibold text-white shadow-primary transition hover:brightness-110"
              >
                {form.submit}
                <span className="grid size-8 place-items-center rounded-full bg-white text-ink-900 transition-transform duration-300 group-hover:-rotate-45">
                  <LuArrowRight aria-hidden className="size-4" />
                </span>
              </button>
              <p className="mt-3 flex items-center justify-center gap-1.5 text-[12px] text-ink-400">
                <LuLock aria-hidden className="size-3" />
                {form.privacy}
              </p>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}

/* ---------- Section ---------- */

function EnquirySection() {
  const { eyebrow, title, titleAccent, text, promises, seats, call } = V1_ENQUIRY

  return (
    <section id={SECTION_IDS.enquire} aria-labelledby="v1-enquire-title" className="relative overflow-hidden bg-ink-900 px-5 py-20 text-white sm:px-8 lg:py-28">
      {/* Aurora backdrop */}
      <motion.span
        aria-hidden
        className="pointer-events-none absolute -top-40 -left-32 size-[560px] rounded-full bg-brand-600/30 blur-[130px]"
        animate={{ x: [0, 60, 0], y: [0, 40, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.span
        aria-hidden
        className="pointer-events-none absolute -right-32 -bottom-40 size-[520px] rounded-full bg-growth-500/20 blur-[130px]"
        animate={{ x: [0, -50, 0], y: [0, -30, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="relative mx-auto grid w-full max-w-7xl gap-12 lg:w-4/5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-center lg:gap-14">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: EASE_LUXE }}
        >
          <p className="flex items-center gap-3 font-mono text-[11px] tracking-[var(--tracking-label)] text-growth-500 uppercase">
            <span aria-hidden className="h-px w-8 bg-growth-500/50" />
            {eyebrow}
          </p>
          <h2 id="v1-enquire-title" className="mt-5 text-[length:clamp(2.1rem,4vw,3.4rem)] leading-[1.02] font-bold tracking-[-0.035em] text-white">
            <span className="block">{title}</span>
            <span className="text-gradient-brand-dark block pb-1">{titleAccent}</span>
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-night-100/80 lg:text-[17px]">{text}</p>

          <Countdown />

          <ul className="mt-8 flex flex-col gap-2.5">
            {promises.map((p) => (
              <li key={p} className="flex items-center gap-3 text-[14.5px] text-night-100">
                <span className="grid size-5 shrink-0 place-items-center rounded-full bg-growth-500/15 text-growth-500">
                  <LuCheck aria-hidden className="size-3" strokeWidth={3} />
                </span>
                {p}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/10 pt-6 text-[13.5px]">
            <span className="flex items-center gap-2 font-semibold text-white">
              <span className="relative flex size-2">
                <span className="absolute inset-0 animate-ping rounded-full bg-growth-500 opacity-75" />
                <span className="relative size-2 rounded-full bg-growth-500" />
              </span>
              {seats(COURSE.seatsLeft, COURSE.seatsTotal)}
            </span>
            <a href={BRAND.phoneHref} className="flex items-center gap-2 text-night-100/80 transition hover:text-white">
              <LuPhone aria-hidden className="size-4" />
              {call} <span className="font-semibold text-white">{BRAND.phone}</span>
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1, ease: EASE_LUXE, delay: 0.1 }}
        >
          <BookingForm />
        </motion.div>
      </div>
    </section>
  )
}

export default EnquirySection
