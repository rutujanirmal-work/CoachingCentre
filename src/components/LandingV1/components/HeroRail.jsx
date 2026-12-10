import { motion } from 'motion/react'
import CountUp from '../../common/animations/CountUp'
import { EASE_LUXE } from '../../common/animations/variants'
import { V1_HERO_RAIL } from '../constants/heroContent'

// Glass strip along the bottom of the hero: the mentors on the left, four key numbers on the right.
// On phones it becomes a card with a 2 × 2 grid of numbers.
function HeroRail() {
  const { mentors, title, detail, stats } = V1_HERO_RAIL

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: EASE_LUXE, delay: 0.9 }}
      className="relative z-20 mx-auto w-full max-w-7xl px-6 pb-6 lg:px-10 lg:pb-8"
    >
      <div className="grid gap-6 rounded-panel border border-white/80 bg-white/75 p-5 shadow-float backdrop-blur-2xl lg:grid-cols-[auto_1fr] lg:items-center lg:gap-10 lg:px-7 lg:py-5">
        <div className="flex items-center gap-4">
          <ul className="flex -space-x-2" aria-label="Mentors">
            {mentors.map((m, i) => (
              <motion.li
                key={m.name}
                title={m.name}
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, ease: EASE_LUXE, delay: 1.1 + i * 0.08 }}
                className="size-10 overflow-hidden rounded-full bg-brand-50 ring-[3px] ring-white"
              >
                <img src={m.photo} alt={m.name} width="40" height="40" className="size-full object-cover object-[50%_20%]" />
              </motion.li>
            ))}
          </ul>
          <div className="leading-tight">
            <p className="font-display text-[15px] font-semibold text-ink-900">{title}</p>
            <p className="mt-0.5 text-[13px] text-ink-500">{detail}</p>
          </div>
        </div>

        <dl className="grid grid-cols-2 gap-x-6 gap-y-5 border-t border-line pt-5 sm:grid-cols-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
          {stats.map((s, i) => (
            <div key={s.label} className="flex flex-col-reverse">
              <dt className="mt-1 text-[12px] leading-snug text-ink-500">{s.label}</dt>
              <dd className="font-display text-2xl font-bold tracking-tight text-ink-900 xl:text-[1.75rem]">
                {s.prefix}
                <CountUp to={s.value} delay={1.1 + i * 0.12} />
                <span className="text-brand-600">{s.suffix}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </motion.div>
  )
}

export default HeroRail
