// Text for the FAQ section of V1, shown as an admissions chat.
// The same questions feed the FAQPage structured data, so keep answers plain text.
// Amounts and timings follow COURSE and the other DEMO values: update them together.
import { COURSE } from '../../common/constants/siteInfo'

export const V1_FAQ = {
  eyebrow: 'FAQ',
  title: 'Still deciding?',
  titleAccent: 'Just ask.',
  text: 'Tap a question and our admissions team answers, the same way they reply on WhatsApp.',
  topicsLabel: 'Pick a topic',
  chat: {
    name: 'Auto Appy Admissions',
    status: 'Online · replies in seconds',
    greeting: 'Hi! 👋 Ask anything about the AI & Automation Expert Developer program. Pick a question to start.',
    typing: 'Admissions is typing',
    askMore: 'Have another question?',
    cta: 'Ask on WhatsApp',
    ctaMessage: `Hi Auto Appy, I have a question about the ${COURSE.name} program.`,
  },
}

export const V1_FAQ_TOPICS = [
  {
    id: 'course',
    label: 'The course',
    items: [
      {
        q: 'Do I need coding experience to join?',
        a: 'No. You learn to direct AI and no-code platforms like Auto Appy, n8n, Zapier and Make.com to build real automations. We teach the logic, the tools and the business thinking from zero.',
      },
      {
        q: 'Who is this program for?',
        a: 'Students, fresh graduates, working professionals switching careers, freelancers, and business owners who want to automate their own work. If you can use a laptop and want a future-proof skill, you fit.',
      },
      {
        q: 'Which tools will I learn?',
        a: 'Auto Appy, n8n, Zapier, Make.com, ChatGPT and other AI models, WhatsApp Business API, CRMs like HubSpot, Google Sheets, Meta and Google Ads, and more: over 25 tools, always tied to a real business problem.',
      },
    ],
  },
  {
    id: 'schedule',
    label: 'Schedule',
    items: [
      {
        q: 'Is the program offline or online?',
        a: 'Both. Every class runs at our Pune office and live online at the same time, and every session is recorded, so you never miss anything.',
      },
      {
        q: 'How many hours a week does it take?',
        a: 'About 13 hours a week across six days: concept classes, build labs, a professional skills session, a client brief day, demo day and a Saturday doubt clinic.',
      },
      {
        q: 'Can I join while studying or working?',
        a: 'Yes. Many learners attend live online, watch recordings for missed sessions and use the Saturday doubt clinic to catch up with a mentor.',
      },
    ],
  },
  {
    id: 'fees',
    label: 'Fees',
    items: [
      {
        q: 'What is the fee, and is EMI available?',
        a: `${COURSE.feeLabel} if you pay once. You can also pay in 3 instalments of ₹18,000 or choose no-cost EMI from ₹8,334 a month.`,
      },
      {
        q: 'Are there any hidden charges?',
        a: 'None. Tools, client projects, mentoring, the internship letter and the certificate are all included. You only need your own laptop and an internet connection.',
      },
      {
        q: 'Can I attend a class before I pay?',
        a: 'Yes. Book a free demo class, meet the mentors and see how a real client project is built before you decide.',
      },
    ],
  },
  {
    id: 'career',
    label: 'Career',
    items: [
      {
        q: 'Will I get a certificate and internship letter?',
        a: 'Yes. You receive an internship letter and a course completion certificate from Auto Appy when you complete the program and its client projects.',
      },
      {
        q: 'Do you offer placement support?',
        a: 'Yes: portfolio review, mock interviews and referrals to companies in our network. We don’t promise a guaranteed job; we make sure you are ready for one and help you get in front of the right people.',
      },
      {
        q: 'Can I start freelancing after the program?',
        a: 'Yes. You leave with 12 client projects in your portfolio, a service menu, a pricing and proposal kit, and mentor support on your first client deals.',
      },
    ],
  },
]

// FAQPage structured data for search engines. LandingV1 renders it with the page,
// so it is there even before the visitor scrolls down and the FAQ section loads.
export const V1_FAQ_SCHEMA = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: V1_FAQ_TOPICS.flatMap((t) => t.items).map((i) => ({
    '@type': 'Question',
    name: i.q,
    acceptedAnswer: { '@type': 'Answer', text: i.a },
  })),
})
