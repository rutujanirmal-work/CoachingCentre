import { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from 'motion/react'
import { LuCheck, LuHand, LuMousePointerClick, LuUserRound } from 'react-icons/lu'
import { BRAND } from '../../common/constants/siteInfo'
import { V1_ID_CARD, V1_OVERVIEW } from '../constants/overviewContent'

// Lanyard geometry (px): where the strap starts above the column, and how long it hangs
const STRAP_TOP = -70
const STRAP = 120
const CARD_W = 300

// A made-up QR code (21 × 21), only for looks. Three finder squares + seeded noise.
const QR = (() => {
  const n = 21
  let seed = 47
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const finder = (r, c) => {
    const inBox = (r0, c0) => r >= r0 && r < r0 + 7 && c >= c0 && c < c0 + 7
    for (const [r0, c0] of [
      [0, 0],
      [0, n - 7],
      [n - 7, 0],
    ]) {
      if (inBox(r0, c0)) {
        const rr = r - r0
        const cc = c - c0
        return rr === 0 || rr === 6 || cc === 0 || cc === 6 || (rr >= 2 && rr <= 4 && cc >= 2 && cc <= 4)
      }
    }
    return null
  }
  const cells = []
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      const f = finder(r, c)
      const nearFinder = (r < 8 && c < 8) || (r < 8 && c >= n - 8) || (r >= n - 8 && c < 8)
      const on = f ?? (nearFinder ? false : rnd() > 0.52)
      if (on) cells.push([r, c])
    }
  }
  return cells
})()

function QrCode({ className = '', color = '#102f45' }) {
  return (
    <svg aria-hidden viewBox="0 0 21 21" className={className} shapeRendering="crispEdges">
      {QR.map(([r, c]) => (
        <rect key={`${r}-${c}`} x={c} y={r} width="1" height="1" fill={color} />
      ))}
    </svg>
  )
}

// One side of the lanyard: a ribbon with the brand name printed along it
function Strap({ id, side, d }) {
  return (
    <g>
      <motion.path id={id} d={d} fill="none" stroke="#0f6392" strokeWidth="13" strokeLinecap="round" />
      <motion.path d={d} fill="none" stroke="#147db5" strokeWidth="9" strokeLinecap="round" />
      <text fill="white" fontSize="6" fontFamily="Geist Mono Variable, monospace" letterSpacing="1.6" dy="2">
        <textPath href={`#${id}`} startOffset={side === 'left' ? '8%' : '14%'}>
          AUTO APPY • AUTO APPY • AUTO APPY • AUTO APPY
        </textPath>
      </text>
    </g>
  )
}

function Front() {
  const { label, photo, namePlaceholder, role, details, validity } = V1_ID_CARD
  const ref = useRef(null)

  // Holographic shine follows the pointer
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect()
    ref.current.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`)
    ref.current.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`)
  }

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      className="absolute inset-0 overflow-hidden rounded-[22px] bg-white ring-1 ring-ink-900/5 [backface-visibility:hidden] [--mx:30%] [--my:20%]"
    >
      {/* Top band */}
      <div className="relative h-[120px] overflow-hidden bg-[linear-gradient(135deg,#0b4f75,#147db5_50%,#1fb36b)]">
        <div className="absolute inset-0 opacity-25 [background-image:repeating-linear-gradient(115deg,transparent_0_14px,rgb(255_255_255/0.35)_14px_15px)]" />
        <span className="absolute top-3 left-1/2 h-2.5 w-14 -translate-x-1/2 rounded-full bg-night-950/45 shadow-inner" />
        <div className="absolute inset-x-5 top-8 flex items-start justify-between">
          <span className="rounded-lg bg-white px-2 py-1 shadow-sm">
            <img src={BRAND.logo} alt="" className="h-6 w-auto" draggable="false" />
          </span>
          <span className="text-right font-mono text-white">
            <span className="block text-[15px] font-semibold tracking-[0.3em] uppercase">{label}</span>
            <span className="block text-[9px] tracking-[0.2em] opacity-75">BATCH 2027</span>
          </span>
        </div>
      </div>

      {/* Photo spot */}
      <div className="absolute top-[92px] left-5 grid size-[88px] place-items-end overflow-hidden rounded-2xl bg-gradient-to-b from-brand-50 to-brand-100 ring-4 ring-white shadow-card">
        <LuUserRound aria-hidden className="absolute -bottom-3 left-1/2 size-[84px] -translate-x-1/2 text-brand-300" strokeWidth={1.2} />
        <span className="relative m-1.5 rounded bg-ink-900 px-1.5 py-0.5 font-mono text-[9px] tracking-[0.18em] text-white uppercase">
          {photo}
        </span>
      </div>

      {/* Name + role */}
      <div className="px-5 pt-[68px]">
        <p className="w-fit border-b-2 border-dashed border-line-strong pb-0.5 font-display text-[22px] font-bold tracking-tight text-ink-400">
          {namePlaceholder}
        </p>
        <p className="mt-2 text-[13px] leading-snug font-semibold text-brand-700">{role}</p>

        <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3">
          {details.map((d) => (
            <div key={d.label}>
              <dt className="font-mono text-[9px] tracking-[0.16em] text-ink-400 uppercase">{d.label}</dt>
              <dd className="text-[13px] font-semibold text-ink-900">{d.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Footer: QR + hologram */}
      <div className="absolute inset-x-0 bottom-0 flex items-center gap-3 border-t border-line px-5 py-3.5">
        <QrCode className="size-[52px] rounded bg-white" />
        <p className="flex-1 font-mono text-[9px] leading-relaxed tracking-[0.12em] text-ink-400 uppercase">
          {validity}
          <br />
          autoappy.com
        </p>
        <span
          aria-hidden
          className="grid size-11 place-items-center rounded-full bg-[conic-gradient(from_0deg,#7dd3fc,#c4b5fd,#f9a8d4,#fde68a,#86efac,#7dd3fc)] font-display text-[11px] font-black text-white/90 shadow-inner ring-2 ring-white"
        >
          AA
        </span>
      </div>

      {/* Holographic foil */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-70 mix-blend-soft-light [background:radial-gradient(circle_at_var(--mx)_var(--my),rgb(255_255_255/0.9),transparent_38%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.14] mix-blend-color-dodge [background:linear-gradient(115deg,transparent_20%,#7dd3fc_35%,#f0abfc_45%,#fde68a_55%,transparent_70%)] [background-position:var(--mx)_var(--my)] [background-size:220%_220%]"
      />
    </div>
  )
}

function Back() {
  const { title, perks, footer } = V1_ID_CARD.back
  return (
    <div className="absolute inset-0 flex flex-col overflow-hidden rounded-[22px] bg-night-950 p-6 text-white ring-1 ring-white/10 [backface-visibility:hidden] [transform:rotateY(180deg)]">
      <div aria-hidden className="absolute -top-24 -right-24 size-64 rounded-full bg-[radial-gradient(circle,rgb(20_125_181/0.45),transparent_65%)]" />
      <span className="absolute top-3 left-1/2 h-2.5 w-14 -translate-x-1/2 rounded-full bg-white/15" />
      <span className="relative mt-5 w-fit rounded-lg bg-white px-2 py-1">
        <img src={BRAND.logo} alt="" className="h-5 w-auto" draggable="false" />
      </span>
      <p className="relative mt-5 font-display text-xl font-bold tracking-tight">{title}</p>
      <ul className="relative mt-4 flex flex-col gap-3">
        {perks.map((p) => (
          <li key={p} className="flex items-start gap-2.5 text-[13.5px] leading-snug text-night-100">
            <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-growth-500/20 text-growth-400">
              <LuCheck aria-hidden className="size-3" strokeWidth={3} />
            </span>
            {p}
          </li>
        ))}
      </ul>
      <div className="relative mt-auto flex items-end justify-between">
        <p className="font-mono text-[9px] tracking-[0.16em] text-night-300 uppercase">{footer}</p>
        <QrCode className="size-14 rounded bg-white p-1" />
      </div>
    </div>
  )
}

// A slow side-to-side sway while the card hangs untouched
const swayLoop = (x) => animate(x, [0, 7, 0, -7, 0], { duration: 7, ease: 'easeInOut', repeat: Infinity })

// The intern ID card on a lanyard: drops in, swings, can be dragged and flipped.
function InternCard() {
  const reduceMotion = useReducedMotion()
  const areaRef = useRef(null)
  const inView = useInView(areaRef, { once: true, amount: 0.35 })
  const [flipped, setFlipped] = useState(false)
  const dragged = useRef(false)
  const sway = useRef(null)

  // Starts above and to the side, so it can drop in and swing
  const x = useMotionValue(reduceMotion ? 0 : 70)
  const y = useMotionValue(reduceMotion ? 0 : -420)
  // The card hangs from its clip, so it tilts toward wherever the strap pulls it
  const rotate = useTransform([x, y], ([vx, vy]) => (-Math.atan2(vx, STRAP - STRAP_TOP + vy) * 180) / Math.PI)
  const leftStrap = useTransform([x, y], ([vx, vy]) => `M -46 ${STRAP_TOP} L ${vx - 7} ${STRAP + vy + 6}`)
  const rightStrap = useTransform([x, y], ([vx, vy]) => `M 46 ${STRAP_TOP} L ${vx + 7} ${STRAP + vy + 6}`)

  const startSway = () => {
    sway.current = swayLoop(x)
  }

  // Drop in from above when the section comes into view, then keep a gentle sway
  useEffect(() => {
    if (!inView || reduceMotion) return
    animate(y, 0, { type: 'spring', stiffness: 90, damping: 10 })
    const swing = animate(x, 0, { type: 'spring', stiffness: 55, damping: 4 })
    swing.then(() => {
      sway.current = swayLoop(x)
    })
    return () => {
      swing.stop()
      sway.current?.stop()
    }
  }, [inView, reduceMotion, x, y])

  const onDragStart = () => {
    dragged.current = true
    sway.current?.stop()
  }

  const onDragEnd = (_, info) => {
    const clamp = (v) => Math.max(-900, Math.min(900, v))
    animate(y, 0, { type: 'spring', stiffness: 220, damping: 16, velocity: clamp(info.velocity.y) })
    animate(x, 0, { type: 'spring', stiffness: 110, damping: 7, velocity: clamp(info.velocity.x) }).then(() => {
      if (!reduceMotion) startSway()
    })
  }

  const flip = () => {
    if (dragged.current) return
    setFlipped((f) => !f)
  }

  return (
    <div ref={areaRef} className="relative mx-auto h-[680px] w-full max-w-[420px] select-none">
      {/* Lanyard */}
      <svg aria-hidden className={`pointer-events-none absolute top-0 left-1/2 overflow-visible ${inView ? '' : 'invisible'}`} width="1" height="1">
        <Strap id="v1-strap-l" side="left" d={leftStrap} />
        <Strap id="v1-strap-r" side="right" d={rightStrap} />
      </svg>

      <motion.div
        drag={!reduceMotion}
        dragMomentum={false}
        dragConstraints={{ left: -200, right: 200, top: -90, bottom: 140 }}
        dragElastic={0.15}
        onPointerDown={() => (dragged.current = false)}
        onDragStart={onDragStart}
        onDragEnd={onDragEnd}
        onClick={flip}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            setFlipped((f) => !f)
          }
        }}
        role="button"
        tabIndex={0}
        aria-pressed={flipped}
        aria-label={flipped ? 'Intern ID card, back side. Press to flip to the front.' : 'Intern ID card. Press to flip and see what it includes.'}
        style={{ x, y, rotate, originX: 0.5, originY: 0, width: CARD_W, top: STRAP, marginLeft: -CARD_W / 2 }}
        className={`absolute left-1/2 cursor-grab touch-none outline-none active:cursor-grabbing focus-visible:[&_.card-face]:ring-4 focus-visible:[&_.card-face]:ring-brand-400 ${inView ? '' : 'invisible'}`}
      >
        {/* Metal clip */}
        <div aria-hidden className="mx-auto h-8 w-10 rounded-b-md rounded-t-xl bg-gradient-to-b from-slate-100 via-slate-300 to-slate-400 shadow-md ring-1 ring-slate-400/60">
          <span className="mx-auto mt-1.5 block h-2 w-5 rounded-full bg-slate-500/50" />
        </div>
        <div className="-mt-1 [perspective:1400px]">
          <motion.div
            animate={{ rotateY: flipped ? 180 : 0 }}
            transition={{ type: 'spring', stiffness: 120, damping: 16 }}
            className="card-face relative aspect-[54/86] rounded-[22px] shadow-[0_40px_80px_-24px_rgb(15_43_66/0.45),0_8px_20px_-8px_rgb(15_43_66/0.2)] [transform-style:preserve-3d]"
          >
            <Front />
            <Back />
          </motion.div>
        </div>
      </motion.div>

      {/* Hint */}
      <p className="absolute inset-x-0 bottom-0 flex justify-center gap-4 font-mono text-[10px] tracking-[0.14em] text-ink-400 uppercase">
        <span className="flex items-center gap-1.5">
          <LuHand aria-hidden className="size-3.5" /> {V1_OVERVIEW.hint.drag}
        </span>
        <span className="flex items-center gap-1.5">
          <LuMousePointerClick aria-hidden className="size-3.5" /> {V1_OVERVIEW.hint.flip}
        </span>
      </p>
    </div>
  )
}

export default InternCard
