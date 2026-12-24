# Abhishek & Kanika — Wedding Invitation (`invitation 26`)

Interactive 7-scene mobile wedding invitation built with **React 19**, **Vite 7**, **TypeScript**, **Tailwind CSS v4**, **GSAP**, and **Framer Motion**.

## Quick Start

```bash
npm install
npm run dev -- --host   # Preview locally or on your phone
npm run build           # Type-check (tsc --noEmit) + production build
```

## Project Structure

```text
├── public/
│   ├── audio/background.mp3          # Loops after tapping "Open Invitation"
│   ├── branding/ak-logo.webp         # Shared AK crest
│   ├── fonts/                        # Deduplicated webfonts + licenses/
│   └── scenes/
│       ├── 01-opening/               # Three-dome sunset, stone map, ornamental button
│       ├── 02-hero/                  # Palace portrait, vintage car, shadow, wheel discs
│       ├── 03-welcome/               # Garden, terrace, brass lantern, rose, branch
│       ├── 05-evening/               # Venue & Dress Code backdrops, outfits, SVGs
│       ├── 06-royal/                 # Doves atlas, rings, dusk, palace arch, lake, lanterns
│       └── 07-farewell/              # Driveway, ivory saloon (ribbon tuck + drive away)
└── src/
    ├── main.tsx
    ├── index.css                     # Single Tailwind v4 stylesheet (@font-face, keyframes, @layer components)
    ├── config/wedding.ts             # All editable text, names, date, venue, palette & copy
    ├── lib/
    │   ├── media.ts                  # Optional inline preview resolver
    │   └── journeyMotion.ts          # Hero → Families → Welcome GSAP timelines
    ├── app/WeddingJourney.tsx        # Root swipe/wheel/keyboard orchestrator + audio
    └── scenes/
        ├── 01-opening/               # WeddingOpening, sunsetArch, sunsetCamera
        ├── 02-hero/                  # RoyalArrival, drive
        ├── 03-families/              # Families
        ├── 04-welcome/               # LanternWelcome
        ├── 05-evening/               # EveningSections (wraps Save the Date → The Venue → Dress Code), lights
        ├── 06-royal/                 # SaveTheDateDoves, SendLoveBalcony, Details, flight
        └── 07-farewell/              # FarewellDrive, assets, drive (ribbon tuck + drive away)
```

## Common Edits

- **Names, parents, date/time, venue, dress code & copy:** Edit [src/config/wedding.ts](src/config/wedding.ts).
- **Background music:** Replace [public/audio/background.mp3](public/audio/background.mp3) (bump `?v=` in `coupleConfig.audioUrl` to bust cache).
- **Backend for "Send Your Love":** Pass `onSendLove={(note) => api.save(note)}` to `<WeddingJourney />` in `src/main.tsx`. While omitted, the form runs in local preview mode and shows *"Preview only · No message saved"* on confirmation.
- **Styles:** All layout and styling use Tailwind CSS utilities in JSX plus the single [src/index.css](src/index.css) (no per-component `.css` files).

## Font Licensing Notice

- **SIL OFL 1.1 (free for commercial use):** `Allura`, `Bodoni Moda`, `Cormorant Garamond`, `Pinyon Script` — see `public/fonts/licenses/`.
- **Personal use only:** `Chandia_PERSONAL_USE_ONLY.otf` — purchase a commercial license before commercial deployment (`public/fonts/licenses/Chandia-READ_BEFORE_ANY_USE.txt`).
