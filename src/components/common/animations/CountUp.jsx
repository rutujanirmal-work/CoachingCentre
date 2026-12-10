import { useEffect, useRef } from 'react'
import { animate, useInView, useReducedMotion } from 'motion/react'
import { EASE_LUXE } from './variants'

const format = (value) => Math.round(value).toLocaleString('en-IN')

// A number that rolls up from 0 to `to` the first time it scrolls into view (Indian digit grouping).
// Screen readers get the final value only; reduced-motion users see the final value.
function CountUp({ to, duration = 1.8, delay = 0, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const el = ref.current
    if (!el || reduceMotion) return
    if (!inView) {
      el.textContent = format(0)
      return
    }
    const controls = animate(0, to, {
      duration,
      delay,
      ease: EASE_LUXE,
      onUpdate: (value) => {
        el.textContent = format(value)
      },
    })
    return () => controls.stop()
  }, [inView, reduceMotion, to, duration, delay])

  return (
    <>
      <span ref={ref} aria-hidden="true" className={`tabular-nums ${className}`}>
        {format(to)}
      </span>
      <span className="sr-only">{format(to)}</span>
    </>
  )
}

export default CountUp
