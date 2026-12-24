# Sai Krishna & Charu Nethra

Open **SC-Preview.html** directly in a browser. Tap **Open the Invitation**, then **Scroll down** on the countdown page. Swipe up through the welcome to see both events. The top-right control pauses and resumes music. Refresh to replay the entrance.

## Inside this package

- **SC-Prompts.txt** contains one paste-ready React and animation brief, followed by four independent art prompts.
- **originals/** contains the level, interlocking SC mark, two clean scene backgrounds and the blank ivory panel. The logo and panel are PNGs with alpha transparency.
- **public/art/** contains mobile WebPs and separate SVGs for reception, mandap, lotus dividers, diamond, map pin and arrow. The JSX draws the simple rules and animates the audio bars. The people, garlands, lamps and petals are part of the two photographic backgrounds.
- **references/** contains the supplied design images for visual comparison.
- **public/fonts/** contains local WOFF2 typefaces and licenses. Italiana substitutes for the reference site's custom Elegant typeface. Cinzel, Great Vibes, Cormorant Garamond and DM Sans are also included.
- **public/audio/dawn.mp3** is the instrumental loop. It starts on a tap.
- **src/** contains the four-screen invitation. All text and controls are live elements. The two event times use India Standard Time.
- **dist/** is ready to serve as a static site. Keep the folders together.

## Run the React project

Use Node 22.12 or newer and npm. From this folder run

```sh
npm ci
npm run dev
```

Use `npm run dev -- --host` to preview on a phone on the same Wi-Fi. Use `npm test` for countdown checks. Run `npm run portable` to type-check, rebuild dist and regenerate SC-Preview.html after edits. No separate CSS file is required. Tailwind directives are in index.html, utilities are in TSX and font registration is in tailwind.config.ts.

## Edit the invitation

- Change the full names, temple message, wedding date and ceremony hours in `src/invitation.ts`. Also update the title and description in index.html if needed.
- Change the welcome note, signature, dinner time, title, venue and address in `src/celebration.ts`. The directions button searches Google Maps using the given hall name and address. Set `journey.mapPin` to a confirmed Maps link to go straight to a particular listing.
- The opening logo is `public/art/sc-gold.webp`. Its source is `originals/SC-Upright.png`. The top and bottom padding in the square PNG are intentional.
- `src/Welcome.tsx` owns the shared scroll area and music control. The temple button goes to the welcome message. The schedule now holds the full muhurtham details.
- `src/WarmWelcome.tsx` and `src/WeddingJourney.tsx` are the two new sections. Keep `src/SectionArt.tsx`, `src/celebration.ts` and `src/invitation.ts` with them. The backgrounds use three bands to preserve the decorative edges on tall screens. The inherited container uses `[container-type:inline-size]` so sizing follows the mobile layout.
- The GSAP reveals use seconds from first entry, controlled by `data-reveal` values. Framer Motion handles touch feedback and audio bars. Reduced-motion preferences skip the reveals.

The SC-Preview.html file embeds the invitation resources. The Google Maps action needs internet access. No deployment is required to try the local preview.
