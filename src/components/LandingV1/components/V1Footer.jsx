import { FaLinkedinIn } from 'react-icons/fa6'
import { LuArrowUp, LuMail, LuMapPin, LuPhone } from 'react-icons/lu'
import { SiInstagram, SiYoutube } from 'react-icons/si'
import { BRAND, SOCIAL_LINKS } from '../../common/constants/siteInfo'
import { V1_FOOTER } from '../constants/footerContent'

const SOCIAL_ICONS = { LinkedIn: FaLinkedinIn, Instagram: SiInstagram, YouTube: SiYoutube }
const CONTACT_ICONS = { phone: LuPhone, mail: LuMail, map: LuMapPin }
const YEAR = new Date().getFullYear()

function V1Footer() {
  const { about, columns, contactTitle, contact, batch, rights, tagline, top, credit } = V1_FOOTER

  return (
    <footer className="relative overflow-hidden bg-night-950 px-5 pt-16 text-night-100 sm:px-8 lg:pt-20">
      <span aria-hidden className="pointer-events-none absolute top-0 left-1/2 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-brand-500/50 to-transparent" />

      <div className="relative mx-auto w-full max-w-7xl lg:w-4/5">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,1fr))] lg:gap-10">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-1">
            <a href="/v1" aria-label={`${BRAND.name}, home`} className="inline-block">
              <img src={BRAND.logo} alt={BRAND.name} width="144" height="48" loading="lazy" className="h-10 w-auto" />
            </a>
            <p className="mt-5 max-w-sm text-[14px] leading-relaxed text-night-300">{about}</p>
            <ul className="mt-6 flex gap-2.5">
              {SOCIAL_LINKS.map((s) => {
                const Icon = SOCIAL_ICONS[s.label]
                return (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${BRAND.name} on ${s.label}`}
                      className="grid size-10 place-items-center rounded-full bg-white/[0.06] text-night-100 ring-1 ring-white/10 transition hover:-translate-y-0.5 hover:bg-white hover:text-ink-900"
                    >
                      {Icon && <Icon aria-hidden className="size-4" />}
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>

          {/* Links */}
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <p className="font-mono text-[10px] tracking-[0.16em] text-night-300 uppercase">{col.title}</p>
              <ul className="mt-5 flex flex-col gap-3">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className="group inline-flex items-center text-[14.5px] text-night-100/90 transition hover:text-white">
                      <span aria-hidden className="h-px w-0 bg-growth-500 transition-all duration-300 group-hover:mr-2 group-hover:w-3" />
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          {/* Contact */}
          <div className="col-span-2 lg:col-span-1">
            <p className="font-mono text-[10px] tracking-[0.16em] text-night-300 uppercase">{contactTitle}</p>
            <ul className="mt-5 flex flex-col gap-3.5">
              {contact.map((c) => {
                const Icon = CONTACT_ICONS[c.kind]
                const inner = (
                  <>
                    <Icon aria-hidden className="mt-0.5 size-4 shrink-0 text-growth-500" />
                    <span>{c.label}</span>
                  </>
                )
                return (
                  <li key={c.kind}>
                    {c.href ? (
                      <a href={c.href} {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="flex items-start gap-2.5 text-[14px] text-night-100/90 transition hover:text-white">
                        {inner}
                      </a>
                    ) : (
                      <p className="flex items-start gap-2.5 text-[14px] text-night-100/90">{inner}</p>
                    )}
                  </li>
                )
              })}
            </ul>
            <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-growth-500/10 px-3 py-1.5 text-[12.5px] font-semibold text-growth-500 ring-1 ring-growth-500/25">
              <span className="size-1.5 rounded-full bg-growth-500" />
              {batch}
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 py-6 text-[12.5px] text-night-300 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1.5">
            <p>
              {rights(YEAR)}
              <span className="hidden sm:inline"> · </span>
              <span className="block sm:inline">{tagline}</span>
            </p>
            <p>
              {credit.note} {credit.by}{' '}
              <a
                href={credit.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-night-100 underline decoration-white/30 underline-offset-4 transition hover:text-white hover:decoration-white"
              >
                {credit.name}
              </a>
            </p>
          </div>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="group inline-flex items-center gap-2 self-start font-semibold text-night-100 transition hover:text-white sm:self-auto"
          >
            {top}
            <span className="grid size-8 place-items-center rounded-full ring-1 ring-white/15 transition group-hover:-translate-y-0.5 group-hover:bg-white group-hover:text-ink-900">
              <LuArrowUp aria-hidden className="size-4" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  )
}

export default V1Footer
