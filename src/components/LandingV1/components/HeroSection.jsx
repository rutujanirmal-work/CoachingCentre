import { Fragment } from 'react'
import { motion } from 'motion/react'
import { FaArrowRight } from 'react-icons/fa6'
import { LuDownload } from 'react-icons/lu'
import { EASE_LUXE } from '../../common/animations/variants'
import { V1_HERO } from '../constants/heroContent'
import HeroRail from './HeroRail'
import HeroVisual from './HeroVisual'

// Blocks rise in one after another on load (no blur: a blur filter is slow to paint on phones)
const rise = {
  hidden: { opacity: 0, y: 24 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: EASE_LUXE, delay: 0.15 + i * 0.1 },
  }),
}

// Headline words slide up from behind a mask, one after another
const word = {
  hidden: { y: '110%' },
  show: (i) => ({ y: '0%', transition: { duration: 1, ease: EASE_LUXE, delay: 0.3 + i * 0.07 } }),
}

// Real spaces between words, so the heading copies and reads as normal text.
// `slant` adds a little room on the right for italic letters that lean past the mask.
function Words({ text, start, className = '', slant = false }) {
  const list = text.split(' ')
  return list.map((w, i) => (
    <Fragment key={`${w}-${i}`}>
      <span className={`inline-block overflow-hidden pb-[0.1em] align-bottom ${slant ? 'pr-[0.12em]' : ''}`}>
        <motion.span variants={word} initial="hidden" animate="show" custom={start + i} className={`inline-block ${className}`}>
          {w}
        </motion.span>
      </span>
      {i < list.length - 1 && ' '}
    </Fragment>
  ))
}

const NOISE =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")"

// Faint backdrop: soft blue and green glows and film grain.
function Backdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute top-[-20%] left-[-10%] size-[46rem] rounded-full bg-[radial-gradient(circle,rgb(43_169_230/0.18),transparent_65%)]" />
      <div className="absolute bottom-[-25%] left-[25%] size-[34rem] rounded-full bg-[radial-gradient(circle,rgb(31_179_107/0.10),transparent_65%)]" />
      <div className="absolute inset-0 opacity-[0.05] mix-blend-multiply" style={{ backgroundImage: NOISE }} />
      {/* Melt into the white section below, so there is no hard edge */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-white" />
    </div>
  )
}

// Version 1 hero. On large screens it fills exactly one screen under the navbar:
// text on the left, the photo bleeding off the right edge, and the proof rail along the bottom.
function HeroSection() {
  const { eyebrow, eyebrowMore, headline, text, primaryCta, secondaryCta } = V1_HERO
  const n1 = headline.line1.split(' ').length
  const n2 = n1 + headline.accent.split(' ').length
  const n3 = n2 + headline.line3.split(' ').length

  return (
    <section
      aria-labelledby="v1-hero-title"
      className="relative isolate flex flex-col overflow-hidden lg:h-[calc(100svh-112px)] lg:min-h-[520px] lg:max-h-[1000px]"
    >
      <Backdrop />
      <HeroVisual />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-6 pt-10 max-lg:order-first sm:pt-14 lg:px-10 lg:pt-0">
        <div className="w-full lg:w-[54%]">
          <motion.p
            variants={rise}
            initial="hidden"
            animate="show"
            custom={0}
            className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white/70 px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-label text-brand-700 uppercase backdrop-blur"
          >
            <span className="size-1.5 rounded-full bg-brand-600" />
            {eyebrow}
            <span className="max-sm:hidden">{eyebrowMore}</span>
          </motion.p>

          <h1
            id="v1-hero-title"
            className="mt-5 text-[length:clamp(2.5rem,min(4.4vw,7.6vh),5rem)] leading-[1.02] font-extrabold tracking-[-0.035em] lg:whitespace-nowrap"
          >
            <span className="block">
              <Words text={headline.line1} start={0} />
            </span>{' '}
            <span className="block">
              <Words text={headline.accent} start={n1} className="text-gradient-brand-live" />
            </span>{' '}
            <span className="block">
              <Words text={headline.line3} start={n2} />{' '}
              <Words
                text={headline.serif}
                start={n3}
                className="font-serif font-normal italic tracking-normal text-brand-700"
                slant
              />
            </span>
          </h1>

          <motion.p
            variants={rise}
            initial="hidden"
            animate="show"
            custom={5}
            className="mt-5 max-w-[34rem] text-base leading-relaxed text-ink-500 lg:text-[17px]"
          >
            {text}
          </motion.p>

          <motion.div
            variants={rise}
            initial="hidden"
            animate="show"
            custom={6}
            className="mt-7 flex flex-wrap items-center gap-3"
          >
            <a
              href={primaryCta.href}
              className="group relative inline-flex h-14 items-center gap-3 overflow-hidden rounded-full bg-ink-900 pr-2 pl-7 font-semibold text-white shadow-[0_14px_34px_-12px_rgb(16_47_69/0.6)] transition duration-500 ease-luxe hover:-translate-y-0.5"
            >
              {/* Brand gradient wipes in from the left on hover */}
              <span
                aria-hidden
                className="absolute inset-0 origin-left scale-x-0 bg-gradient-to-r from-brand-600 to-brand-400 transition-transform duration-500 ease-luxe group-hover:scale-x-100"
              />
              <span className="relative">{primaryCta.label}</span>
              <span className="relative grid size-10 place-items-center rounded-full bg-white text-ink-900 transition duration-500 ease-luxe group-hover:translate-x-0.5 group-hover:text-brand-600">
                <FaArrowRight className="size-3.5 -rotate-45 transition duration-500 ease-luxe group-hover:rotate-0" />
              </span>
            </a>
            <a
              href={secondaryCta.href}
              className="inline-flex h-14 items-center gap-2.5 rounded-full border border-line-strong bg-white/70 px-6 font-semibold text-ink-900 backdrop-blur transition duration-300 hover:border-brand-600 hover:text-brand-700"
            >
              <LuDownload className="size-4" />
              {secondaryCta.label}
            </a>
          </motion.div>
        </div>
      </div>

      <HeroRail />
    </section>
  )
}

export default HeroSection
