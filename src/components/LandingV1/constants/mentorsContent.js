// Text for the V1 "Mentors" section: the Auto Appy team that teaches the program.
// Core message: you learn from people who do this work for clients every day, not from trainers.
// Photos are AI-generated placeholders for the demo; swap for real photos before going live.
import hrithik from '../../../assets/mentors/mentor-hrithik.webp'
import hrithikThumb from '../../../assets/mentors/mentor-hrithik-thumb.webp?no-inline'
import mitesh from '../../../assets/mentors/mentor-mitesh.webp'
import miteshThumb from '../../../assets/mentors/mentor-mitesh-thumb.webp?no-inline'
import sushank from '../../../assets/mentors/mentor-sushank.webp'
import sushankThumb from '../../../assets/mentors/mentor-sushank-thumb.webp?no-inline'
import rutuja from '../../../assets/mentors/mentor-rutuja.webp'
import rutujaThumb from '../../../assets/mentors/mentor-rutuja-thumb.webp?no-inline'
import { FOUNDER } from '../../common/constants/siteInfo'

export const V1_MENTORS = {
  eyebrow: 'Your mentors',
  title: 'Learn from the people',
  titleAccent: 'who do this for clients every day.',
  text: 'No full-time trainers reading slides. Your mentors run real automation, marketing and hiring work at Auto Appy, and they teach you exactly how they do it.',
  expertise: 'Expertise',
  leads: 'Leads in the program',
  perks: ['1:1 mentoring every week', 'Doubt support on WhatsApp', 'Feedback on every client delivery'],
  cta: 'Talk to a mentor',
  ctaMessage: 'Hi Auto Appy, I’d like to talk to a mentor about the AI & Automation Expert Developer program.',
}

// experience: [years, proof] headline numbers (DEMO, confirm with the team) · expertise: what they are known for
// socials: profile links. '#' = placeholder until we get the real profile (DEMO)
export const V1_MENTOR_LIST = [
  {
    id: 'hrithik',
    name: 'Hrithik Veer',
    role: 'Founder & CEO, Auto Appy',
    photo: hrithik,
    thumb: hrithikThumb, // 128px square for small avatars
    experience: ['8+ yrs', '200+ businesses transformed'],
    expertise: [
      'Built Auto Appy into a full-stack AI automation company',
      'AI transformation strategy for business owners',
      'Designing systems that cut costs and scale revenue',
      'High-value client partnerships, pricing and deals',
    ],
    leads: 'Business strategy & career vision',
    socials: { linkedin: '#', instagram: FOUNDER.instagram, facebook: '#', x: '#' },
  },
  {
    id: 'mitesh',
    name: 'Mitesh Yadav',
    role: 'Automation Expert, Auto Appy',
    photo: mitesh,
    thumb: miteshThumb, // 128px square for small avatars
    experience: ['5+ yrs', '300+ workflows in production'],
    expertise: [
      'AI agents and LLM workflows (OpenAI, Claude, Gemini)',
      'Auto Appy, n8n, Make.com and Zapier at scale',
      'WhatsApp Cloud API and CRM integrations',
      'APIs, webhooks and data pipelines',
    ],
    leads: 'Automation labs · Months 1–3',
    socials: { linkedin: '#', instagram: '#', facebook: '#', x: '#' },
  },
  {
    id: 'sushank',
    name: 'Sushank Walke',
    role: 'Professional Skills, HR & Digital Marketing',
    photo: sushank,
    thumb: sushankThumb, // 128px square for small avatars
    experience: ['6+ yrs', '1,000+ professionals trained'],
    expertise: [
      'Communication, confidence and personality development',
      'Interview preparation and HR processes',
      'Performance marketing on Meta and Google',
      'Personal branding and LinkedIn growth',
    ],
    leads: 'Professional skills track · Month 4',
    socials: { linkedin: '#', instagram: '#', facebook: '#', x: '#' },
  },
  {
    id: 'rutuja',
    name: 'Rutuja Nirmal',
    role: 'Web Developer, Auto Appy',
    photo: rutuja,
    thumb: rutujaThumb, // 128px square for small avatars
    experience: ['4+ yrs', '50+ websites & apps shipped'],
    expertise: [
      'React, Tailwind and modern web stacks',
      'AI-assisted development (Cursor, Claude Code)',
      'Technical SEO, Core Web Vitals and conversion',
      'Dashboards and custom business apps on Supabase',
    ],
    leads: 'Custom apps & websites',
    socials: { linkedin: '#', instagram: '#', facebook: '#', x: '#' },
  },
]
