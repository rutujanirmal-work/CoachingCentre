// Text for the "Program overview" section of V1 (intern ID card + 4-month track).
// Wording is written for visitors and for search: keep the key phrases (AI automation, n8n,
// Zapier, Make.com, WhatsApp Business API, CRM, SEO, Google Business Profile) when editing.
// DEMO values (batch, ID number, seats, fee) come from COURSE in siteInfo or are marked here.
import { LuArmchair, LuCalendarDays, LuMapPin, LuWallet, LuZap } from 'react-icons/lu'
import { RiOpenaiFill } from 'react-icons/ri'
import {
  SiElevenlabs,
  SiGoogleads,
  SiGooglesearchconsole,
  SiGooglesheets,
  SiHubspot,
  SiInstagram,
  SiMake,
  SiMeta,
  SiN8N,
  SiRazorpay,
  SiShopify,
  SiSupabase,
  SiWhatsapp,
  SiZapier,
} from 'react-icons/si'
import { COURSE } from '../../common/constants/siteInfo'

export const V1_OVERVIEW = {
  eyebrow: 'AI & Automation internship · Pune',
  title: 'Four months.',
  titleAccent: 'One new career.',
  text: 'This isn’t a classroom course. It’s a 4-month, internship-style AI automation program where you work alongside the Auto Appy team, ship client-grade projects every month, and graduate with a portfolio, a certificate and an internship letter.',
  hint: { drag: 'Drag the card', flip: 'Click to flip' },
  skillsTitle: 'The same services Auto Appy delivers to its clients',
  skills: [
    'AI chatbot development',
    'AI agents',
    'CRM automation',
    'WhatsApp Business API',
    'Instagram automation',
    'Social media automation',
    'Inventory automation',
    'Custom business apps',
    'Business process mapping',
    'Payment automation',
    'Digital marketing',
    'Meta & Google Ads',
    'SEO & local ranking',
    'Google Business Profile',
    'AI video creation',
    'Client communication',
  ],
  buildLabel: 'Capstone',
}

export const V1_ID_CARD = {
  label: 'Intern',
  photo: 'You',
  namePlaceholder: 'Your name',
  role: 'AI & Automation Expert Intern',
  details: [
    { label: 'Batch', value: 'Jan 2027' }, // DEMO
    { label: 'Mode', value: 'Pune + Online' },
    { label: 'Duration', value: COURSE.duration },
    { label: 'Intern ID', value: 'AA-27-0047' }, // DEMO
  ],
  validity: 'Valid Jan – Apr 2027', // DEMO
  back: {
    title: 'What this card gets you',
    perks: [
      'Internship letter from Auto Appy',
      'Course completion certificate',
      '12+ client-grade automations for your portfolio',
      '1:1 mentoring from the Auto Appy team',
      'Placement assistance and freelance launch support',
    ],
    footer: 'Click to flip back',
  },
}

export const V1_MONTHS = [
  {
    month: 'Month 1',
    title: 'Foundations',
    theme: 'Think in systems',
    detail:
      'Learn to read a business like a consultant, then automate it. Master the Auto Appy platform and n8n, and understand how modern AI models reason, so every workflow you build has a clear business purpose.',
    topics: [
      'Business process mapping: audit any operation and pinpoint what to automate first',
      'Auto Appy end to end: triggers, actions, logic and multi-step workflows',
      'n8n workflow development with webhooks, REST APIs and JSON',
      'Prompt engineering for ChatGPT, Claude and Gemini',
      'Google Workspace automation across Sheets, Gmail and Calendar',
    ],
    build: 'A lead-capture system: website form → Google Sheets → instant WhatsApp alert',
    tools: [
      { name: 'Auto Appy', Icon: LuZap, color: '#147db5' },
      { name: 'n8n', Icon: SiN8N, color: '#EA4B71' },
      { name: 'ChatGPT', Icon: RiOpenaiFill, color: '#10a37f' },
      { name: 'Google Sheets', Icon: SiGooglesheets, color: '#0F9D58' },
    ],
  },
  {
    month: 'Month 2',
    title: 'Build',
    theme: 'Conversational AI & CRM',
    detail:
      'Build the systems businesses invest in first: AI chatbots that sell and support around the clock, and CRM pipelines that make sure no lead is ever lost.',
    topics: [
      'AI chatbots and AI agents for websites and WhatsApp, trained on a business’s own data',
      'WhatsApp Business Platform (Cloud API): templates, broadcasts and product catalogues',
      'CRM automation and sales pipelines on Auto Appy CRM, HubSpot and Zoho',
      'Multi-app workflows on Zapier and Make.com',
      'Automated nurture sequences across WhatsApp, email and SMS',
    ],
    build: 'An AI-powered WhatsApp sales assistant, fully integrated with a CRM',
    tools: [
      { name: 'WhatsApp', Icon: SiWhatsapp, color: '#25D366' },
      { name: 'Zapier', Icon: SiZapier, color: '#FF4F00' },
      { name: 'Make.com', Icon: SiMake, color: '#6D00CC' },
      { name: 'HubSpot', Icon: SiHubspot, color: '#FF7A59' },
    ],
  },
  {
    month: 'Month 3',
    title: 'Real clients',
    theme: 'Automate a live business',
    detail:
      'Put it all to work on live client projects. Scope, build and hand over automations for real businesses, and learn how retail, healthcare, real estate and education each operate.',
    topics: [
      'Instagram and social media automation: smart DM replies, comment-to-DM funnels, scheduled publishing',
      'Inventory and order management automation with low-stock alerts',
      'Custom business applications: dashboards and internal tools with automation built in',
      'Payment collection, invoicing and reminders with Razorpay',
      'Industry playbooks for retail, clinics, real estate and coaching',
    ],
    build: 'A production-ready automation, delivered to a real Pune business',
    tools: [
      { name: 'Instagram', Icon: SiInstagram, color: '#E4405F' },
      { name: 'Razorpay', Icon: SiRazorpay, color: '#0C2451' },
      { name: 'Supabase', Icon: SiSupabase, color: '#3ECF8E' },
      { name: 'Shopify', Icon: SiShopify, color: '#7AB55C' },
    ],
  },
  {
    month: 'Month 4',
    title: 'Launch',
    theme: 'Digital marketing & your career',
    detail:
      'Learn the growth side every business needs: digital marketing, SEO and AI-made content that brings customers in. Then take your own skills to market with a strong portfolio and dedicated placement support.',
    topics: [
      'Digital marketing: Meta and Google Ads, funnels, landing pages and analytics',
      'Search engine optimisation (SEO) and local ranking on Google',
      'Google Business Profile optimisation, posts and automated review requests',
      'AI video creation and content automation for social media',
      'Portfolio, proposals, pricing, and placement or freelancing',
    ],
    build: 'A capstone project and a professional portfolio website',
    tools: [
      { name: 'Meta Ads', Icon: SiMeta, color: '#0866FF' },
      { name: 'Google Ads', Icon: SiGoogleads, color: '#4285F4' },
      { name: 'Search Console', Icon: SiGooglesearchconsole, color: '#458CF5' },
      { name: 'ElevenLabs', Icon: SiElevenlabs, color: '#111111' },
    ],
  },
]

// Runs alongside all four months
export const V1_SOFT_TRACK = {
  label: 'Every week · all 4 months',
  title: 'Professional skills track',
  detail:
    'AI can write code. It can’t win a client, lead a meeting or own a deadline. Led by Sushank Walke (HR and personality development), this track builds the soft skills that get you hired and promoted.',
  items: [
    'Business communication',
    'Client handling & negotiation',
    'Presentations & live demos',
    'Personal branding on LinkedIn',
    'Interview preparation',
    'Teamwork & ownership',
  ],
}

export const V1_FACTS = [
  { Icon: LuCalendarDays, value: COURSE.duration, label: 'Internship-style · batch starts 5 Jan 2027' },
  { Icon: LuWallet, value: COURSE.feeLabel, label: 'All-inclusive fee · easy EMI options' },
  { Icon: LuMapPin, value: 'Pune + Online', label: 'Offline classroom or live online' },
  { Icon: LuArmchair, value: `${COURSE.seatsTotal} seats`, label: 'Small batches, personal mentoring' },
]
