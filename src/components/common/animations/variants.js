// Shared animation settings. Import these instead of writing new curves per component.

export const EASE_LUXE = [0.22, 1, 0.36, 1]

export const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_LUXE } },
}

export const fadeIn = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.6, ease: EASE_LUXE } },
}

export const stagger = (staggerChildren = 0.08, delayChildren = 0) => ({
  hidden: {},
  show: { transition: { staggerChildren, delayChildren } },
})

// Dropdown / mega menu panel
export const dropdown = {
  hidden: { opacity: 0, y: -8, filter: 'blur(4px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.35, ease: EASE_LUXE } },
  exit: { opacity: 0, y: -6, filter: 'blur(4px)', transition: { duration: 0.2, ease: EASE_LUXE } },
}
