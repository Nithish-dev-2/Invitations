# Wedding date reveal — implementation prompt

Copy the prompt below into your coding assistant. Attach `reference/approved-date-design.png` and provide the extracted `public/assets/date-reveal/` folder. Use the individual assets, not the complete mockup as a page background.

---

Implement the wedding date reveal section in my existing invitation website, matching the supplied design. Use the existing project stack and styles where possible, with GSAP for animation and Canvas 2D for the scratch interaction. If starting a new component, use React + TypeScript, ordinary CSS or the project's existing Tailwind setup, GSAP, and `@gsap/react`. For Next.js, make the interactive component a client component. Do not rebuild the site or replace the existing envelope opening. Retain the previously configured slow opening animation.

## Design and content

Create a premium portrait composition with warm ivory cotton paper, burgundy calligraphy, antique-gold details, and small embossed jasmine decorations in the upper-left and lower-right corners. Follow the attached reference for spacing, hierarchy, and proportions. All text remains editable; the supplied art assets contain no lettering.

This date section has no SK logo, wax seal, heart, circular panel, rounded card, pill-shaped button, or large enclosing card. Use three separate square scratch cards in one aligned row, with clearly visible gaps. Do not combine them into one scratch area. Keep the countdown in one balanced four-column row.

Use this exact content in this order:

1. `A LITTLE SURPRISE` — small spaced gold capitals.
2. `Our` on the first line and `wedding date` on the second — large burgundy calligraphy.
3. `Scratch each card to reveal` — a restrained, readable serif instruction.
4. Three equal cards labeled `DAY`, `MONTH`, `YEAR` in gold capitals, each with a short gold underline.
5. The initial scratch coating on EACH card says `Reveal` in burgundy calligraphy.
6. Independent revealed values: day `07`, month `June`, year `2027`.
7. `Tap to reveal all` — an understated underlined text button, centered.
8. A thin gold divider with a small four-point detail.
9. `Counting down` — burgundy calligraphy.
10. `TO OUR SPECIAL DAY` — small gold capitals.
11. Four equal countdown columns labeled `DAYS`, `HOURS`, `MINUTES`, `SECONDS`, with thin short gold separators and large burgundy numerals.

The wedding date is Monday, 7 June 2027. The supplied ceremony time is 9:30 AM local to the venue. The venue time zone has NOT been provided. See the countdown configuration requirement below. The `219 / 18 / 56 / 55` in the reference is illustrative and must never be hardcoded as a live countdown.

## Assets and layers

Use these exact paths:

| Asset | Use |
| --- | --- |
| `/assets/date-reveal/ivory-paper.png` | Full-section paper background; 941 × 1672, opaque. |
| `/assets/date-reveal/floral-top-left.png` | Separate upper-left ornament; 1254 × 1254, transparent. |
| `/assets/date-reveal/floral-bottom-right.png` | Separate lower-right ornament; 1254 × 1254, transparent. |
| `/assets/date-reveal/gold-card-frame.png` | Reuse for all three cards; transparent outside and through its center. |
| `/assets/date-reveal/gold-scratch-foil.png` | Reuse as the opaque scratch texture drawn into each card's own canvas. |
| `/assets/date-reveal/gold-divider.svg` | Decorative horizontal divider. |
| `/assets/date-reveal/speaker-on.svg` | Existing audio controller's playing icon. |
| `/assets/date-reveal/speaker-off.svg` | Existing audio controller's muted icon. |

Layer the paper at the bottom, flowers above it, and content above the flowers. Decorative images use empty alt text, `aria-hidden`, `pointer-events: none`, and `user-select: none`. They must never cover text or intercept scratching.

The frame PNG contains transparent outer padding. Do not place its full source bounds directly in the card box, which would make the cards too small. Normalize it with CSS using these measured source coordinates:

- Source canvas: 1254 × 1254.
- Approximate solid outer frame rectangle: x=116, y=127, width=1022, height=1001.
- Visible interior: approximately x=184..1069 and y=197..1056 in source coordinates.

For a square `.scratch-card` wrapper, position the frame image absolutely using `width: 122.70%; height: 125.27%; left: -11.35%; top: -12.69%; object-fit: fill; max-width: none; pointer-events: none;`. This compensates for source padding and the tiny difference in the original frame's width and height. Preserve the image's alpha; do not flatten it to a background color.

Place the scratchable surface beneath the frame at approximately `left: 6.2%; right: 6.2%; top: 6.6%; bottom: 6.6%`. This slight underlap prevents seams. Give it square corners and clip only that interior surface. The frame sits above the canvas and stays visible after reveal. Fine-tune these values against the supplied reference if necessary.

Each card's layer order is:

1. Ivory revealed surface, containing its live date value.
2. Its own foil canvas, including the drawn `Reveal` lettering.
3. Transparent frame image above the canvas, with pointer events disabled.

Keep the revealed ivory surface within the same interior rectangle so it cannot show through the frame's outer padding. Do not add another CSS border or heavy shadow over the frame asset.

## Typography

Use `Pinyon Script` for the two-line title, each canvas's `Reveal` label, the revealed date values where legible, and `Counting down`. This is a practical live-font approximation of the reference's generated calligraphy; tune font size and line spacing rather than expecting identical flourishes.

Use `Cormorant Garamond` for small labels, instructions, the alternative reveal button, and countdown numbers. Prefer existing locally served font files if available. Otherwise load the families from Google Fonts and retain graceful serif fallbacks. Do not convert headings to images. Load the calligraphy font before drawing the canvas label so it does not become a permanent fallback-font bitmap.

Suggested tokens:

```css
--date-ivory: #faf3e7;
--date-burgundy: #640d17;
--date-gold: #b68b49;
--date-copy: #75501f;
--date-script: 'Pinyon Script', cursive;
--date-serif: 'Cormorant Garamond', Georgia, serif;
```

Match the reference's elegant, flowing title. Keep functional copy and small labels readable. Prevent calligraphic ascenders, descenders, and flourishes from being clipped by line-height, overflow, or animation wrappers. Use normal letter spacing for script text and modest tracking only for uppercase labels.

## Responsive layout

Use a fluid centered portrait content column, approximately 390 px wide on mobile and capped around 560 px on desktop. Fill the surrounding viewport with the ivory background. Use normal document flow with CSS Grid and controlled gaps, not absolute positioning for every text element.

- Section: relative positioning, minimum height of one small viewport, and enough natural height for content. Allow vertical scrolling on short screens and at enlarged text settings.
- Reference canvas: 941 × 1672. Treat its positions as a visual guide, not fixed physical pixels.
- Content horizontal padding: around 6–7% of the portrait width.
- Top ornament: approximately 25–27% of the portrait width near the top-left edge; it may gently crop at the outer edge as in the reference.
- Bottom ornament: approximately 28–30% of the portrait width near the bottom-right; remember this PNG has more transparent space on its left side.
- Main title: two intentional lines, centered. Approximately 68–76 px at a 390 px content width, adjusted to the actual font metrics. It must fit without horizontal scrolling.
- Card grid: three equal `minmax(0, 1fr)` columns, approximately 10–14 px gaps at mobile size, with `aspect-ratio: 1`. All labels and card tops share baselines.
- Countdown: four equal columns, numerals on one baseline and all unit labels aligned. Keep one row at widths from 320 px upward; scale the numerals and tracking carefully.
- A 44 px accessible hit target can surround the small speaker icon without showing a circular button background.

Use `clamp()` and, where supported by the project, container query units for typography. Preserve a minimum readable label size. At large text settings prioritize accessibility and flow over a forced single-screen height. Keep top and bottom paper continuous with adjacent invitation sections.

## Independent scratching

Create one reusable `ScratchDateCard` component, instantiated three times with independent refs, pointer state, erase mask, completion state, and handlers. Scratching the day must not reveal the month or year.

- Preload and decode the foil image. Wait for the calligraphy font before drawing. Use same-origin local asset URLs so the canvas remains readable for progress measurement.
- Size each canvas's backing store from its displayed dimensions and device pixel ratio, capped at 2 for performance. Use a consistent coordinate system and apply the ratio exactly once.
- Draw the foil texture across the entire scratch surface with `source-over`, then draw centered burgundy `Reveal` text into that same canvas. The lettering must erase along with the foil; do not leave a separate DOM label floating after scratching.
- On primary `pointerdown`, capture the pointer and erase an initial round dab. On `pointermove`, erase a continuous rounded line from the previous point to the current point using `globalCompositeOperation = 'destination-out'`. A brush around 18–24% of the interior card width is a useful starting size.
- Derive pointer positions from `getBoundingClientRect()`. Clamp points and handle fast movement, `pointerup`, `pointercancel`, and lost pointer capture. Restore the drawing state when appropriate.
- Apply `touch-action: none` only to the active scratch surfaces, never to the whole page. Dragging elsewhere must still scroll normally.
- Track erased coverage on a separate low-resolution mask or by sampling the scratch canvas at a throttled interval. Avoid expensive full-resolution reads on every pointer event. Measure the interior surface, excluding the frame and transparent padding.
- When approximately 45% of one card has been erased, reveal only that card. Fade its remaining canvas with GSAP over 0.6 seconds, then disable its scratch pointer handling. Keep the frame and underlying value stationary.
- Make completion idempotent. Multiple pointer events or repeated button clicks must not create duplicate tweens or reset a completed card.
- Preserve partial progress across resize or orientation changes: keep normalized stroke history or an erase mask and redraw it at the new size. Fully revealed cards remain revealed. A countdown tick must not remount or repaint the card canvases.

The `Tap to reveal all` button reveals whichever cards are still covered, in day → month → year order, with a 0.15-second stagger and a 0.6-second fade. After all are revealed, show `Date revealed` in the same location and disable repeat activation without shifting the layout. Partial scratches must not flash back to solid foil when this button is used.

Provide keyboard activation for each individual card and for reveal-all. A native button wrapper or equivalent accessible control must announce `Reveal day`, `Reveal month`, and `Reveal year` before activation; after reveal, announce the appropriate value. Keep concealed date values out of accessible text until their reveal state changes. If using a button wrapper, distinguish pointer scratching from keyboard-generated click activation so a pointer stroke does not accidentally reveal the entire card. Keep canvas elements decorative to assistive technology and announce completed values through a concise polite status message.

If canvas, an image, or a font fails, retain an accessible working reveal control. Do not leave an invisible layer blocking the page.

## Entrance and reveal animation

Use a scoped GSAP timeline. Start it only when this section is visible and the envelope sequence, if still active, allows the content to appear. Run the entrance once, not on every countdown update or re-render.

- Eyebrow and calligraphy title: fade in with a subtle 12 px upward movement, 0.9 seconds, `power2.out`.
- Instruction and three card groups: fade in over 0.75 seconds, 0.12-second stagger, beginning about 0.3 seconds into the title animation.
- Divider and countdown: fade in over 0.8 seconds, starting around 0.7 seconds.
- Flowers: keep still or use a single very subtle fade. No perpetual floating, strong parallax, confetti, falling petals, or rotating decorations.
- Reveal values stay centered and still beneath the coating. No card flips, scale bounce, or spinning frames.
- Respect `prefers-reduced-motion`: remove movement and stagger and use a brief opacity change of around 0.15 seconds. Both scratching and keyboard reveal must remain available.

Use `useGSAP` with a component scope and ensure animations created later by event handlers are also tracked, using `contextSafe` or explicit cleanup. Clean up pointer listeners, resize observers, timers, IntersectionObservers, and tweens on unmount. Use one animation owner per element.

## Real countdown and audio

Store the visible date values separately from the countdown timestamp. The date is fixed at `07 / June / 2027`, regardless of the visitor's local time zone.

Read the exact ceremony instant from the website's existing confirmed event configuration if present. Otherwise expose a single `eventInstantISO: string | null` setting that requires an explicit UTC `Z` or numeric offset after the venue's time zone is confirmed. The client supplied 9:30 AM local time, but did not specify that time zone. Do not assume India, Sri Lanka, the visitor's zone, or the browser's zone. Do not invent a timestamp. Until the setting is confirmed, show neutral dashes in the four countdown positions; leave a developer configuration note, not a technical warning in the guest interface.

With a valid instant, calculate remaining time from `Math.max(0, targetEpoch - Date.now())`, update once per second, and recompute after the page becomes visible again. Derive days, hours, minutes, and seconds from the remaining duration; zero-pad hours/minutes/seconds and keep the layout stable with tabular numerals. At the event instant stop at zero. Validate invalid input and clean up the timer. Do not use a drifting decrement-only counter.

Reuse the existing background audio controller and its true playing/muted state. Do not mount a second audio player. Use the supplied gold SVG icons and an accessible toggle label. No audio file is included in this asset pack; if the website has no configured track, omit the control. Handle a rejected playback promise and never display a playing state for failed playback.

## Completion checks

Deliver the reusable section, card component, countdown logic, scoped styles, and asset integration in the existing project. Check the actual rendered result against the attached reference at 320, 390, 430, and 1440 px viewport widths. Verify:

- Three independent scratch canvases reveal exactly `07`, `June`, and `2027`.
- Scratch text erases with the coating, and the transparent frame stays intact.
- Mouse, touch, keyboard, reveal-all, repeated activation, resize, and reduced motion work.
- Page scrolling works outside the cards; no horizontal overflow or clipped calligraphy.
- Frame source padding is compensated; the foil does not spill outside the inner opening.
- Date values remain correct and the countdown uses only the configured confirmed instant.
- Existing envelope opening and music behavior remain connected correctly.

Build the working interaction, not a flat screenshot with hotspots.

---

Implementation references:

- [GSAP React integration and cleanup](https://gsap.com/resources/React/)
- [Canvas compositing modes, including destination-out](https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D/globalCompositeOperation)
- [Pinyon Script](https://fonts.google.com/specimen/Pinyon+Script)

Artwork was created with the built-in image generation tool using the selected design as the edit source. Font files and a music track are not included.
