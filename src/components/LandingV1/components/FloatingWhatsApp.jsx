import { useEffect, useState } from 'react'
import { SiWhatsapp } from 'react-icons/si'
import { SECTION_IDS, whatsappLink } from '../../common/constants/siteInfo'
import { V1_FLOAT } from '../constants/footerContent'

// WhatsApp button pinned to the bottom-right corner. It appears once the visitor scrolls past
// the hero and steps aside when the booking form comes on screen, so it never covers the form.
// Plain CSS transitions keep it out of the animation library and cheap on phones.
function FloatingWhatsApp() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    let frame = 0
    const check = () => {
      frame = 0
      const pastHero = window.scrollY > window.innerHeight * 0.8
      const form = document.getElementById(SECTION_IDS.enquire)
      const formReached = form ? form.getBoundingClientRect().top < window.innerHeight * 0.85 : false
      setShow(pastHero && !formReached)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    frame = requestAnimationFrame(check)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <a
      href={whatsappLink(V1_FLOAT.message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={V1_FLOAT.label}
      aria-hidden={!show}
      tabIndex={show ? 0 : -1}
      className={`group fixed right-4 bottom-4 z-40 flex items-center gap-3 transition-all duration-500 ease-out sm:right-6 sm:bottom-6 ${
        show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'
      }`}
    >
      {/* Hint bubble, desktop only */}
      <span className="hidden translate-x-2 rounded-full bg-white px-4 py-2 text-[13px] font-semibold text-ink-900 opacity-0 shadow-card ring-1 ring-line transition duration-300 group-hover:translate-x-0 group-hover:opacity-100 lg:block">
        {V1_FLOAT.bubble}
      </span>
      <span className="relative grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_14px_30px_-8px_rgb(37_211_102/0.6)] transition-transform duration-300 group-hover:scale-105">
        <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-30 [animation-duration:2.4s]" />
        <SiWhatsapp aria-hidden className="relative size-7" />
      </span>
    </a>
  )
}

export default FloatingWhatsApp
