import heroImage from '../../../assets/images-light/hero-light.webp'
import heroImageSmall from '../../../assets/images-light/hero-light-768.webp'
import hrithikThumb from '../../../assets/mentors/mentor-hrithik-thumb.webp?no-inline'
import miteshThumb from '../../../assets/mentors/mentor-mitesh-thumb.webp?no-inline'
import rutujaThumb from '../../../assets/mentors/mentor-rutuja-thumb.webp?no-inline'
import sushankThumb from '../../../assets/mentors/mentor-sushank-thumb.webp?no-inline'
import { COURSE, FOUNDER, SECTION_IDS } from '../../common/constants/siteInfo'

// Version 1 hero: fills one screen. Text on the left, the classroom photo bleeding off the right edge,
// and a glass "proof rail" (mentors + key numbers) along the bottom.
export const V1_HERO = {
  eyebrow: 'AI & Automation Expert program',
  eyebrowMore: ' · 4 months · Pune + online', // hidden on phones to keep the pill on one line
  // Three lines. `accent` gets the moving brand gradient, `serif` the italic.
  headline: {
    line1: 'The future runs',
    accent: 'on autopilot.',
    line3: 'Be the',
    serif: 'pilot.',
  },
  text: `A hands-on, 4-month internship by Auto Appy. Learn to put any business on autopilot with AI chatbots, CRM, WhatsApp and custom apps on ${COURSE.platforms.join(', ').replace(/, ([^,]*)$/, ' and $1')}.`,
  primaryCta: { label: 'Book a free demo class', href: `#${SECTION_IDS.enquire}` },
  secondaryCta: { label: 'Download brochure', href: `#${SECTION_IDS.enquire}` },
  image: {
    src: heroImage,
    // Phones get the 768px version: a smaller download for the first image on screen
    srcSet: `${heroImageSmall} 768w, ${heroImage} 1536w`,
    sizes: '(min-width: 1024px) 52vw, 100vw',
    alt: 'An Auto Appy mentor guides a student as her WhatsApp, AI agent and CRM automation runs on her laptop',
  },
}

// Bottom rail of the hero: who teaches, then four numbers that count up.
export const V1_HERO_RAIL = {
  // 128px thumbnails of the mentor photos (?no-inline keeps them as files, out of the page code)
  mentors: [
    { name: FOUNDER.name, photo: hrithikThumb },
    { name: 'Mitesh Yadav', photo: miteshThumb },
    { name: 'Rutuja Nirmal', photo: rutujaThumb },
    { name: 'Sushank Walke', photo: sushankThumb },
  ],
  title: 'Taught by the Auto Appy team',
  detail: `Led by ${FOUNDER.name}, Founder & CEO`,
  stats: [
    { value: 4, suffix: ' months', label: 'Internship-style program' },
    { value: 12, suffix: '+', label: 'Real business projects' }, // DEMO
    { value: 1000, suffix: '+', label: 'Apps you learn to connect' }, // Auto Appy connects 1,000+ apps (autoappy.com)
    { value: COURSE.fee / 1000, prefix: '₹', suffix: 'K', label: 'Fee, with easy EMI' }, // DEMO fee
  ],
}
