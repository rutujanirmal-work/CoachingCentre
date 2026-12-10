import { useState } from 'react'
import { Link } from 'react-router'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { FaArrowRight, FaBars, FaXmark } from 'react-icons/fa6'
import { EASE_LUXE } from '../../common/animations/variants'
import { BRAND } from '../../common/constants/siteInfo'
import { useLockBodyScroll } from '../../common/hooks/useLockBodyScroll'
import { V1_ANNOUNCEMENT, V1_NAV_CTA, V1_NAV_LINKS } from '../constants/navContent'

// Thin brand strip with the next batch and seats left. It scrolls away with the page.
function AnnouncementBar() {
  const { text, highlight, link } = V1_ANNOUNCEMENT
  return (
    <div className="relative z-50 bg-ink-900 text-[13px] text-white/80">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-x-3 gap-y-1 px-6 py-2.5 max-sm:px-4">
        <span className="relative flex size-2">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-growth-400 opacity-75" />
          <span className="relative inline-flex size-2 rounded-full bg-growth-400" />
        </span>
        <span>
          <span className="max-sm:hidden">{text} · </span>
          <strong className="font-semibold text-white">{highlight}</strong>
        </span>
        <a
          href={link.href}
          className="group inline-flex items-center gap-1.5 font-semibold text-brand-300 transition hover:text-white"
        >
          {link.label}
          <FaArrowRight className="size-2.5 transition group-hover:translate-x-0.5" />
        </a>
      </div>
    </div>
  )
}

// Version 1 navbar: transparent over the hero, turns into frosted white with a hairline once you scroll.
// Hovering a link slides a soft blue pill behind it. Phone: a full-width dropdown card.
function V1Navbar() {
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [hovered, setHovered] = useState(null)
  const [menuOpen, setMenuOpen] = useState(false)
  useLockBodyScroll(menuOpen)

  // 40px ≈ the announcement bar's height: after that, the navbar sticks and gets its background
  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 40))

  return (
    <>
      <AnnouncementBar />
      <header className="sticky top-0 z-40">
        <motion.nav
          aria-label="Main"
          initial={{ y: -24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: EASE_LUXE, delay: 0.1 }}
          className={`relative transition-[background-color,box-shadow,border-color] duration-500 ease-luxe ${
            scrolled || menuOpen
              ? 'border-b border-line/80 bg-white/80 shadow-[0_10px_30px_-20px_rgb(15_43_66/0.35)] backdrop-blur-xl'
              : 'border-b border-transparent'
          }`}
        >
          <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-6 px-6 lg:px-10">
            <Link to="/v1" aria-label={`${BRAND.name}, home`} className="shrink-0">
              <img src={BRAND.logo} alt={BRAND.name} width="144" height="48" className="h-10 w-auto" />
            </Link>

            <ul className="hidden items-center lg:flex" onMouseLeave={() => setHovered(null)}>
              {V1_NAV_LINKS.map((link) => (
                <li key={link.href} className="relative" onMouseEnter={() => setHovered(link.href)}>
                  {hovered === link.href && (
                    <motion.span
                      layoutId="v1-nav-hover"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-full bg-brand-50"
                    />
                  )}
                  <a
                    href={link.href}
                    className="relative block px-4 py-2 text-[15px] font-medium text-ink-700 transition hover:text-ink-900"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-2">
              <a
                href={V1_NAV_CTA.href}
                className="group hidden h-11 items-center gap-2 rounded-full bg-gradient-to-r from-brand-600 to-brand-500 pr-1.5 pl-5 text-sm font-semibold text-white shadow-primary transition hover:from-brand-700 hover:to-brand-600 sm:inline-flex"
              >
                {V1_NAV_CTA.label}
                <span className="grid size-8 place-items-center rounded-full bg-white/20 transition duration-300 group-hover:translate-x-0.5">
                  <FaArrowRight className="size-3" />
                </span>
              </a>
              <button
                type="button"
                onClick={() => setMenuOpen((o) => !o)}
                aria-expanded={menuOpen}
                aria-controls="v1-mobile-menu"
                aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                className="grid size-11 place-items-center rounded-full border border-line bg-white text-ink-900 lg:hidden"
              >
                {menuOpen ? <FaXmark className="size-4" /> : <FaBars className="size-4" />}
              </button>
            </div>
          </div>

          {/* Phone and tablet menu */}
          <AnimatePresence>
            {menuOpen && (
              <motion.div
                id="v1-mobile-menu"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: EASE_LUXE }}
                className="absolute inset-x-0 top-full h-[calc(100svh-72px)] border-t border-line bg-white px-6 pt-4 pb-8 lg:hidden"
              >
                <ul className="divide-y divide-line">
                  {V1_NAV_LINKS.map((link, i) => (
                    <motion.li
                      key={link.href}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, ease: EASE_LUXE, delay: 0.05 + i * 0.05 }}
                    >
                      <a
                        href={link.href}
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center justify-between py-4 font-display text-2xl font-semibold text-ink-900"
                      >
                        {link.label}
                        <FaArrowRight className="size-3.5 text-brand-600" />
                      </a>
                    </motion.li>
                  ))}
                </ul>
                <a
                  href={V1_NAV_CTA.href}
                  onClick={() => setMenuOpen(false)}
                  className="mt-6 flex h-14 items-center justify-center rounded-2xl bg-gradient-to-r from-brand-600 to-brand-500 font-semibold text-white shadow-primary"
                >
                  {V1_NAV_CTA.label}
                </a>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.nav>
      </header>
    </>
  )
}

export default V1Navbar
