// Text for the V1 "2027 readiness check": a 60-second self check under "The shift" that turns
// the message (companies now hire for AI + business + soft skills) into a lead.
// The visitor picks who they are (this sets their goal and which skills to learn first),
// ticks the skills they already have, sees their score and first steps,
// then sends the result to Auto Appy on WhatsApp to get a free roadmap.

export const V1_READY = {
  eyebrow: 'Free · 60-second check',
  title: 'How ready are you for',
  titleAccent: '2027 hiring?',
  text: 'Tick what you can already do. See your gap against what companies now ask for, and get a free roadmap to close it.',
  stepWho: 'I am a',
  stepSkills: 'I can already',
  // `order` = which skills this person should learn first (names from V1_READY_SKILLS, most important first)
  who: [
    {
      label: 'Student',
      goal: 'An internship and a job-ready portfolio before you graduate',
      order: ['Build a chatbot or automation', 'Use ChatGPT & AI tools for real work', 'Present ideas with confidence', 'Connect apps with n8n, Zapier or Make', 'Run Meta or Google Ads', 'Rank a business on Google', 'Talk to clients and close a deal', 'Map how a business makes money', 'Lead a project end to end'],
    },
    {
      label: 'Fresher',
      goal: 'A well-paid first job in months, not years of trial and error',
      order: ['Build a chatbot or automation', 'Connect apps with n8n, Zapier or Make', 'Talk to clients and close a deal', 'Run Meta or Google Ads', 'Rank a business on Google', 'Present ideas with confidence', 'Use ChatGPT & AI tools for real work', 'Map how a business makes money', 'Lead a project end to end'],
    },
    {
      label: 'Working professional',
      goal: 'A promotion or a switch into an AI-first role, without starting over',
      order: ['Connect apps with n8n, Zapier or Make', 'Map how a business makes money', 'Lead a project end to end', 'Build a chatbot or automation', 'Use ChatGPT & AI tools for real work', 'Run Meta or Google Ads', 'Rank a business on Google', 'Present ideas with confidence', 'Talk to clients and close a deal'],
    },
    {
      label: 'Business owner',
      goal: 'Automate your own business: more leads, less manual work',
      order: ['Connect apps with n8n, Zapier or Make', 'Build a chatbot or automation', 'Run Meta or Google Ads', 'Rank a business on Google', 'Map how a business makes money', 'Use ChatGPT & AI tools for real work', 'Talk to clients and close a deal', 'Present ideas with confidence', 'Lead a project end to end'],
    },
  ],
  goalLabel: 'Your goal',
  firstLabel: 'Learn these first',
  moreLabel: (n) => `+ ${n} more skills covered in the program`,
  scoreLabel: 'Ready for 2027',
  gapDone: 'Nothing missing. Let’s turn it into a portfolio.',
  verdicts: [
    { upTo: 33, text: 'Big gap, big opportunity. This is where most of our interns start.' },
    { upTo: 66, text: 'Good base. The missing pieces are the ones companies pay most for.' },
    { upTo: 99, text: 'Almost there. A few skills away from a high-value role.' },
    { upTo: 100, text: 'You are ahead. Next step: client projects and a portfolio that proves it.' },
  ],
  form: {
    name: 'Your name',
    phone: 'WhatsApp number',
    phoneHint: '10-digit mobile number',
    submit: 'Get my free roadmap',
    note: 'Opens WhatsApp with your result. A mentor replies with your personal roadmap. No spam.',
  },
}

// Skills to tick: three of each kind companies now ask for (types match V1_SKILL_TYPES)
export const V1_READY_SKILLS = [
  { name: 'Use ChatGPT & AI tools for real work', type: 'ai' },
  { name: 'Build a chatbot or automation', type: 'ai' },
  { name: 'Connect apps with n8n, Zapier or Make', type: 'ai' },
  { name: 'Run Meta or Google Ads', type: 'biz' },
  { name: 'Rank a business on Google', type: 'biz' },
  { name: 'Map how a business makes money', type: 'biz' },
  { name: 'Present ideas with confidence', type: 'soft' },
  { name: 'Talk to clients and close a deal', type: 'soft' },
  { name: 'Lead a project end to end', type: 'soft' },
]
