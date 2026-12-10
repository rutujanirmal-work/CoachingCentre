import { useState } from 'react'
import { motion } from 'motion/react'
import { EASE_LUXE } from '../../common/animations/variants'
import { BRAND } from '../../common/constants/siteInfo'
import { V1_TOOLS } from '../constants/toolsContent'

// Ring radii as a % of the hub's width, and how long one full turn takes
const RINGS = [
  { radius: 27, seconds: 70, reverse: false },
  { radius: 44, seconds: 110, reverse: true },
]

const point = (radius, i, count, offset = 0) => {
  const angle = ((i / count) * 360 + offset - 90) * (Math.PI / 180)
  return { x: 50 + radius * Math.cos(angle), y: 50 + radius * Math.sin(angle) }
}

// One ring: a slowly turning layer with a line from the hub to each tool (data dots run along it),
// and the tools themselves counter-rotating so they always stay upright.
function Ring({ tools, ring, index, dimmed }) {
  const spin = ring.reverse ? 'animate-orbit-reverse' : 'animate-orbit'
  const counter = ring.reverse ? 'animate-orbit' : 'animate-orbit-reverse'
  const offset = index === 1 ? 12 : 0

  return (
    <div
      className={`absolute inset-0 transition-opacity duration-500 ${spin} group-hover/hub:[animation-play-state:paused] motion-reduce:animate-none ${
        dimmed ? 'opacity-20' : 'opacity-100'
      }`}
      style={{ '--orbit-duration': `${ring.seconds}s` }}
    >
      <svg viewBox="0 0 100 100" className="absolute inset-0 size-full overflow-visible" aria-hidden>
        <circle cx="50" cy="50" r={ring.radius} fill="none" stroke="rgb(255 255 255 / 0.09)" strokeWidth="0.2" strokeDasharray="0.6 1.2" />
        {tools.map((tool, i) => {
          const p = point(ring.radius, i, tools.length, offset)
          return (
            <g key={tool.name}>
              <line x1="50" y1="50" x2={p.x} y2={p.y} stroke="rgb(43 169 230 / 0.12)" strokeWidth="0.18" />
              <line
                x1="50"
                y1="50"
                x2={p.x}
                y2={p.y}
                stroke={index === 0 ? '#2ba9e6' : '#2fd08a'}
                strokeWidth="0.45"
                strokeLinecap="round"
                strokeDasharray="0.8 13"
                className="animate-packet motion-reduce:hidden"
                style={{ animationDelay: `${-i * 0.37}s` }}
              />
            </g>
          )
        })}
      </svg>

      {tools.map((tool, i) => {
        const p = point(ring.radius, i, tools.length, offset)
        const Icon = tool.icon
        return (
          <div
            key={tool.name}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${p.x}%`, top: `${p.y}%` }}
          >
            <div
              className={`${counter} group-hover/hub:[animation-play-state:paused] motion-reduce:animate-none`}
              style={{ '--orbit-duration': `${ring.seconds}s` }}
            >
              <div className="group/tool relative">
                <span
                  title={tool.name}
                  className="grid size-[8.6cqw] min-h-8 min-w-8 place-items-center rounded-[30%] bg-white shadow-[0_10px_30px_-8px_rgb(0_0_0/0.6),0_0_0_1px_rgb(255_255_255/0.6)] transition duration-300 group-hover/tool:scale-125"
                >
                  <Icon className="size-[52%]" style={{ color: tool.color }} aria-hidden />
                </span>
                <span className="pointer-events-none absolute top-full left-1/2 mt-2 -translate-x-1/2 rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap text-ink-900 opacity-0 shadow-float transition duration-300 group-hover/tool:opacity-100">
                  {tool.name}
                </span>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

// The hub graphic: square, sized by its own width (container query units), so it scales from phone to desktop.
function Hub({ rows, hub, activeRing }) {
  return (
    <div className="group/hub @container relative mx-auto aspect-square w-full max-w-[620px]">
      {/* Soft glow behind everything */}
      <div aria-hidden className="absolute inset-[18%] rounded-full bg-[radial-gradient(circle,rgb(20_125_181/0.45),transparent_70%)] blur-2xl" />

      {RINGS.map((ring, i) => (
        <Ring key={i} tools={rows[i].items} ring={ring} index={i} dimmed={activeRing !== null && activeRing !== i} />
      ))}

      {/* Auto Appy in the centre, with pulses going out */}
      <div className="absolute top-1/2 left-1/2 grid size-[25cqw] -translate-x-1/2 -translate-y-1/2 place-items-center">
        <span aria-hidden className="absolute inset-0 animate-pulse-ring rounded-full border border-brand-400/50" />
        <span aria-hidden className="absolute inset-0 animate-pulse-ring rounded-full border border-growth-400/40 [animation-delay:1.4s]" />
        <div className="relative grid size-full place-items-center rounded-full bg-white shadow-[0_0_0_6px_rgb(43_169_230/0.18),0_0_60px_8px_rgb(43_169_230/0.45)]">
          <img src={BRAND.logo} alt={hub.name} width="150" height="50" className="w-[74%]" />
          <span className="absolute -bottom-[1.6cqw] inline-flex items-center gap-1 rounded-full bg-brand-600 px-[1.6cqw] py-[0.6cqw] font-mono text-[max(8px,1.5cqw)] font-medium tracking-label whitespace-nowrap text-white uppercase shadow-primary">
            <span className="size-[max(4px,0.9cqw)] animate-pulse rounded-full bg-growth-400" />
            {hub.tag}
          </span>
        </div>
      </div>
    </div>
  )
}

// Version 1, section 2: "The stack you'll master", a dark rounded panel.
// Left: the message and three summary rows (hovering one highlights its ring). Right: the integration hub.
function ToolsHub() {
  const { eyebrow, title, titleAccent, text, hub, groups, rows } = V1_TOOLS
  const [activeRing, setActiveRing] = useState(null)

  return (
    <section aria-labelledby="v1-tools-title" className="relative px-3 py-6 sm:px-5 lg:py-10">
      <div className="relative overflow-hidden rounded-[32px] bg-night-950 text-night-100 lg:rounded-[44px]">
        {/* Backdrop: hairline grid, brand glows */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 [background-image:linear-gradient(rgb(255_255_255/0.04)_1px,transparent_1px),linear-gradient(to_right,rgb(255_255_255/0.04)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_70%_50%,black,transparent_75%)]" />
          <div className="absolute -top-40 -left-40 size-[36rem] rounded-full bg-[radial-gradient(circle,rgb(31_179_107/0.14),transparent_65%)]" />
          <div className="absolute -right-32 -bottom-40 size-[40rem] rounded-full bg-[radial-gradient(circle,rgb(20_125_181/0.25),transparent_65%)]" />
        </div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 sm:px-10 lg:grid-cols-[1fr_1.15fr] lg:gap-8 lg:px-14 lg:py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, ease: EASE_LUXE }}
          >
            <p className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-label text-brand-300 uppercase">
              <span className="h-px w-6 bg-brand-400" />
              {eyebrow}
            </p>
            <h2
              id="v1-tools-title"
              className="mt-5 text-[length:clamp(1.85rem,3.2vw,2.75rem)] leading-[1.06] font-bold tracking-[-0.03em] text-white"
            >
              {title.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
              <span className="text-gradient-brand-dark block pb-1">{titleAccent}</span>
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-night-300 lg:text-[17px]">{text}</p>

            <ul className="mt-9 divide-y divide-white/10 border-y border-white/10">
              {groups.map((g) => (
                <li
                  key={g.label}
                  onMouseEnter={() => setActiveRing(g.ring)}
                  onMouseLeave={() => setActiveRing(null)}
                  className="group flex cursor-default items-baseline gap-5 py-4 transition-colors duration-300 hover:bg-white/[0.03]"
                >
                  <span className="w-28 shrink-0 font-display text-3xl font-bold tracking-tight text-white transition-colors group-hover:text-brand-300">
                    {g.value}
                  </span>
                  <span>
                    <span className="block font-semibold text-white">{g.label}</span>
                    <span className="block text-sm text-night-300">{g.detail}</span>
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -8 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.4, ease: EASE_LUXE }}
          >
            <Hub rows={rows} hub={hub} activeRing={activeRing} />
            {/* Screen readers get the tools as plain lists */}
            {rows.map((row) => (
              <p key={row.label} className="sr-only">
                {row.label}: {row.items.map((t) => t.name).join(', ')}
              </p>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default ToolsHub
