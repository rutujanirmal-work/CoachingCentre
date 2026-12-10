// Text for the final call to action of V1: batch countdown + free demo class booking.
// The form has no backend: it builds a WhatsApp message with the booking and opens the chat.
// Demo days, times and seats are DEMO: confirm with the client before going live.
import { COURSE } from '../../common/constants/siteInfo'

export const V1_ENQUIRY = {
  eyebrow: 'Free demo class',
  title: 'AI won’t wait.',
  titleAccent: 'Neither should you.',
  text: 'Spend one hour with the mentors, watch a real client automation being built, and decide with zero pressure.',
  countdownLabel: `The ${COURSE.nextBatch} batch starts in`,
  units: ['Days', 'Hours', 'Mins', 'Secs'],
  started: 'The batch has started. Ask us about the next one.',
  promises: ['Free 60-minute demo class', 'Meet the mentors in Pune or online', 'No payment needed to book'],
  seats: (left, total) => `Only ${left} of ${total} seats left`,
  call: 'Prefer to talk?',

  form: {
    title: 'Book your free demo class',
    sub: 'Takes 20 seconds. We confirm on WhatsApp.',
    dayLabel: 'Pick a day',
    modeLabel: 'Join from',
    timeLabel: 'Pick a time',
    modes: ['Pune office', 'Live online'],
    slots: ['11:00 AM', '4:00 PM', '6:30 PM'],
    name: 'Your name',
    phone: 'WhatsApp number',
    phoneHint: '10-digit mobile number',
    whoLabel: 'I am a',
    who: ['Student', 'Working professional', 'Business owner', 'Freelancer'],
    submit: 'Book my free demo',
    privacy: 'We only use your number to confirm your demo. No spam, ever.',
  },

  done: {
    title: (name) => `Almost done, ${name}!`,
    text: 'Send the WhatsApp message that just opened and our team will confirm your seat within minutes.',
    reopen: 'Open WhatsApp again',
    edit: 'Change details',
  },

  message: ({ name, phone, who, day, time, mode }) =>
    [
      `Hi Auto Appy, I'd like to book a free demo class for the ${COURSE.name} program.`,
      `Name: ${name}`,
      `I am a: ${who}`,
      `Day: ${day}`,
      `Time: ${time} (${mode})`,
      `WhatsApp: ${phone}`,
    ].join('\n'),
}
