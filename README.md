# Coaching Center Landing Pages (Auto Appy demo)

Three landing-page design proposals for a coaching-center client, shown with
Auto Appy's own details and the **AI & Automation Expert Developer** course
(4 months, internship-style, ₹50,000 demo fee).

| URL   | Theme | Images used            |
| ----- | ----- | ---------------------- |
| `/v1` | Light | `src/assets/images-light` |
| `/v2` | Light | `src/assets/images-light` |
| `/v3` | Dark  | `src/assets/images-dark`  |

## Run

```bash
npm install
npm run dev
```

Needs Node 22 LTS or newer.

## Where things live

- `src/index.css`: brand tokens (colours, fonts, shadows). Every `--color-*` / `--font-*` becomes a Tailwind class.
- `src/components/common/constants/siteInfo.js`: Auto Appy contact details, socials, course facts.
- `src/components/LandingV1|V2|V3/`: one folder per version; sections in `components/`, text in `constants/`.
- `src/assets/mentors/`: mentor portraits (generated from the team's own photos).

## Brand

- Primary: Auto Appy blue `#147db5` (hover `#0f6392`, glow `#2ba9e6`)
- Secondary: growth green `#1fb36b` / `#218363`
- Accent: amber `#c98a1e` (badges only)
- Ink: `#102f45`
- Fonts: Geist (headings), Inter (body), Geist Mono (labels), Instrument Serif italic (accent words)
