// Text for the "Watch an automation build itself" section of V1.
// Every scenario plays the same 7 steps: message in, AI reply, customer confirms, lead saved,
// payment/booking sent, done. The businesses are illustrative examples, not real clients.
// DEMO: "Week 3" must match the real curriculum once it is final.
import { LuBot, LuCalendarCheck, LuDatabase, LuGraduationCap, LuHeartPulse, LuHouse, LuSend, LuStore } from 'react-icons/lu'
import { SiGooglecalendar, SiGooglesheets, SiHubspot, SiRazorpay, SiWhatsapp, SiZoho } from 'react-icons/si'

export const V1_DEMO = {
  eyebrow: 'See it, then build it',
  title: 'Watch an automation',
  titleAccent: 'build itself.',
  text: 'Watch closely. A real customer enquiry lands on WhatsApp and gets handled end to end: answered, saved, billed and confirmed, without anyone touching the phone.',
  finale: {
    title: 'You’ll build this in Week 3.',
    detail: 'On Auto Appy first, then the same flow on n8n and Make.com.',
    cta: 'Book a free demo class',
  },
}

// Shared node look: app name, icon and brand colour per node slot
const WHATSAPP = { app: 'WhatsApp', Icon: SiWhatsapp, color: '#25D366' }
const AI_AGENT = { app: 'AI Agent', Icon: LuBot, color: '#147db5' }
const REPLY = { app: 'Auto reply', Icon: LuSend, color: '#25D366' }

export const V1_DEMO_SCENARIOS = [
  {
    id: 'sweets',
    chip: 'Sweet shop',
    ChipIcon: LuStore,
    business: 'Shree Mithai',
    initials: 'SM',
    avatar: '#c98a1e',
    workflow: 'Order bot',
    human: 22,
    bot: 4,
    nodes: [
      { ...WHATSAPP, title: 'New message', log: 'Enquiry received from +91 98•••• 4410' },
      { ...AI_AGENT, title: 'Read & answer', log: 'Matched “kaju katli”, ₹850/kg, delivery to Kothrud' },
      { app: 'Google Sheets', Icon: SiGooglesheets, color: '#0F9D58', title: 'Save order', log: 'Row added: Kaju Katli · 2 kg · ₹1,700' },
      { app: 'Razorpay', Icon: SiRazorpay, color: '#0C2451', title: 'Payment link', log: 'Link created for ₹1,700' },
      { ...REPLY, title: 'Confirm order', log: 'Paid. Confirmation #SM-2417 sent' },
    ],
    chat: [
      { from: 'in', text: 'Hi, 2 kg kaju katli ka price kya hai? Kal delivery ho jayegi?' },
      { from: 'out', text: 'Namaste! 🙏 Kaju katli ₹850/kg, so 2 kg = ₹1,700. Haan, kal 11 AM se pehle Kothrud mein delivery ho jayegi.' },
      { from: 'in', text: 'Perfect, order kar do 👍' },
      { from: 'card', title: 'Kaju Katli · 2 kg', meta: '₹1,700 · Secure payment', action: 'Pay now', brand: 'Razorpay' },
      { from: 'system', text: '✓ Payment received · ₹1,700' },
      { from: 'out', text: 'Order confirmed ✅ #SM-2417. Kal 10:30 AM tak pahunch jayega. Dhanyavaad!' },
    ],
  },
  {
    id: 'clinic',
    chip: 'Clinic',
    ChipIcon: LuHeartPulse,
    business: 'Smile Dental Care',
    initials: 'SD',
    avatar: '#0ea5a4',
    workflow: 'Appointment bot',
    human: 18,
    bot: 5,
    nodes: [
      { ...WHATSAPP, title: 'New message', log: 'Enquiry received from +91 97•••• 2281' },
      { ...AI_AGENT, title: 'Check slots', log: 'Found 2 free slots on Saturday' },
      { app: 'Zoho CRM', Icon: SiZoho, color: '#E42527', title: 'Create patient', log: 'Patient created: Cleaning · Sat 4:30 PM' },
      { app: 'Google Calendar', Icon: SiGooglecalendar, color: '#4285F4', title: 'Book slot', log: 'Slot blocked for Dr. Kulkarni' },
      { ...REPLY, title: 'Confirm + reminder', log: 'Booked. Reminder set for 2:30 PM' },
    ],
    chat: [
      { from: 'in', text: 'Hello, teeth cleaning ke liye Saturday ka appointment mil sakta hai?' },
      { from: 'out', text: 'Hi! Saturday free slots: 11:00 AM and 4:30 PM. Cleaning is ₹800, about 30 min. Which one works?' },
      { from: 'in', text: '4:30 PM please' },
      { from: 'card', title: 'Teeth cleaning · Sat 4:30 PM', meta: 'Dr. Kulkarni · 30 min', action: 'Add to calendar', brand: 'Google Calendar' },
      { from: 'system', text: '✓ Appointment booked' },
      { from: 'out', text: 'All set ✅ See you Saturday at 4:30 PM. You’ll get a reminder 2 hours before.' },
    ],
  },
  {
    id: 'realty',
    chip: 'Real estate',
    ChipIcon: LuHouse,
    business: 'Skyline Realty',
    initials: 'SR',
    avatar: '#4f46e5',
    workflow: 'Lead bot',
    human: 30,
    bot: 6,
    nodes: [
      { ...WHATSAPP, title: 'New message', log: 'Lead received from Instagram ad → WhatsApp' },
      { ...AI_AGENT, title: 'Qualify lead', log: 'Budget ₹90L · 2BHK · Baner. 3 matches' },
      { app: 'HubSpot', Icon: SiHubspot, color: '#FF7A59', title: 'Create deal', log: 'Deal created, assigned to agent Rohan' },
      { app: 'Google Calendar', Icon: SiGooglecalendar, color: '#4285F4', title: 'Book site visit', log: 'Visit booked: Sun 11:00 AM' },
      { ...REPLY, title: 'Send brochure', log: 'Brochure + location pin sent' },
    ],
    chat: [
      { from: 'in', text: 'Baner mein 2BHK hai kya 90 lakh ke andar?' },
      { from: 'out', text: 'Yes! 3 options match. 2BHK, 980 sq ft, starting ₹84L, ready to move. Shall I book a site visit this Sunday?' },
      { from: 'in', text: 'Sunday 11 AM chalega' },
      { from: 'card', title: 'Site visit · Sun 11:00 AM', meta: 'Skyline Heights, Baner · with Rohan', action: 'Add to calendar', brand: 'Google Calendar' },
      { from: 'system', text: '✓ Site visit confirmed' },
      { from: 'out', text: 'Done ✅ Brochure and location pin are below. Rohan will call you 1 hour before.' },
    ],
  },
  {
    id: 'coaching',
    chip: 'Coaching',
    ChipIcon: LuGraduationCap,
    business: 'Auto Appy Academy',
    initials: 'AA',
    avatar: '#147db5',
    workflow: 'Admissions bot',
    human: 15,
    bot: 4,
    nodes: [
      { ...WHATSAPP, title: 'New message', log: 'Enquiry received from website chat → WhatsApp' },
      { ...AI_AGENT, title: 'Answer + nudge', log: 'Shared fee, EMI and next demo class' },
      { app: 'Auto Appy CRM', Icon: LuDatabase, color: '#147db5', title: 'Save student lead', log: 'Lead tagged: AI course · hot' },
      { app: 'Calendar', Icon: LuCalendarCheck, color: '#4285F4', title: 'Reserve demo seat', log: 'Seat reserved: Sat 11:00 AM' },
      { ...REPLY, title: 'Send Meet link', log: 'Location + Meet link sent' },
    ],
    chat: [
      { from: 'in', text: 'AI automation course ki details bhejo. Fees kitni hai?' },
      { from: 'out', text: 'Hi! It’s a 4-month AI & Automation Expert program, ₹50,000 with EMI. Free demo class this Saturday 11 AM. Book a seat?' },
      { from: 'in', text: 'Haan, book karo' },
      { from: 'card', title: 'Free demo class · Sat 11 AM', meta: 'Pune centre or live online', action: 'Confirm seat', brand: 'Auto Appy' },
      { from: 'system', text: '✓ Seat reserved' },
      { from: 'out', text: 'You’re in ✅ Location and Meet link sent. See you Saturday!' },
    ],
  },
]
