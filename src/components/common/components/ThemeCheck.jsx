import { BRAND, COURSE } from '../constants/siteInfo'

// Temporary "Hello World" used by every landing version until its sections are built.
// It shows the logo, fonts and brand colours so the theme can be checked at a glance.
// Delete it once a version has its Hero section.
const SWATCHES = [
  { label: 'Primary · brand-600', className: 'bg-brand-600' },
  { label: 'Hover · brand-700', className: 'bg-brand-700' },
  { label: 'Glow · brand-400', className: 'bg-brand-400' },
  { label: 'Secondary · growth-500', className: 'bg-growth-500' },
  { label: 'Accent · amber-500', className: 'bg-amber-500' },
  { label: 'Ink · ink-900', className: 'bg-ink-900' },
]

function ThemeCheck({ version, themeName, dark = false }) {
  return (
    <main className="mx-auto flex min-h-svh max-w-5xl flex-col justify-center gap-10 px-6 py-20">
      <img
        src={BRAND.logo}
        alt={BRAND.name}
        width="180"
        height="60"
        className={`h-12 w-auto self-start ${dark ? 'rounded-xl bg-white p-1.5' : ''}`}
      />

      <div className="space-y-5">
        <p
          className={`font-mono text-xs uppercase tracking-label ${dark ? 'text-brand-400' : 'text-brand-600'}`}
        >
          {version} · {themeName}
        </p>
        <h1 className="text-4xl font-extrabold leading-[1.04] sm:text-5xl md:text-7xl">
          Hello World, <span className="font-serif font-normal italic">future</span>{' '}
          <span className="text-gradient-brand">AI &amp; Automation</span> expert.
        </h1>
        <p className={`max-w-2xl text-lg ${dark ? 'text-night-300' : 'text-ink-500'}`}>
          {COURSE.name} · {COURSE.duration} · {COURSE.format}. Learn {COURSE.platforms.join(', ')} and
          more with {BRAND.name}, {BRAND.city}.
        </p>
        <a
          href="#"
          className="inline-flex rounded-full bg-gradient-to-r from-brand-600 to-brand-500 px-7 py-3.5 font-semibold text-white shadow-primary transition duration-300 ease-luxe hover:-translate-y-0.5 hover:from-brand-700 hover:to-brand-600"
        >
          Book a free demo class
        </a>
      </div>

      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {SWATCHES.map((s) => (
          <li
            key={s.label}
            className={`flex items-center gap-3 rounded-card border p-3 font-mono text-xs ${
              dark ? 'border-night-700 bg-night-900 text-night-300' : 'border-line bg-white text-ink-500 shadow-card'
            }`}
          >
            <span className={`size-8 shrink-0 rounded-lg ${s.className}`} />
            {s.label}
          </li>
        ))}
      </ul>
    </main>
  )
}

export default ThemeCheck
