import { COURSE, SECTION_IDS } from '../../common/constants/siteInfo'

// Version 1 navbar. Links jump to sections on this page (they come alive as we build them).
export const V1_NAV_LINKS = [
  { label: 'Program', href: `#${SECTION_IDS.program}` },
  { label: 'Curriculum', href: `#${SECTION_IDS.curriculum}` },
  { label: 'Mentors', href: `#${SECTION_IDS.mentors}` },
  { label: 'Fees', href: `#${SECTION_IDS.fees}` },
  { label: 'FAQ', href: `#${SECTION_IDS.faq}` },
]

export const V1_NAV_CTA = { label: 'Book a free demo', href: `#${SECTION_IDS.enquire}` }

// Thin strip above the navbar. DEMO values come from COURSE.
export const V1_ANNOUNCEMENT = {
  text: `New batch starts ${COURSE.nextBatch}`,
  highlight: `Only ${COURSE.seatsLeft} of ${COURSE.seatsTotal} seats left`,
  link: { label: 'Reserve your seat', href: `#${SECTION_IDS.enquire}` },
}
