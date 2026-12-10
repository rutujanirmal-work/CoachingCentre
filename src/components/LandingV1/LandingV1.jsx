// Landing page, VERSION 1: light theme. Open it at /v1.
// Sections live in ./components, their text in ./constants.
// Only the navbar and hero load with the page; every section below the fold downloads its
// code and renders when the visitor scrolls near it (see LazySection), which keeps the
// first load small for phones.
import { lazy, Suspense, useEffect, useState } from 'react'
import V1Navbar from './components/V1Navbar'
import HeroSection from './components/HeroSection'
import LazySection, { LOAD_ALL_EVENT } from './components/LazySection'
import { V1_FAQ_SCHEMA } from './constants/faqContent'

const TheShift = lazy(() => import('./components/TheShift'))
const AutomationDemo = lazy(() => import('./components/AutomationDemo'))
const CourseOverview = lazy(() => import('./components/CourseOverview'))
const ToolsHub = lazy(() => import('./components/ToolsHub'))
const ClientBriefs = lazy(() => import('./components/ClientBriefs'))
const MentorsSection = lazy(() => import('./components/MentorsSection'))
const HowYouLearn = lazy(() => import('./components/HowYouLearn'))
const CareerOutcomes = lazy(() => import('./components/CareerOutcomes'))
const FeesSection = lazy(() => import('./components/FeesSection'))
const FaqSection = lazy(() => import('./components/FaqSection'))
const EnquirySection = lazy(() => import('./components/EnquirySection'))
const V1Footer = lazy(() => import('./components/V1Footer'))
const FloatingWhatsApp = lazy(() => import('./components/FloatingWhatsApp'))

// Space each section reserves before it loads: its measured height on a phone, then on desktop.
// Keep these literal strings so Tailwind generates them.
const SPACE = {
  shift: 'min-h-[3870px] lg:min-h-[1970px]',
  demo: 'min-h-[1700px] lg:min-h-[1130px]',
  overview: 'min-h-[4365px] lg:min-h-[2100px]',
  tools: 'min-h-[1240px] lg:min-h-[910px]',
  briefs: 'min-h-[1960px] lg:min-h-[1210px]',
  mentors: 'min-h-[1525px] lg:min-h-[1000px]',
  learn: 'min-h-[1505px] lg:min-h-[1065px]',
  careers: 'min-h-[1730px] lg:min-h-[1020px]',
  fees: 'min-h-[1885px] lg:min-h-[1175px]',
  faq: 'min-h-[1190px] lg:min-h-[735px]',
  enquire: 'min-h-[1550px] lg:min-h-[885px]',
  footer: 'min-h-[940px] lg:min-h-[460px]',
}

// Waits until every lazy section has rendered (no placeholders left) and the target exists
function whenReady(id, timeout = 6000) {
  return new Promise((resolve) => {
    const start = performance.now()
    const tick = () => {
      const el = document.getElementById(id)
      if ((el && !document.querySelector('[data-lazy-pending]')) || performance.now() - start > timeout) return resolve(el)
      requestAnimationFrame(tick)
    }
    tick()
  })
}

// Links like #fees or #enquire point at sections that may not be loaded yet:
// load them all first, then scroll to the target.
function useAnchorLinks() {
  useEffect(() => {
    const go = async (id, behavior) => {
      window.dispatchEvent(new Event(LOAD_ALL_EVENT))
      const el = await whenReady(id)
      el?.scrollIntoView({ behavior, block: 'start' })
      // Sections above may still settle (fonts, images): line up once more on a direct link
      if (el && behavior === 'auto') setTimeout(() => el.scrollIntoView({ block: 'start' }), 600)
    }

    const onClick = (e) => {
      const a = e.target.closest?.('a[href^="#"]')
      const id = a?.getAttribute('href').slice(1)
      if (!id || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return
      e.preventDefault()
      history.pushState(null, '', `#${id}`)
      go(id, 'smooth')
    }

    document.addEventListener('click', onClick)
    // Opened with a hash in the URL (e.g. a shared /v1#fees link)
    if (location.hash.length > 1) go(decodeURIComponent(location.hash.slice(1)), 'auto')
    return () => document.removeEventListener('click', onClick)
  }, [])
}

// True after the visitor's first scroll: the floating WhatsApp button loads only then
function useHasScrolled() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(true)
    window.addEventListener('scroll', on, { once: true, passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return scrolled
}

function LandingV1() {
  useAnchorLinks()
  const scrolled = useHasScrolled()

  return (
    <div className="theme-light min-h-svh">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: V1_FAQ_SCHEMA }} />
      <V1Navbar />
      <main>
        {/* Promise → problem → proof → solution → tools → portfolio → mentors → format → careers → fees → faq → enquire */}
        <HeroSection />
        <LazySection space={SPACE.shift}>
          <TheShift />
        </LazySection>
        <LazySection space={SPACE.demo}>
          <AutomationDemo />
        </LazySection>
        <LazySection space={SPACE.overview}>
          <CourseOverview />
        </LazySection>
        <LazySection space={SPACE.tools}>
          <ToolsHub />
        </LazySection>
        <LazySection space={SPACE.briefs}>
          <ClientBriefs />
        </LazySection>
        <LazySection space={SPACE.mentors}>
          <MentorsSection />
        </LazySection>
        <LazySection space={SPACE.learn}>
          <HowYouLearn />
        </LazySection>
        <LazySection space={SPACE.careers}>
          <CareerOutcomes />
        </LazySection>
        <LazySection space={SPACE.fees}>
          <FeesSection />
        </LazySection>
        <LazySection space={SPACE.faq}>
          <FaqSection />
        </LazySection>
        <LazySection space={SPACE.enquire}>
          <EnquirySection />
        </LazySection>
      </main>
      <LazySection space={SPACE.footer}>
        <V1Footer />
      </LazySection>
      {scrolled && (
        <Suspense fallback={null}>
          <FloatingWhatsApp />
        </Suspense>
      )}
    </div>
  )
}

export default LandingV1
