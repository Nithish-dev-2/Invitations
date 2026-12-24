# Validation notes

Completed in the creation environment:

- TypeScript type check: passed with `tsc --noEmit`.
- Vite production build: passed.
- React server rendering used to produce the standalone preview: passed.
- Seven PNG masters and seven optimized WebP exports are present.
- Alpha channels were inspected: six cutouts have real transparency; the sky is opaque.
- The combined seven production WebP files total 2,032,076 bytes (approximately 2.03 MB).
- The standalone preview embeds its imagery and fonts and does not require a development server.

Browser-based visual and interaction verification could not be completed because the headless browser could not run in this restricted environment. The kit therefore does not claim device-tested animation, exact typography fit, or measured mobile frame rates. Open `preview.html` to inspect the design, and check the React app with your actual names on your target phones before launch.

Suggested final checks: 320, 360, 390, and 430 px phone widths; reduced motion; Skip intro; Replay opening; the invitation anchor; long names; and actual venue/date copy. The 660 px minimum scene height deliberately permits vertical scrolling on shorter screens.
