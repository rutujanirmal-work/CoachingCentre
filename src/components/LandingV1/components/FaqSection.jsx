import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react'
import { LuCheck, LuCheckCheck, LuMessageCircleQuestion, LuRotateCcw } from 'react-icons/lu'
import { SiWhatsapp } from 'react-icons/si'
import { EASE_LUXE } from '../../common/animations/variants'
import { BRAND, SECTION_IDS, whatsappLink } from '../../common/constants/siteInfo'
import { V1_FAQ, V1_FAQ_TOPICS } from '../constants/faqContent'

const ALL_ITEMS = V1_FAQ_TOPICS.flatMap((t) => t.items)
const GREETING = { id: 'hello', from: 'bot', text: V1_FAQ.chat.greeting }

/* ---------- One chat bubble ---------- */

function Bubble({ msg }) {
  const mine = msg.from === 'me'
  return (
    <motion.div
      layout="position"
      initial={{ opacity: 0, y: 12, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.35, ease: EASE_LUXE }}
      className={`flex ${mine ? 'justify-end' : 'justify-start'}`}
    >
      <div
        className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-[14px] leading-relaxed shadow-[0_1px_2px_rgb(15_43_66/0.08)] ${
          mine ? 'rounded-br-md bg-ink-900 text-white' : 'rounded-bl-md bg-white text-ink-700 ring-1 ring-line'
        }`}
      >
        <p>{msg.text}</p>
        <p className={`mt-1 flex items-center justify-end gap-1 text-[10.5px] ${mine ? 'text-night-100/60' : 'text-ink-400'}`}>
          now
          {mine && <LuCheckCheck aria-hidden className="size-3.5 text-brand-400" />}
        </p>
      </div>
    </motion.div>
  )
}

function Typing() {
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex justify-start">
      <div role="status" aria-label={V1_FAQ.chat.typing} className="flex gap-1 rounded-2xl rounded-bl-md bg-white px-4 py-3.5 ring-1 ring-line">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="size-1.5 rounded-full bg-ink-400"
            animate={{ y: [0, -4, 0], opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15 }}
          />
        ))}
      </div>
    </motion.div>
  )
}

/* ---------- Section ---------- */

function FaqSection() {
  const { eyebrow, title, titleAccent, text, topicsLabel, chat } = V1_FAQ
  const [topicId, setTopicId] = useState(V1_FAQ_TOPICS[0].id)
  const [msgs, setMsgs] = useState([GREETING])
  const [typing, setTyping] = useState(false)
  const scrollRef = useRef(null)
  const timers = useRef([])
  const reduceMotion = useReducedMotion()
  const inView = useInView(scrollRef, { once: true, amount: 0.6 })
  const topic = V1_FAQ_TOPICS.find((t) => t.id === topicId)
  const asked = new Set(msgs.filter((m) => m.from === 'me').map((m) => m.text))

  const later = (fn, ms) => timers.current.push(setTimeout(fn, ms))
  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const ask = (item) => {
    if (typing) return
    const stamp = Date.now()
    setMsgs((m) => [...m, { id: `q${stamp}`, from: 'me', text: item.q }])
    setTyping(true)
    later(
      () => {
        setTyping(false)
        setMsgs((m) => [...m, { id: `a${stamp}`, from: 'bot', text: item.a }])
      },
      reduceMotion ? 150 : 700 + Math.min(item.a.length * 4, 900),
    )
  }

  const reset = () => {
    timers.current.forEach(clearTimeout)
    setTyping(false)
    setMsgs([GREETING])
  }

  // Asks the first question on its own the first time the chat comes into view
  useEffect(() => {
    if (!inView) return
    const t = setTimeout(() => {
      setMsgs((m) => (m.length > 1 ? m : [...m, { id: 'q-auto', from: 'me', text: ALL_ITEMS[0].q }]))
      setTyping(true)
      later(() => {
        setTyping(false)
        setMsgs((m) => (m.some((x) => x.id === 'a-auto') ? m : [...m, { id: 'a-auto', from: 'bot', text: ALL_ITEMS[0].a }]))
      }, 1300)
    }, 600)
    return () => clearTimeout(t)
  }, [inView])

  // Keeps the newest message in view inside the chat (never scrolls the page)
  useEffect(() => {
    const box = scrollRef.current
    if (box) box.scrollTo({ top: box.scrollHeight, behavior: reduceMotion ? 'auto' : 'smooth' })
  }, [msgs.length, typing, reduceMotion])

  return (
    <section id={SECTION_IDS.faq} aria-labelledby="v1-faq-title" className="relative overflow-x-clip px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto grid w-full max-w-7xl gap-8 lg:w-4/5 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:grid-rows-[auto_1fr] lg:gap-x-12 lg:gap-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, ease: EASE_LUXE }}
          className="lg:col-start-1 lg:row-start-1"
        >
          <p className="flex items-center gap-3 font-mono text-[11px] tracking-[var(--tracking-label)] text-brand-700 uppercase">
            <span aria-hidden className="h-px w-8 bg-brand-600/50" />
            {eyebrow}
          </p>
          <h2 id="v1-faq-title" className="mt-5 text-[length:clamp(1.85rem,3.2vw,2.75rem)] leading-[1.06] font-bold tracking-[-0.03em]">
            <span className="block">{title}</span>
            <span className="text-gradient-brand block pb-1">{titleAccent}</span>
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-ink-500">{text}</p>
        </motion.div>

        {/* Chat */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: EASE_LUXE }}
          className="flex h-[480px] flex-col overflow-hidden rounded-[28px] bg-white shadow-[0_40px_80px_-40px_rgb(15_43_66/0.4)] ring-1 ring-line lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:h-0 lg:min-h-full"
        >
          <div className="flex items-center gap-3 border-b border-line px-5 py-4">
            <span className="relative grid size-10 place-items-center rounded-full bg-surface-soft ring-1 ring-line">
              <img src={BRAND.logo} alt="" className="h-5 w-auto" />
              <span className="absolute right-0 bottom-0 size-2.5 rounded-full bg-growth-500 ring-2 ring-white" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[14.5px] font-semibold text-ink-900">{chat.name}</span>
              <span className="block text-[12px] text-growth-600">{typing ? `${chat.typing}…` : chat.status}</span>
            </span>
            {msgs.length > 1 && (
              <button
                type="button"
                onClick={reset}
                aria-label="Clear chat"
                className="grid size-9 place-items-center rounded-full text-ink-400 transition hover:bg-surface-soft hover:text-ink-900"
              >
                <LuRotateCcw aria-hidden className="size-4" />
              </button>
            )}
          </div>

          <div
            ref={scrollRef}
            aria-live="polite"
            className="flex flex-1 flex-col gap-3 overflow-y-auto overscroll-contain bg-surface-soft bg-[radial-gradient(rgb(15_43_66/0.07)_1px,transparent_1px)] bg-[size:18px_18px] px-4 py-5 sm:px-5"
          >
            {msgs.map((m) => (
              <Bubble key={m.id} msg={m} />
            ))}
            <AnimatePresence>{typing && <Typing key="typing" />}</AnimatePresence>
          </div>

          <div className="flex items-center justify-between gap-3 border-t border-line px-5 py-3.5">
            <span className="text-[13px] text-ink-500">{chat.askMore}</span>
            <a
              href={whatsappLink(chat.ctaMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-[13px] font-semibold text-white transition hover:brightness-105"
            >
              <SiWhatsapp aria-hidden className="size-4" />
              {chat.cta}
            </a>
          </div>
        </motion.div>

        {/* Questions */}
        <div className="lg:col-start-1 lg:row-start-2">
          <div role="tablist" aria-label={topicsLabel} className="flex flex-wrap gap-2">
            {V1_FAQ_TOPICS.map((t) => {
              const on = t.id === topicId
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => setTopicId(t.id)}
                  className={`relative rounded-full px-4 py-2 text-[13px] font-semibold transition-colors ${on ? 'text-white' : 'text-ink-500 ring-1 ring-line hover:text-ink-900'}`}
                >
                  {on && <motion.span layoutId="faq-topic-pill" className="absolute inset-0 rounded-full bg-ink-900" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
                  <span className="relative">{t.label}</span>
                </button>
              )
            })}
          </div>

          {/* Fixed height so the chat beside it doesn't jump while topics swap */}
          <div className="lg:min-h-[226px]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.ul
                key={topic.id}
                role="tabpanel"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3, ease: EASE_LUXE }}
                className="mt-4 flex flex-col gap-2"
              >
                {topic.items.map((item) => {
                  const done = asked.has(item.q)
                  return (
                    <li key={item.q}>
                      <button
                        type="button"
                        onClick={() => ask(item)}
                        disabled={typing}
                        className={`group flex w-full items-center gap-3 rounded-2xl px-4 py-3.5 text-left text-[14.5px] font-medium ring-1 transition disabled:cursor-wait ${
                          done ? 'bg-surface-soft text-ink-400 ring-line' : 'bg-white text-ink-900 ring-line hover:-translate-y-0.5 hover:shadow-card hover:ring-brand-500/40'
                        }`}
                      >
                        <span className={`grid size-8 shrink-0 place-items-center rounded-full ${done ? 'bg-growth-500/15 text-growth-600' : 'bg-brand-50 text-brand-700'}`}>
                          {done ? <LuCheck aria-hidden className="size-4" strokeWidth={3} /> : <LuMessageCircleQuestion aria-hidden className="size-4" />}
                        </span>
                        <span className="flex-1">{item.q}</span>
                      </button>
                    </li>
                  )
                })}
              </motion.ul>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FaqSection
