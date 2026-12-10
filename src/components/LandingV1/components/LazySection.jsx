import { Suspense, useEffect, useRef, useState } from 'react'

// Event that makes every lazy section render at once (used before jumping to an #anchor)
export const LOAD_ALL_EVENT = 'landing:load-all'

// Holds the place of a section below the fold and renders it (and downloads its code)
// only when the visitor scrolls near it. `space` reserves roughly the section's height
// (Tailwind classes, mobile first) so the page doesn't jump while it loads.
function LazySection({ children, space }) {
  const ref = useRef(null)
  const [show, setShow] = useState(false)

  useEffect(() => {
    if (show) return
    const io = new IntersectionObserver(([entry]) => entry.isIntersecting && setShow(true), { rootMargin: '1200px 0px' })
    if (ref.current) io.observe(ref.current)
    const all = () => setShow(true)
    window.addEventListener(LOAD_ALL_EVENT, all)
    return () => {
      io.disconnect()
      window.removeEventListener(LOAD_ALL_EVENT, all)
    }
  }, [show])

  const placeholder = <div ref={ref} aria-hidden data-lazy-pending className={space} />
  if (!show) return placeholder
  return <Suspense fallback={<div aria-hidden data-lazy-pending className={space} />}>{children}</Suspense>
}

export default LazySection
