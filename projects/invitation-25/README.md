# Invitation 25 — Karrthik & Kirbantnie

Mobile-first South Indian digital wedding invitation built with **React 19**, **Vite**, **TypeScript**, **Tailwind CSS v4**, **GSAP**, and **Framer Motion**.

---

## Project Structure

```text
invitation 25/
├── index.html                        # App shell & metadata
├── package.json                      # Scripts & dependencies
├── tsconfig.json                     # Strict TypeScript config
├── vite.config.ts                    # Vite + Tailwind v4 & chunk config
├── public/
│   ├── assets/                       # Opening hero video, poster/plate artwork & theme audio
│   └── fonts/                        # Fallback local WOFF2/OTF fonts
└── src/
    ├── main.tsx                      # React entry point
    ├── App.tsx                       # Root flow, audio player & 8-stage section sequence
    ├── index.css                     # Single Tailwind v4 stylesheet, @font-face faces & keyframes
    ├── vite-env.d.ts
    ├── config/                       # Single place for editable wedding details & wording
    │   ├── content.ts                # Couple names, invitation wording & event schedule
    │   └── details.ts                # Hero media paths, formal names & closing copy
    ├── components/
    │   ├── common/                   # Reusable primitives & hooks shared across sections
    │   │   ├── AmbientPetalsLayer.tsx
    │   │   ├── FitText.tsx
    │   │   ├── Music.tsx
    │   │   └── useEntrance.ts
    │   └── sections/                 # Vertical sections ordered top-to-bottom
    │       ├── opening/              # Stage 1: Closed pink kankotri book -> reveal video
    │       ├── invitation/           # Stage 2: Sacred blessing & formal announcement (#announcement)
    │       ├── celebrations/         # Stage 3: Couple portrait framed overview (#celebrations)
    │       ├── events/               # Stages 4 & 5: Ceremony (#ceremony) & Reception (#reception)
    │       ├── rsvp/                 # Stage 6: Interactive RSVP form (#rsvp)
    │       ├── countdown/            # Stage 7: Live countdown plaques (#countdown)
    │       └── closing/              # Stage 8: Interactive blessing wire & finale (#closing)
    └── assets/                       # Bundled section WebP/PNG layers, audio, fonts & metadata JSON
        ├── audio/
        ├── celebrations/
        ├── closing/
        ├── countdown/
        ├── events/
        ├── fonts/
        ├── hero/
        ├── invitation/
        └── rsvp/
```

---

## Customization Guide

- **Couple names, invitation wording & event times**: Edit [`src/config/content.ts`](src/config/content.ts).
  - Ceremony and reception times use Penang local calendar strings (`YYYY-MM-DD`, 24-hour `HH:mm`, `+08:00`). Both [`Countdown`](src/components/sections/countdown/Countdown.tsx) and [`EventChapters`](src/components/sections/events/EventCard.tsx) read from `weddingEvents`.
- **Opening hero media & closing blessing copy**: Edit [`src/config/details.ts`](src/config/details.ts).
- **RSVP copy & live submission endpoint**:
  - Labels, `+91` placeholder (`phoneHint`), choices, and validation messages live in [`src/components/sections/rsvp/content.ts`](src/components/sections/rsvp/content.ts).
  - Set `VITE_RSVP_ENDPOINT` in `.env.local` (expects HTTP `204` or JSON `{"ok":true}`) or pass a custom `onReply` handler in [`src/App.tsx`](src/App.tsx). When unset, the form submits safely in local **RSVP preview** mode.
- **Countdown labels & fallback blessing modal**: Edit [`src/components/sections/countdown/content.ts`](src/components/sections/countdown/content.ts).
- **Skip opening video during development**: Append `?open` or `?hero` to the URL (e.g. `http://localhost:5173/?open`).

---

## Commands

```sh
npm install       # Install dependencies
npm run dev       # Start local Vite dev server
npm run build     # Type-check (tsc --noEmit) and build dist/
npm run preview   # Preview production dist/ bundle locally
```
