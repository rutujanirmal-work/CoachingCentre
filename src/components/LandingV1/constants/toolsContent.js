import { RiOpenaiFill } from 'react-icons/ri'
import {
  SiCalendly,
  SiClaude,
  SiElevenlabs,
  SiFacebook,
  SiGmail,
  SiGoogleanalytics,
  SiGooglecalendar,
  SiGooglegemini,
  SiGooglesearchconsole,
  SiGooglesheets,
  SiHubspot,
  SiInstagram,
  SiMake,
  SiN8N,
  SiNotion,
  SiPerplexity,
  SiPython,
  SiRazorpay,
  SiShopify,
  SiSupabase,
  SiTelegram,
  SiWhatsapp,
  SiWordpress,
  SiZapier,
  SiZoho,
} from 'react-icons/si'

// Version 1, section 2: the tools students learn, drawn as an integration hub.
// Auto Appy sits in the centre; AI tools orbit on the inner ring, business channels on the outer ring,
// with lines from the hub to every tool. Auto Appy is always the first thing you see.
export const V1_TOOLS = {
  eyebrow: 'The stack you’ll master',
  title: ['25+ tools.', 'One skill:'],
  titleAccent: 'making them work together.',
  text: 'Anyone can learn one app. Businesses pay for the person who connects them: a WhatsApp enquiry that reaches the AI, lands in the CRM and gets a reply, without a human touching it.',
  hub: {
    name: 'Auto Appy',
    tag: 'Our platform',
  },
  // Summary rows next to the hub. `ring` ties a row to the ring it describes (for the hover highlight).
  groups: [
    { value: '11', label: 'AI & automation tools', detail: 'n8n, Zapier, Make.com, ChatGPT, Claude…', ring: 0 },
    { value: '15', label: 'Business channels', detail: 'WhatsApp, Instagram, Gmail, Razorpay, Zoho…', ring: 1 },
    { value: '1,000+', label: 'Apps through Auto Appy', detail: 'If it has an API, you can automate it', ring: null },
  ],
  // rows[0] = inner ring, rows[1] = outer ring. `color` is each tool's brand colour.
  rows: [
    {
      label: 'Automation & AI',
      items: [
        { name: 'n8n', icon: SiN8N, color: '#EA4B71' },
        { name: 'Zapier', icon: SiZapier, color: '#FF4F00' },
        { name: 'Make.com', icon: SiMake, color: '#6D00CC' },
        { name: 'ChatGPT', icon: RiOpenaiFill, color: '#10A37F' },
        { name: 'Claude', icon: SiClaude, color: '#D97757' },
        { name: 'Gemini', icon: SiGooglegemini, color: '#8E75B2' },
        { name: 'Perplexity', icon: SiPerplexity, color: '#1FB8CD' },
        { name: 'ElevenLabs', icon: SiElevenlabs, color: '#102F45' },
        { name: 'Python', icon: SiPython, color: '#3776AB' },
        { name: 'Supabase', icon: SiSupabase, color: '#3ECF8E' },
        { name: 'Notion', icon: SiNotion, color: '#102F45' },
      ],
    },
    {
      label: 'Business channels',
      items: [
        { name: 'WhatsApp', icon: SiWhatsapp, color: '#25D366' },
        { name: 'Instagram', icon: SiInstagram, color: '#E4405F' },
        { name: 'Facebook', icon: SiFacebook, color: '#0866FF' },
        { name: 'Gmail', icon: SiGmail, color: '#EA4335' },
        { name: 'Google Sheets', icon: SiGooglesheets, color: '#34A853' },
        { name: 'Google Calendar', icon: SiGooglecalendar, color: '#4285F4' },
        { name: 'Telegram', icon: SiTelegram, color: '#26A5E4' },
        { name: 'Razorpay', icon: SiRazorpay, color: '#0C69E6' },
        { name: 'HubSpot', icon: SiHubspot, color: '#FF7A59' },
        { name: 'Zoho', icon: SiZoho, color: '#E42527' },
        { name: 'Shopify', icon: SiShopify, color: '#7AB55C' },
        { name: 'WordPress', icon: SiWordpress, color: '#21759B' },
        { name: 'Calendly', icon: SiCalendly, color: '#006BFF' },
        { name: 'Google Analytics', icon: SiGoogleanalytics, color: '#E37400' },
        { name: 'Search Console', icon: SiGooglesearchconsole, color: '#458CF5' },
      ],
    },
  ],
}
