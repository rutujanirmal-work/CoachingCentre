// Text for the "Fees & EMI" section of V1: an admission pass (boarding-pass style) with fare plans,
// a seat map, and a slider that shows how fast the fee pays back.
// Every amount here is DEMO: confirm plans, EMI partner and discounts with the client before going live.
import { COURSE } from '../../common/constants/siteInfo'

export const V1_FEES = {
  eyebrow: 'Fees & EMI',
  title: 'One fee.',
  titleAccent: 'Paid back by your third client.',
  text: 'No hidden charges. Tools, projects, mentoring and your certificate are all inside one price, with easy instalments and EMI if you need them.',

  pass: {
    brand: 'Admission pass',
    number: 'AA-27-0047', // DEMO, same as the intern ID card
    from: { code: 'YOU', label: 'Any background' },
    to: { code: 'PRO', label: 'AI & Automation Expert' },
    duration: COURSE.duration,
    fields: [
      { label: 'Boarding', value: COURSE.nextBatch },
      { label: 'Gate', value: 'Pune office + online' },
      { label: 'Class', value: 'Internship-style' },
      { label: 'Batch size', value: `Max ${COURSE.seatsTotal}` },
    ],
    fareLabel: 'Choose your fare',
    includesLabel: 'Included',
    includes: ['Live + offline classes', '12 client projects', '1:1 mentoring', 'Internship letter', 'Certificate', 'Placement support'],
  },

  stub: {
    seatsLabel: 'Seats left',
    left: COURSE.seatsLeft,
    total: COURSE.seatsTotal,
    mapLabel: (left, total) => `${left} of ${total} seats still open`,
    cta: 'Reserve my seat',
    ctaAlt: 'Ask about EMI',
    ctaAltMessage: (plan) => `Hi Auto Appy, I'd like to join the ${COURSE.name} program with the "${plan}" option. Please share the details.`,
  },

  roi: {
    label: 'Clients you sign in the 6 months after your internship',
    hint: 'Drag to see your return',
    project: 18000, // DEMO: one starter project, like the Glow Studio invoice in Career outcomes
    min: 1,
    max: 10,
    start: 4,
    earnLabel: 'You earn',
    returnLabel: 'Return on your fee',
    recoveredLabel: 'Fee recovered',
    note: 'Based on a ₹18,000 starter project. Indicative only; your results depend on your work.',
  },

  trust: 'Not sure yet? Attend a free demo class before you pay anything.',
}

// DEMO fare plans
export const V1_PLANS = [
  { id: 'full', label: 'Pay once', price: '₹50,000', per: 'one time', detail: 'Lowest total · free 1:1 career session', tag: 'Best value' },
  { id: 'parts', label: '3 instalments', price: '₹18,000', per: '× 3', detail: 'At joining, month 2 and month 3 · total ₹54,000', tag: null },
  { id: 'emi', label: 'No-cost EMI', price: '₹8,334', per: '/ month', detail: '6 months · cards and finance partners', tag: 'Popular' },
]
