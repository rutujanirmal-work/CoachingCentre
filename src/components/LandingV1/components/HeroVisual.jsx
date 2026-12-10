import { useRef } from 'react'
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import { EASE_LUXE } from '../../common/animations/variants'
import { V1_HERO } from '../constants/heroContent'

const SPRING = { stiffness: 110, damping: 22, mass: 0.6 }

// The classroom photo.
// Large screens: bleeds off the right edge at full hero height and melts into the page on its left
// (a soft mask), like an editorial spread. It drifts with the mouse and zooms slightly on scroll.
// Phones and tablets: a rounded frame under the text.
function HeroVisual() {
  const ref = useRef(null)
  const reduceMotion = useReducedMotion()

  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, SPRING)
  const sy = useSpring(my, SPRING)
  const imageX = useTransform(sx, (v) => v * -16)
  const imageY = useTransform(sy, (v) => v * -10)

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const scale = useTransform(scrollYProgress, [0, 1], [1.05, 1.18])

  function handleMove(e) {
    if (reduceMotion) return
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }
  function handleLeave() {
    mx.set(0)
    my.set(0)
  }

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className="relative mt-12 px-6 lg:absolute lg:inset-y-0 lg:right-0 lg:mt-0 lg:w-[52%] lg:px-0"
    >
      <motion.div
        // Visible from the first frame and settles in with a slow zoom: a wipe-in reveal would
        // hold back the page's main paint (LCP) until the animation ends
        initial={{ scale: 1.06 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.6, ease: EASE_LUXE }}
        className="relative aspect-[4/5] overflow-hidden rounded-[28px] shadow-float sm:aspect-[3/2] lg:aspect-auto lg:h-full lg:rounded-none lg:shadow-none lg:[mask-image:linear-gradient(to_right,transparent_0%,black_26%)]"
      >
        <motion.img
          src={V1_HERO.image.src}
          srcSet={V1_HERO.image.srcSet}
          sizes={V1_HERO.image.sizes}
          alt={V1_HERO.image.alt}
          width="1536"
          height="1024"
          fetchPriority="high"
          style={{ x: imageX, y: imageY, scale }}
          className="absolute inset-0 size-full object-cover object-[60%_45%]"
        />
        {/* Brand-blue colour grade and a fade into the proof rail at the bottom */}
        <div aria-hidden className="absolute inset-0 bg-gradient-to-br from-brand-400/10 via-transparent to-brand-900/15 mix-blend-multiply" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 hidden h-2/5 bg-gradient-to-t from-white via-white/60 to-transparent lg:block" />
      </motion.div>

    </div>
  )
}

export default HeroVisual
