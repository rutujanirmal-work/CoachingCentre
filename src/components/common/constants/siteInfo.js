// Official Auto Appy details (from autoappy.com) and the demo course.
// Values marked DEMO are sample numbers for the client pitch; swap for real ones before going live.
import logo from '../../../assets/brand/autoappy-logo.webp'

export const BRAND = {
  name: 'Auto Appy',
  logo,
  city: 'Pune, Maharashtra, India',
  // Google Maps search for the office; swap for the exact Maps share link of the office when available
  mapHref: 'https://www.google.com/maps/search/?api=1&query=Auto+Appy+Pune',
  email: 'support@autoappy.com',
  phone: '+91 93073 61387',
  phoneHref: 'tel:+919307361387',
  whatsappHref: 'https://wa.me/919307361387',
  website: 'https://autoappy.com',
}

// WhatsApp chat link with a ready-made first message.
export const whatsappLink = (message = `Hi Auto Appy, I'd like to know more about the AI & Automation Expert Developer program.`) =>
  `${BRAND.whatsappHref}?text=${encodeURIComponent(message)}`

// Section anchors shared by every landing version, so nav links and CTAs point to the same places.
export const SECTION_IDS = {
  program: 'program',
  curriculum: 'curriculum',
  mentors: 'mentors',
  fees: 'fees',
  faq: 'faq',
  enquire: 'enquire',
}

export const SOCIAL_LINKS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/autoappy' },
  { label: 'Instagram', href: 'https://www.instagram.com/autoappy' },
  { label: 'YouTube', href: 'https://youtube.com/@autoappy' },
]

export const COURSE = {
  name: 'AI & Automation Expert Developer',
  format: 'Internship-style program',
  duration: '4 months',
  fee: 50000, // DEMO
  feeLabel: '₹50,000', // DEMO
  mode: 'Offline in Pune + live online', // DEMO
  nextBatch: '5 Jan 2027', // DEMO
  nextBatchStart: '2027-01-05T10:00:00+05:30', // DEMO: drives the countdown, keep in step with nextBatch
  seatsTotal: 30, // DEMO
  seatsLeft: 12, // DEMO
  // Platforms: Auto Appy always comes first.
  platforms: ['Auto Appy', 'n8n', 'Zapier', 'Make.com'],
}

export const FOUNDER = {
  name: 'Hrithik Veer',
  role: 'Founder & CEO, Auto Appy',
  instagram: 'https://www.instagram.com/hrithikveer/', // 27K+ followers (Dec 2026)
}
