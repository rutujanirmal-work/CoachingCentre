import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { LuArrowRight, LuCheck } from 'react-icons/lu'
import { SiWhatsapp } from 'react-icons/si'
import { EASE_LUXE } from '../../common/animations/variants'
import { whatsappLink } from '../../common/constants/siteInfo'
import { V1_READY, V1_READY_SKILLS } from '../constants/readinessContent'
import { V1_SKILL_TYPES } from '../constants/shiftContent'

const R = 54
const verdictFor = (score) => V1_READY.verdicts.find((v) => score <= v.upTo).text

/* ---------- Score ring ---------- */

function ScoreRing({ score }) {
  return (
    <div className="relative grid size-36 shrink-0 place-items-center">
      <svg viewBox="0 0 128 128" className="absolute inset-0 size-full -rotate-90">
        <defs>
          <linearGradient id="v1-ready-ring" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#22c55e" />
          </linearGradient>
        </defs>
        <circle cx="64" cy="64" r={R} fill="none" stroke="rgb(255 255 255 / 0.08)" strokeWidth="10" />
        <motion.circle
          cx="64"
          cy="64"
          r={R}
          fill="none"
          stroke="url(#v1-ready-ring)"
          strokeWidth="10"
          strokeLinecap="round"
          initial={false}
          animate={{ pathLength: Math.max(score, 1) / 100 }}
          transition={{ duration: 0.7, ease: EASE_LUXE }}
        />
      </svg>
      <div className="text-center">
        <p className="font-mono text-4xl font-bold tracking-tight text-white tabular-nums">
          {score}
          <span className="text-xl text-night-300">%</span>
        </p>
        <p className="mt-0.5 font-mono text-[9px] tracking-[0.14em] text-night-300 uppercase">{V1_READY.scoreLabel}</p>
      </div>
    </div>
  )
}

/* ---------- The check ---------- */

function ReadinessCheck() {
  const { eyebrow, title, titleAccent, text, stepWho, stepSkills, who, goalLabel, firstLabel, moreLabel, gapDone, form } = V1_READY
  const [profile, setProfile] = useState(who[0])
  const [have, setHave] = useState([])
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')

  const score = Math.round((have.length / V1_READY_SKILLS.length) * 100)
  // What's missing, in the order this kind of person should learn it
  const missing = profile.order.filter((n) => !have.includes(n)).map((n) => V1_READY_SKILLS.find((s) => s.name === n))
  const first = missing.slice(0, 3)
  const toggle = (skill) => setHave((h) => (h.includes(skill) ? h.filter((x) => x !== skill) : [...h, skill]))

  const submit = (e) => {
    e.preventDefault()
    const message = [
      `Hi Auto Appy, I'm ${name.trim()} (${profile.label}).`,
      `My goal: ${profile.goal}.`,
      `I took the 2027 readiness check and scored ${score}%.`,
      missing.length ? `Skills I still need: ${missing.map((s) => s.name).join(', ')}.` : 'I already have every skill on the list.',
      `Please send me my free roadmap. My WhatsApp: ${phone}.`,
    ].join('\n')
    window.open(whatsappLink(message), '_blank', 'noopener')
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, ease: EASE_LUXE }}
      className="relative mt-14 overflow-hidden rounded-[28px] bg-ink-900 p-6 text-white shadow-[0_40px_100px_-40px_rgb(15_43_66/0.6)] sm:p-9"
    >
      <span aria-hidden className="pointer-events-none absolute -top-32 -left-24 size-80 rounded-full bg-brand-500/25 blur-3xl" />
      <span aria-hidden className="pointer-events-none absolute -right-24 -bottom-32 size-80 rounded-full bg-growth-500/20 blur-3xl" />

      <div className="relative grid gap-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-12">
        {/* Left: who you are + what you can do */}
        <div>
          <p className="font-mono text-[10px] tracking-[0.16em] text-growth-400 uppercase">{eyebrow}</p>
          <h3 className="mt-3 text-[length:clamp(1.5rem,2.4vw,2rem)] leading-tight font-bold tracking-[-0.02em] text-white">
            {title} <span className="text-gradient-brand-dark">{titleAccent}</span>
          </h3>
          <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-night-100/80">{text}</p>

          <p className="mt-7 font-mono text-[10px] tracking-[0.16em] text-night-300 uppercase">1 · {stepWho}</p>
          <div role="radiogroup" aria-label={stepWho} className="mt-3 flex flex-wrap gap-2">
            {who.map((w) => {
              const on = w === profile
              return (
                <button
                  key={w.label}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  onClick={() => setProfile(w)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                    on ? 'bg-white text-ink-900' : 'bg-white/[0.06] text-night-100 ring-1 ring-white/10 hover:bg-white/10'
                  }`}
                >
                  {w.label}
                </button>
              )
            })}
          </div>

          <p className="mt-7 font-mono text-[10px] tracking-[0.16em] text-night-300 uppercase">2 · {stepSkills}</p>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {V1_READY_SKILLS.map((s) => {
              const on = have.includes(s.name)
              return (
                <li key={s.name}>
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={on}
                    onClick={() => toggle(s.name)}
                    className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm transition ${
                      on ? 'bg-white/[0.12] text-white ring-1 ring-white/25' : 'bg-white/[0.04] text-night-100 ring-1 ring-white/[0.08] hover:bg-white/[0.08]'
                    }`}
                  >
                    <span
                      className={`grid size-5 shrink-0 place-items-center rounded-md transition ${
                        on ? 'bg-gradient-to-br from-brand-500 to-growth-500 text-white' : 'ring-1 ring-white/25'
                      }`}
                    >
                      {on && <LuCheck aria-hidden className="size-3.5" strokeWidth={3} />}
                    </span>
                    <span className="flex-1">{s.name}</span>
                    <span aria-hidden className={`size-1.5 shrink-0 rounded-full ${V1_SKILL_TYPES[s.type].dot}`} />
                  </button>
                </li>
              )
            })}
          </ul>
        </div>

        {/* Right: result + lead form */}
        <div className="flex flex-col rounded-[22px] bg-white/[0.05] p-6 ring-1 ring-white/10 sm:p-7">
          <div className="flex items-center gap-5">
            <ScoreRing score={score} />
            <AnimatePresence mode="wait">
              <motion.p
                key={verdictFor(score)}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3 }}
                className="font-display text-[17px] leading-snug font-bold tracking-tight"
              >
                {verdictFor(score)}
              </motion.p>
            </AnimatePresence>
          </div>

          {/* Goal + first steps, set by who you are */}
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={profile.label}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3 }}
              className="mt-6 rounded-2xl bg-white/[0.05] p-4 ring-1 ring-white/[0.08]"
            >
              <p className="font-mono text-[10px] tracking-[0.16em] text-night-300 uppercase">
                {goalLabel} · {profile.label}
              </p>
              <p className="mt-1.5 text-[15px] leading-snug font-semibold text-white">{profile.goal}</p>
            </motion.div>
          </AnimatePresence>

          <p className="mt-5 font-mono text-[10px] tracking-[0.16em] text-night-300 uppercase">{firstLabel}</p>
          <ol className="mt-3 flex min-h-[120px] flex-col gap-2">
            <AnimatePresence mode="popLayout" initial={false}>
              {first.length ? (
                first.map((s, i) => (
                  <motion.li
                    key={`${profile.label}-${s.name}`}
                    layout
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3, delay: i * 0.05 }}
                    className="flex items-center gap-3 text-[15px] text-night-100"
                  >
                    <span className="grid size-6 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-growth-500 font-mono text-[11px] font-bold text-white">
                      {i + 1}
                    </span>
                    <span className="flex-1">{s.name}</span>
                    <span aria-hidden className={`size-1.5 shrink-0 rounded-full ${V1_SKILL_TYPES[s.type].dot}`} />
                  </motion.li>
                ))
              ) : (
                <motion.li key="done" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-sm text-growth-400">
                  {gapDone}
                </motion.li>
              )}
            </AnimatePresence>
          </ol>
          {missing.length > 3 && <p className="mt-2 pl-9 text-xs text-night-300">{moreLabel(missing.length - 3)}</p>}

          <form onSubmit={submit} className="mt-6 flex flex-col gap-2.5 border-t border-white/10 pt-6">
            <label className="sr-only" htmlFor="v1-ready-name">
              {form.name}
            </label>
            <input
              id="v1-ready-name"
              required
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={form.name}
              className="rounded-xl bg-white/[0.07] px-4 py-3 text-[15px] text-white ring-1 ring-white/10 outline-none placeholder:text-night-300 focus:ring-2 focus:ring-brand-400"
            />
            <label className="sr-only" htmlFor="v1-ready-phone">
              {form.phone}
            </label>
            <input
              id="v1-ready-phone"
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
              className="rounded-xl bg-white/[0.07] px-4 py-3 text-[15px] text-white ring-1 ring-white/10 outline-none placeholder:text-night-300 focus:ring-2 focus:ring-brand-400"
            />
            <button
              type="submit"
              className="group mt-1 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-600 to-growth-500 px-5 py-3.5 text-[15px] font-semibold text-white shadow-primary transition hover:brightness-110"
            >
              <SiWhatsapp aria-hidden className="size-4" />
              {form.submit}
              <LuArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
            </button>
            <p className="text-xs leading-relaxed text-night-300">{form.note}</p>
          </form>
        </div>
      </div>
    </motion.div>
  )
}

export default ReadinessCheck
