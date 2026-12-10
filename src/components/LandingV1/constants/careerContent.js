// Text for the "Career outcomes" section of V1: three paths after the program
// (get hired, go freelance, start an agency), each with a proof document and the support Auto Appy gives.
// Earnings are DEMO, indicative ranges for the pitch: confirm before going live.
import { LuBriefcaseBusiness, LuLaptop, LuRocket } from 'react-icons/lu'

export const V1_CAREER = {
  eyebrow: 'After the program',
  title: 'One skill set.',
  titleAccent: 'Three ways to earn from it.',
  text: 'Companies hire it, clients pay for it, and you can build a business on it. Choose your path in month 3; the team prepares you for that path.',
  tabsLabel: 'Choose a career path',
  rolesLabel: 'Roles you can apply for',
  rolesLabelAlt: 'What clients pay you for',
  supportLabel: 'How Auto Appy gets you there',
  note: 'Indicative ranges based on current market rates in India. Your results depend on your work.',
  cta: 'Plan my career path',
  ctaMessage: (path) => `Hi Auto Appy, I'm interested in the ${path} path after the AI & Automation Expert Developer program. Can you guide me?`,
}

export const V1_PATHS = [
  {
    id: 'job',
    Icon: LuBriefcaseBusiness,
    label: 'Get hired',
    short: 'A full-time role',
    who: 'For students and career switchers',
    rolesKey: 'rolesLabel',
    roles: [
      'AI Automation Specialist',
      'CRM & Marketing Automation Executive',
      'No-code / Low-code Developer',
      'AI Operations Associate',
      'Business Process Analyst',
      'Growth & Digital Marketing Executive',
    ],
    support: [
      { title: 'Portfolio review', text: 'Your 12 client deliveries turned into a portfolio recruiters understand in one scroll.' },
      { title: 'Mock interviews', text: 'Technical and HR rounds with the mentors, until you explain your work with confidence.' },
      { title: 'Placement assistance', text: 'Referrals to companies and Auto Appy’s partner network that need automation talent.' },
    ],
    doc: {
      kind: 'Offer letter',
      from: 'Hiring partner · Pune',
      to: 'You',
      title: 'AI Automation Specialist',
      lines: [
        ['Role', 'Full-time · Hybrid'],
        ['Team', 'Operations & Growth'],
        ['Start', 'May 2027'],
      ],
      amountLabel: 'Starting salary',
      amount: '₹4 – 7 LPA', // DEMO
      stamp: 'Offer accepted',
    },
  },
  {
    id: 'freelance',
    Icon: LuLaptop,
    label: 'Go freelance',
    short: 'Paid client projects',
    who: 'For students who want income while they study',
    rolesKey: 'rolesLabelAlt',
    roles: [
      'WhatsApp & Instagram chatbots',
      'CRM setup & lead automation',
      'Booking & payment flows',
      'AI content & ad campaigns',
      'Google Business Profile & SEO',
      'Custom business dashboards',
    ],
    support: [
      { title: 'Your service menu', text: 'Package what you can deliver into 3 clear offers with prices that local businesses accept.' },
      { title: 'Proposal & pricing kit', text: 'Templates for proposals, quotes and contracts, tested on real Auto Appy deals.' },
      { title: 'First client support', text: 'Mentors review your first proposals and join your first client call if you need it.' },
    ],
    doc: {
      kind: 'Invoice #003',
      from: 'You · Freelance automation',
      to: 'Glow Studio, Baner',
      title: 'WhatsApp booking bot + CRM',
      lines: [
        ['Setup & build', '₹18,000'],
        ['Monthly support', '₹4,000 / mo'],
        ['Delivered in', '6 days'],
      ],
      amountLabel: 'Per project',
      amount: '₹15k – 40k', // DEMO
      stamp: 'Paid',
    },
  },
  {
    id: 'agency',
    Icon: LuRocket,
    label: 'Start an agency',
    short: 'Your own business',
    who: 'For founders, business owners and freelancers ready to scale',
    rolesKey: 'rolesLabelAlt',
    roles: [
      'Monthly automation retainers',
      'AI transformation for SMEs',
      'Lead generation systems',
      'Done-for-you marketing',
      'Industry-specific AI products',
      'White-label work for agencies',
    ],
    support: [
      { title: 'Business model', text: 'Pick a niche, set retainer pricing and build offers that bring monthly revenue, not one-time projects.' },
      { title: 'Sales & client handling', text: 'Discovery calls, objection handling and closing, taught by the founder who built Auto Appy.' },
      { title: 'Growth playbook', text: 'Your own lead machine: content, ads and automated follow-ups that bring clients to you.' },
    ],
    doc: {
      kind: 'Monthly report',
      from: 'Your agency · Dashboard',
      to: 'April 2027',
      title: '4 retainer clients',
      lines: [
        ['Clinic · CRM + reminders', '₹12,000'],
        ['Gym · Lead automation', '₹10,000'],
        ['Realty · WhatsApp bot', '₹15,000'],
      ],
      amountLabel: 'Recurring revenue',
      amount: '₹50k+ / month', // DEMO
      stamp: 'Growing',
    },
  },
]
