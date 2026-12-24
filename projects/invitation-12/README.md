# Dr. Shafeeq & Amal Diya — Luxury Nikkah & Wedding Invitation Website

A component-based luxury Islamic wedding invitation web application created for the **Bride Team**, built with React 19, TypeScript, Tailwind CSS, Framer Motion, and GSAP. Inspired by the client's high-fashion Instagram reference (`@zubizo_einvite` — *"From Qubool Hai to See You There"*).

---

## 💎 Features & Highlights

- **Cinematic Opening Gate**: Atmospheric grand palace entrance featuring a glowing "S & A" monogram wax seal, floating golden embers, and an interactive "OPEN INVITATION" button with sound unlock.
- **Background Music Player**: Features the custom soundtrack provided (`WhatsApp Video 2026-11-10 at 10.07.36 AM.mp3`), auto-playing on interaction with animated soundwave visualizers and a floating audio control pill.
- **Hero Section**: Architectural visual matching the Instagram reference reel with multi-arched sanctuary, candlelit marble aisle, white floral pedestals, and couple in traditional attire.
- **Upper Top Quotes**:
  - Sacred Bismillah in Arabic calligraphy (`بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ`)
  - Holy Quran Ayah on marriage: *Surah Ar-Rum (30:21)* in Arabic with English translation
  - Customizable Upper Quote slot (`"xxxx"`) with interactive in-place live preview and editing.
- **Sacred Announcement (THIS IS BRIDE TEAM)**:
  - **Bride**: Amal Diya, D/O Muhammed Haneefa (bAsHi) & Shahina, Palliparambil House, Kizhuppillikkara
  - **Brother**: Aloof (Direct Mobile: 7994545452)
  - **Groom**: Dr. Shafeeq, S/O Aboobacker Sidhik, Kulangarakkattil House, Biyyam, Edappal
- **Save The Date & Live Countdown**:
  - Full July 2027 calendar grid highlighting Saturday, 24th July
  - Real-time countdown timer to 24 July 2027 (12:30 PM IST)
  - One-click **Google Calendar** and **Apple iCal** integration
- **Day Itinerary / Timeline**:
  - 11:30 AM: Guest Arrival & Welcome Refreshments
  - 12:30 PM: Solemn Nikkah Ceremony
  - 01:00 PM: Royal Wedding Luncheon (Lunchtime Feast)
  - 02:15 PM: Stage Greetings & Photography
  - 03:30 PM: Sweet Favours & Farewell
- **Venue Showcase**:
  - **Majestic Ceremonials Convention Center**, Koprakalam, Thalikulam, Thrissur, Kerala
  - One-click Google Maps navigation, driving directions, and copy address actions.
- **Bride Team RSVP**:
  - Direct call and pre-filled WhatsApp greeting to Aloof (`7994545452`)
  - Interactive RSVP submission with attendance options, guest count, and golden confetti burst.
- **Continuous Ethereal Effects**: Slow drifting white jasmine petals and golden dust overlay across all sections.

---

## 🚀 Running Locally

```bash
# In e:\Rhodnet\Works\INVITATIONS\invitation 12
npm run dev
```

Visit [http://localhost:5182](http://localhost:5182) in your browser.
To inspect the main page directly without opening the gate, visit [http://localhost:5182/?open=true](http://localhost:5182/?open=true).

---

## 📁 Project Architecture

```
invitation 12/
├── public/
│   ├── assets/
│   │   ├── hero/nikkah_sanctuary.jpg
│   │   ├── opening/grand_palace_entrance.jpg
│   │   └── venue/convention_center.jpg
│   ├── audio/
│   │   └── background_music.mp3
│   └── fonts/
├── src/
│   ├── components/
│   │   ├── AudioPlayer.tsx
│   │   ├── FallingPetalsOverlay.tsx
│   │   ├── HeroSection.tsx
│   │   ├── OpeningPage.tsx
│   │   ├── RsvpSection.tsx
│   │   ├── SacredAnnouncement.tsx
│   │   ├── SaveTheDateSection.tsx
│   │   ├── TimelineSection.tsx
│   │   ├── UpperTopQuoteSection.tsx
│   │   ├── VenueSection.tsx
│   │   └── WeddingFooter.tsx
│   ├── data/
│   │   └── invitationData.ts
│   ├── types/
│   │   └── invitation.ts
│   ├── utils/
│   │   └── calendar.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

