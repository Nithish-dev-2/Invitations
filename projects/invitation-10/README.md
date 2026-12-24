# Wedding date reveal asset pack

Use this pack for the approved ivory, burgundy, and gold design with separate DAY / MONTH / YEAR scratch cards.

## Start

1. Extract the ZIP.
2. Copy `public/assets/date-reveal/` into your website's public assets folder.
3. Attach `reference/approved-date-design.png` to your coding assistant.
4. Paste `GSAP_Date_Reveal_Prompt.md` and ask it to implement the section in the existing project.

## Separate assets

| File | Format | Purpose |
| --- | --- | --- |
| `ivory-paper.png` | Opaque PNG, 941 × 1672 | Clean paper background only. |
| `floral-top-left.png` | Transparent PNG, 1254 × 1254 | Upper-left flower decoration. |
| `floral-bottom-right.png` | Transparent PNG, 1254 × 1254 | Lower-right flower decoration. |
| `gold-card-frame.png` | Transparent PNG, 1254 × 1254 | One reusable frame, including a transparent center. |
| `gold-scratch-foil.png` | Opaque PNG, 1254 × 1254 | One reusable coating texture. |
| `gold-divider.svg` | Transparent vector | Divider with a small four-point ornament. |
| `speaker-on.svg` | Transparent vector | Playing audio state. |
| `speaker-off.svg` | Transparent vector | Muted audio state. |

Reuse the same frame and coating three times. The DAY, MONTH, YEAR labels, `Reveal` lettering, headings, revealed date, and countdown are live content supplied by the implementation. The prompt specifies separate canvas instances, not separate duplicate image files.

The revealed date is **07 · June · 2027**. The client supplied a 9:30 AM ceremony time but no venue time zone; the implementation prompt leaves the countdown instant configurable and does not invent an offset. The reference countdown numbers are placeholders.

The transparent frame includes source padding. The prompt and `asset-manifest.json` include measured alignment values so the foil fits within its opening. Keep alpha channels intact.

These image assets were recreated from the selected design using the built-in image generation tool. They preserve the theme and intended shapes; they are not exact pixel crops. Text stays editable. `Pinyon Script` is suggested as a practical live calligraphy font, not an exact match to every generated flourish. Fonts and audio are not bundled.

This pack contains the date reveal section only. Continue using the separate opening-envelope pack for the wax seal and slow flap animation.
