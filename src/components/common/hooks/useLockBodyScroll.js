import { useEffect } from 'react'

// Stops the page behind an open overlay (e.g. mobile menu) from scrolling.
export function useLockBodyScroll(locked) {
  useEffect(() => {
    if (!locked) return
    const original = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = original
    }
  }, [locked])
}
