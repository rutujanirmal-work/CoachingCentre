// Text for the V1 footer and the floating WhatsApp button.
import { BRAND, COURSE, SECTION_IDS } from '../../common/constants/siteInfo'

export const V1_FOOTER = {
  about:
    'Auto Appy builds AI automation for businesses across India, and trains the people who will run it. Learn AI, automation, marketing and the business skills every company now hires for.',
  columns: [
    {
      title: 'The program',
      links: [
        { label: 'Program overview', href: `#${SECTION_IDS.program}` },
        { label: 'Client projects', href: '#projects' },
        { label: 'How you learn', href: '#how-you-learn' },
        { label: 'Career outcomes', href: '#careers' },
      ],
    },
    {
      title: 'Admissions',
      links: [
        { label: 'Fees & EMI', href: `#${SECTION_IDS.fees}` },
        { label: 'Mentors', href: `#${SECTION_IDS.mentors}` },
        { label: 'FAQ', href: `#${SECTION_IDS.faq}` },
        { label: 'Book a free demo', href: `#${SECTION_IDS.enquire}` },
      ],
    },
  ],
  contactTitle: 'Talk to us',
  contact: [
    { kind: 'phone', label: BRAND.phone, href: BRAND.phoneHref },
    { kind: 'mail', label: BRAND.email, href: `mailto:${BRAND.email}` },
    { kind: 'map', label: BRAND.city, href: BRAND.mapHref, external: true },
  ],
  batch: `Next batch: ${COURSE.nextBatch}`,
  rights: (year) => `© ${year} ${BRAND.name}. All rights reserved.`,
  tagline: `${COURSE.name} program · Pune & online`,
  top: 'Back to top',
  credit: { note: 'Demo website.', by: 'Website by', name: 'Auto Appy', href: 'https://autoappy.com/' },
}

export const V1_FLOAT = {
  label: 'Chat with admissions on WhatsApp',
  bubble: 'Questions? Chat with us',
  message: `Hi Auto Appy, I'm on your website and have a question about the ${COURSE.name} program.`,
}
