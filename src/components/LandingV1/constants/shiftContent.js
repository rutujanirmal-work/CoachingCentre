// Text for "The shift" section of V1: industry tabs, each showing what companies in that domain
// hired for before and what they hire for now.
// This is the core message of the page: AI now does the routine work, so every role now asks for
// AI + business + soft skills, and almost nobody teaches that mix. Keep the tone confident.
// The roles and skills below are an illustration of hiring trends, not survey data.
import { LuChartPie, LuCode, LuHeadset, LuMegaphone, LuPackage, LuPenTool, LuTrendingUp, LuUsers } from 'react-icons/lu'

export const V1_SHIFT = {
  eyebrow: 'The shift nobody is teaching',
  title: 'AI does the routine work now.',
  titleAccent: 'Every job is being rewritten.',
  text: 'Not just developers. In every industry, across marketing, sales, HR, support and operations, companies have stopped hiring for tasks AI can do. They now ask for people who can direct AI, understand the business and work well with others. That mix is rare, it pays well, and almost nobody teaches it.',
  tabsLabel: 'Pick an industry',
  before: { year: 'Earlier · 2023', role: 'Companies hired a', skills: 'What they asked for' },
  after: { year: '2026 onwards', role: 'Companies now hire a', skills: 'What they ask for now' },
  changed: 'What changed',
  illustration: 'Illustration of hiring trends across industries',
}

// Skill types: colour + legend
export const V1_SKILL_TYPES = {
  ai: { label: 'AI & automation', dot: 'bg-brand-500', chip: 'bg-brand-50 text-brand-700 ring-brand-100', bar: 'from-brand-600 to-brand-400' },
  biz: { label: 'Business & marketing', dot: 'bg-growth-500', chip: 'bg-growth-50 text-growth-700 ring-growth-100', bar: 'from-growth-600 to-growth-400' },
  soft: { label: 'Soft skills', dot: 'bg-[#8b5cf6]', chip: 'bg-[#f3efff] text-[#6d3fd6] ring-[#e6ddff]', bar: 'from-[#7c4ddb] to-[#a78bfa]' },
}

// `where` = the industry (`tab` = shorter name for its tab, if needed). `why` = one line on what changed in that domain.
// Each skill has a short `note` that says what it means on the job
export const V1_ROLES = [
  {
    Icon: LuMegaphone,
    where: 'Marketing',
    why: 'AI writes the posts in seconds. Companies now pay for people who turn that content into ads, leads and sales.',
    old: {
      title: 'Marketing Executive',
      skills: [
        { name: 'Posting on social media', note: 'Manual posts with no clear link to sales' },
        { name: 'Cold calling leads', note: 'Long call lists, low conversions' },
        { name: 'Weekly Excel reports', note: 'Hours spent copying numbers' },
        { name: 'One-size-fits-all ads', note: 'The same creative for every audience' },
      ],
    },
    next: {
      title: 'Growth Marketer',
      skills: [
        { name: 'AI content & video', type: 'ai', note: 'Creates posts, reels and ad videos in minutes with AI tools' },
        { name: 'Meta & Google Ads', type: 'biz', note: 'Runs campaigns that bring measurable leads, not just likes' },
        { name: 'Data-driven decisions', type: 'biz', note: 'Reads the numbers and moves budget to what converts' },
        { name: 'Storytelling', type: 'soft', note: 'Turns a brand into a message customers remember' },
      ],
    },
  },
  {
    Icon: LuCode,
    where: 'Software & IT',
    why: 'AI writes most of the code. The value is in knowing what the business needs and getting it built fast.',
    old: {
      title: 'Software Developer',
      skills: [
        { name: 'Coding in Java / PHP', note: 'Writing every line by hand' },
        { name: 'Building CRUD screens', note: 'The same forms and tables, project after project' },
        { name: 'Manual testing', note: 'Clicking through screens to find bugs' },
        { name: 'Working from tickets', note: 'Building what is written, nothing more' },
      ],
    },
    next: {
      title: 'AI Solutions Developer',
      skills: [
        { name: 'Directing AI coding tools', type: 'ai', note: 'Ships features faster by guiding AI and reviewing its output' },
        { name: 'Workflow automation', type: 'ai', note: 'Connects CRMs, WhatsApp and payments with Auto Appy, n8n and Make' },
        { name: 'Business problem framing', type: 'biz', note: 'Understands the business first, then decides what to build' },
        { name: 'Client communication', type: 'soft', note: 'Explains solutions clearly to non-technical owners' },
      ],
    },
  },
  {
    Icon: LuHeadset,
    where: 'Customer support',
    tab: 'Support',
    why: 'Chatbots answer the routine questions 24/7. People are hired to design those flows and handle what really matters.',
    old: {
      title: 'Support Executive',
      skills: [
        { name: 'Answering calls & emails', note: 'The same questions, all day long' },
        { name: 'Logging tickets', note: 'Copying details into spreadsheets' },
        { name: 'Scripted replies', note: 'No time for customers who need real help' },
        { name: 'Office-hours service', note: 'Customers wait until the office opens' },
      ],
    },
    next: {
      title: 'Customer Experience Lead',
      skills: [
        { name: 'AI chatbot management', type: 'ai', note: 'Builds and trains bots that reply 24/7 on WhatsApp and web' },
        { name: 'CRM automation', type: 'ai', note: 'Every query logged, tagged and followed up automatically' },
        { name: 'Process improvement', type: 'biz', note: 'Finds why customers complain and fixes it at the source' },
        { name: 'Empathy & de-escalation', type: 'soft', note: 'Handles the sensitive cases a bot should never touch' },
      ],
    },
  },
  {
    Icon: LuUsers,
    where: 'Human resources',
    tab: 'HR',
    why: 'Screening and scheduling run on autopilot. HR now means building teams, culture and smarter hiring systems.',
    old: {
      title: 'HR Executive',
      skills: [
        { name: 'Screening resumes by hand', note: 'Reading hundreds of CVs one by one' },
        { name: 'Attendance in Excel', note: 'Monthly sheets and manual corrections' },
        { name: 'Scheduling interviews', note: 'Endless calls to match calendars' },
        { name: 'Paper onboarding', note: 'Forms, files and follow-ups' },
      ],
    },
    next: {
      title: 'People & Ops Partner',
      skills: [
        { name: 'AI hiring workflows', type: 'ai', note: 'Shortlists, schedules and updates candidates automatically' },
        { name: 'HR dashboards', type: 'biz', note: 'Tracks hiring speed, attrition and team health live' },
        { name: 'Coaching & feedback', type: 'soft', note: 'Helps people grow, not just manages paperwork' },
        { name: 'Culture building', type: 'soft', note: 'Creates a workplace good people want to stay in' },
      ],
    },
  },
  {
    Icon: LuTrendingUp,
    where: 'Sales',
    why: 'Follow-ups and reminders send themselves. Sales teams now want people who build pipelines and close with trust.',
    old: {
      title: 'Sales Executive',
      skills: [
        { name: 'Calling from lead lists', note: 'Cold calls with no context' },
        { name: 'Manual follow-ups', note: 'Leads forgotten after the first call' },
        { name: 'Diary-based tracking', note: 'Deals kept in notebooks, not systems' },
        { name: 'Same pitch for everyone', note: 'One script, every customer' },
      ],
    },
    next: {
      title: 'Sales & Automation Specialist',
      skills: [
        { name: 'CRM pipelines', type: 'ai', note: 'Every lead tracked from first message to payment' },
        { name: 'WhatsApp sales funnels', type: 'ai', note: 'Automated replies, reminders and offers that close deals' },
        { name: 'Consultative selling', type: 'biz', note: 'Understands the buyer\'s problem before offering a fix' },
        { name: 'Negotiation', type: 'soft', note: 'Closes with confidence and protects the margin' },
      ],
    },
  },
  {
    Icon: LuPackage,
    where: 'Operations',
    why: 'Registers and data entry are automated. Ops roles go to people who map processes and remove bottlenecks.',
    old: {
      title: 'Operations Executive',
      skills: [
        { name: 'Data entry', note: 'Typing the same numbers into many systems' },
        { name: 'Paper inventory registers', note: 'Stock counted by hand, errors found late' },
        { name: 'Chasing updates on calls', note: 'Following up with every team, every day' },
        { name: 'Month-end reporting', note: 'Problems found weeks after they start' },
      ],
    },
    next: {
      title: 'Ops Automation Manager',
      skills: [
        { name: 'Inventory automation', type: 'ai', note: 'Stock levels, reorders and alerts that run themselves' },
        { name: 'Process mapping', type: 'biz', note: 'Spots bottlenecks and redesigns how work flows' },
        { name: 'Live dashboards', type: 'biz', note: 'Sees problems the same day, not at month end' },
        { name: 'Ownership', type: 'soft', note: 'Takes charge of outcomes, not just tasks' },
      ],
    },
  },
  {
    Icon: LuPenTool,
    where: 'Content & media',
    tab: 'Content',
    why: 'Anyone can generate a blog. Companies want people who rank it on Google and keep the brand voice sharp.',
    old: {
      title: 'Content Writer',
      skills: [
        { name: 'Writing blogs from scratch', note: 'One article takes a full day' },
        { name: 'Basic keyword stuffing', note: 'Pages written for bots, not readers' },
        { name: 'One post a day', note: 'Volume over quality' },
        { name: 'Working in isolation', note: 'No link to sales or marketing goals' },
      ],
    },
    next: {
      title: 'AI Content Strategist',
      skills: [
        { name: 'AI writing & video tools', type: 'ai', note: 'Produces blogs, reels and AI videos in a fraction of the time' },
        { name: 'SEO & Google Business Profile', type: 'biz', note: 'Ranks the business on Google Search and Maps' },
        { name: 'Brand voice', type: 'soft', note: 'Keeps every piece consistent and on-brand' },
        { name: 'Editorial judgment', type: 'soft', note: 'Knows what to publish, what to fix and what to cut' },
      ],
    },
  },
  {
    Icon: LuChartPie,
    where: 'Data & analytics',
    why: 'AI builds the report in minutes. The job is spotting what to automate next and explaining it to leadership.',
    old: {
      title: 'Data Analyst',
      skills: [
        { name: 'Manual Excel analysis', note: 'Formulas rebuilt every month' },
        { name: 'Static monthly reports', note: 'Numbers arrive too late to act on' },
        { name: 'Copy-paste between sheets', note: 'Hours lost, errors added' },
        { name: 'Reporting only', note: 'Shares numbers, not decisions' },
      ],
    },
    next: {
      title: 'AI Business Analyst',
      skills: [
        { name: 'AI-assisted analysis', type: 'ai', note: 'Gets answers from data in minutes using AI' },
        { name: 'Spotting automation wins', type: 'biz', note: 'Finds the processes that save the most time and money' },
        { name: 'Presenting insights', type: 'soft', note: 'Turns numbers into a clear story for leadership' },
        { name: 'Stakeholder management', type: 'soft', note: 'Gets teams to act on what the data says' },
      ],
    },
  },
]
