// Text for the V1 "How you learn" section: one week inside the program, day by day.
// Core message: less lecture, more doing. Every week runs like a client project:
// learn it, build it, present it, with soft skills practised every week.
// Times and batch size are DEMO values; confirm before going live.
import workshop from '../../../assets/images-light/workshop-light.webp'
import { COURSE } from '../../common/constants/siteInfo'

export const V1_LEARN = {
  eyebrow: 'How you learn',
  title: 'Learn it on Monday.',
  titleAccent: 'Pitch it to a client by Friday.',
  text: 'Every week follows the rhythm of a real client project: learn it, build it, present it. Classes run at our Pune office and live online, so you never miss a session.',
  image: {
    src: workshop,
    alt: 'An Auto Appy mentor explains a lead automation flow to students working on laptops in the Auto Appy office, Pune',
  },
  badges: ['Offline · Pune office', 'Live online', 'Every class recorded'],
  batch: `Max ${COURSE.seatsTotal} per batch`,
  weekLabel: 'A week in the program',
  ledBy: 'Led by',
  outcome: 'By the end of the day',
}

// type matches the skill colours used across the page (ai | biz | soft). mentor = id from V1_MENTOR_LIST
export const V1_WEEK = [
  {
    day: 'Mon',
    title: 'Concept class',
    time: '10:00 – 12:00',
    mode: 'Offline + live',
    type: 'ai',
    mentor: 'mitesh',
    what: 'A new tool and the business problem it solves, explained on a real example before you touch a single setting.',
    outcome: 'You know why a business needs it, not just how it works.',
  },
  {
    day: 'Tue',
    title: 'Build lab',
    time: '10:00 – 1:00',
    mode: 'Offline lab',
    type: 'ai',
    mentor: 'mitesh',
    what: 'You build the automation yourself on Auto Appy, n8n or Make.com, with a mentor beside you when you get stuck.',
    outcome: 'A working automation of your own, running end to end.',
  },
  {
    day: 'Wed',
    title: 'Professional skills',
    time: '11:00 – 12:30',
    mode: 'Offline + live',
    type: 'soft',
    mentor: 'sushank',
    what: 'Communication, presenting, client calls and interview practice, in small groups with honest feedback.',
    outcome: 'One skill companies hire for, practised out loud.',
  },
  {
    day: 'Thu',
    title: 'Client brief day',
    time: '10:00 – 1:00',
    mode: 'At the office',
    type: 'biz',
    mentor: 'hrithik',
    what: 'You get a business brief, map the problem, plan the fix and start building it like a real Auto Appy project.',
    outcome: 'A plan a business owner would actually say yes to.',
  },
  {
    day: 'Fri',
    title: 'Demo & feedback',
    time: '4:00 – 6:00',
    mode: 'Offline + live',
    type: 'soft',
    mentor: 'hrithik',
    what: 'You present your work to mentors the way you would to a client, and get feedback on both the build and the pitch.',
    outcome: 'A finished delivery added to your portfolio.',
  },
  {
    day: 'Sat',
    title: 'Doubt clinic & 1:1',
    time: '11:00 – 1:00',
    mode: 'Live online',
    type: 'biz',
    mentor: 'rutuja',
    what: 'Clear doubts, catch up on anything you missed and get personal guidance on your projects and career.',
    outcome: 'No doubt carried into next week.',
  },
]
