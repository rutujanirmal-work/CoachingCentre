import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { LuArrowLeft, LuArrowRight, LuCheck } from 'react-icons/lu'
import { FaFacebookF, FaLinkedinIn } from 'react-icons/fa6'
import { SiInstagram, SiWhatsapp, SiX } from 'react-icons/si'
import { EASE_LUXE } from '../../common/animations/variants'
import { SECTION_IDS, whatsappLink } from '../../common/constants/siteInfo'
import { V1_MENTOR_LIST, V1_MENTORS } from '../constants/mentorsContent'

// Brand colours, as the networks show their own logos
const SOCIALS = [
  { key: 'linkedin', label: 'LinkedIn', Icon: FaLinkedinIn, bg: 'bg-[#0A66C2]' },
  { key: 'instagram', label: 'Instagram', Icon: SiInstagram, bg: 'bg-[radial-gradient(circle_at_30%_107%,#fdf497_0%,#fd5949_45%,#d6249f_60%,#285AEB_90%)]' },
  { key: 'facebook', label: 'Facebook', Icon: FaFacebookF, bg: 'bg-[#1877F2]' },
  { key: 'x', label: 'X (Twitter)', Icon: SiX, bg: 'bg-black' },
]

function Socials({ mentor }) {
  return (
    <ul className="flex gap-2">
      {SOCIALS.map(({ key, label, Icon, bg }) => {
        const href = mentor.socials?.[key] ?? '#'
        const placeholder = href === '#'
        return (
          <li key={key}>
            <a
              href={href}
              target={placeholder ? undefined : '_blank'}
              rel={placeholder ? undefined : 'noopener noreferrer'}
              onClick={placeholder ? (e) => e.preventDefault() : undefined}
              aria-label={`${mentor.name} on ${label}`}
              className={`grid size-8 place-items-center rounded-full text-white shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-md ${bg}`}
            >
              <Icon aria-hidden className="size-3.5" />
            </a>
          </li>
        )
      })}
    </ul>
  )
}

/* ---------- One mentor: photo left, profile right ---------- */

const slide = {
  enter: (dir) => ({ opacity: 0, x: dir * 60 }),
  center: { opacity: 1, x: 0 },
  exit: (dir) => ({ opacity: 0, x: dir * -60 }),
}

function MentorCard({ mentor, dir, onSwipe }) {
  const { expertise, leads } = V1_MENTORS

  return (
    <motion.article
      custom={dir}
      variants={slide}
      initial="enter"
      animate="center"
      exit="exit"
      transition={{ duration: 0.5, ease: EASE_LUXE }}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.2}
      onDragEnd={(_, info) => {
        if (info.offset.x < -60) onSwipe(1)
        else if (info.offset.x > 60) onSwipe(-1)
      }}
      className="grid cursor-grab overflow-hidden rounded-[28px] bg-white ring-1 ring-line shadow-[0_30px_80px_-36px_rgb(15_43_66/0.35)] active:cursor-grabbing sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:h-[400px]"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-brand-50 sm:aspect-auto">
        <img
          src={mentor.photo}
          alt={`${mentor.name}, ${mentor.role}`}
          width="600"
          height="750"
          loading="lazy"
          decoding="async"
          draggable="false"
          className="size-full object-cover object-[50%_25%] sm:absolute sm:inset-0"
        />
      </div>

      <div className="flex flex-col p-6 sm:p-9">
        <h3 className="font-display text-2xl leading-tight font-bold tracking-tight text-ink-900 sm:text-3xl">{mentor.name}</h3>
        <p className="mt-1 text-[15px] text-ink-500">{mentor.role}</p>
        <p className="mt-4 flex flex-wrap gap-1.5">
          <span className="rounded-full bg-ink-900 px-3 py-1 font-mono text-[11px] font-semibold text-white">{mentor.experience[0]}</span>
          <span className="rounded-full bg-brand-50 px-3 py-1 font-mono text-[11px] font-semibold text-brand-700">{mentor.experience[1]}</span>
        </p>

        <p className="mt-6 font-mono text-[10px] tracking-[0.16em] text-ink-400 uppercase">{expertise}</p>
        <ul className="mt-3 mb-6 grid gap-x-6 gap-y-3 md:grid-cols-2">
          {mentor.expertise.map((e) => (
            <li key={e} className="flex items-start gap-2.5 text-[14.5px] leading-snug text-ink-700">
              <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand-600 to-growth-500 text-white">
                <LuCheck aria-hidden className="size-2.5" strokeWidth={3.5} />
              </span>
              {e}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-end justify-between gap-4 border-t border-line pt-5">
          <div>
            <p className="font-mono text-[10px] tracking-[0.16em] text-ink-400 uppercase">{leads}</p>
            <p className="mt-0.5 text-[14px] font-semibold text-ink-900">{mentor.leads}</p>
          </div>
          <Socials mentor={mentor} />
        </div>
      </div>
    </motion.article>
  )
}

/* ---------- Slider: one mentor at a time, arrows below ---------- */

function MentorSlider() {
  const [[index, dir], setState] = useState([0, 1])
  const count = V1_MENTOR_LIST.length
  const go = (step) => setState(([i]) => [(i + step + count) % count, step])
  const jump = (i) => setState(([cur]) => [i, i > cur ? 1 : -1])
  const mentor = V1_MENTOR_LIST[index]

  return (
    <div role="region" aria-roledescription="carousel" aria-label="Mentors">
      <div className="relative" aria-live="polite">
        <AnimatePresence mode="wait" initial={false} custom={dir}>
          <MentorCard key={mentor.id} mentor={mentor} dir={dir} onSwipe={go} />
        </AnimatePresence>
      </div>

      {/* Controls */}
      <div className="mt-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          {V1_MENTOR_LIST.map((m, i) => {
            const on = i === index
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => jump(i)}
                aria-label={`Show ${m.name}`}
                aria-current={on}
                className={`relative size-10 overflow-hidden rounded-full ring-2 transition duration-300 ${
                  on ? 'ring-brand-500 ring-offset-2' : 'opacity-50 ring-transparent grayscale hover:opacity-100 hover:grayscale-0'
                }`}
              >
                <img src={m.thumb} alt="" loading="lazy" decoding="async" className="size-full object-cover object-[50%_20%]" />
              </button>
            )
          })}
          <span className="ml-2 hidden font-mono text-xs text-ink-400 tabular-nums sm:inline">
            {String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
          </span>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous mentor"
            className="grid size-12 place-items-center rounded-full bg-white text-ink-900 ring-1 ring-line shadow-card transition hover:-translate-x-0.5 hover:ring-ink-900"
          >
            <LuArrowLeft aria-hidden className="size-5" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next mentor"
            className="grid size-12 place-items-center rounded-full bg-ink-900 text-white shadow-card transition hover:translate-x-0.5 hover:bg-ink-700"
          >
            <LuArrowRight aria-hidden className="size-5" />
          </button>
        </div>
      </div>
    </div>
  )
}

/* ---------- Section ---------- */

function MentorsSection() {
  const { eyebrow, title, titleAccent, text, perks, cta, ctaMessage } = V1_MENTORS
  return (
    <section id={SECTION_IDS.mentors} aria-labelledby="v1-mentors-title" className="relative overflow-x-clip px-5 py-20 sm:px-8 lg:py-28">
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
            <h2 id="v1-mentors-title" className="mt-5 text-[length:clamp(1.85rem,3.2vw,2.75rem)] leading-[1.06] font-bold tracking-[-0.03em]">
              <span className="block">{title}</span>
              <span className="text-gradient-brand block pb-1">{titleAccent}</span>
            </h2>
          </div>
          <p className="max-w-lg text-base leading-relaxed text-ink-500 lg:justify-self-end lg:text-[17px]">{text}</p>
        </motion.div>

        <div className="mx-auto mt-12 w-full lg:mt-14 lg:w-4/5">
          <MentorSlider />

          {/* How mentoring works + talk to one */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, ease: EASE_LUXE }}
            className="mt-8 flex flex-col gap-4 rounded-[20px] bg-surface-soft px-6 py-5 ring-1 ring-line lg:flex-row lg:items-center lg:justify-between"
          >
            <ul className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-x-6">
              {perks.map((p) => (
                <li key={p} className="flex items-center gap-2 text-[14.5px] font-medium text-ink-700">
                  <span className="grid size-5 place-items-center rounded-full bg-growth-500 text-white">
                    <LuCheck aria-hidden className="size-3" strokeWidth={3} />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
            <a
              href={whatsappLink(ctaMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-ink-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-ink-700 lg:self-auto"
            >
              <SiWhatsapp aria-hidden className="size-4 text-[#25D366]" />
              {cta}
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default MentorsSection
