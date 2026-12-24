# Ivory Vows — placement and movement specification

All coordinates below are relative to the hero, not the browser window. The base composition is a portrait scene. Its intended phone canvas is 390 × 844 px, with support for narrower and shorter devices.

## Layer stack and asset placement

| Layer | Z | Placement | Notes |
| --- | ---: | --- | --- |
| Dawn sky | 0 | Entire hero, `object-fit: cover` | Keep the bright center behind the names |
| Ambient left cloud | 1 | Width 90%; left −65%; top 28% | Opacity .16; mostly outside the canvas |
| Ambient right cloud | 1 | Width 90%; right −70%; top 33% | Opacity .16 |
| Fine frame | 2 | Inset 13 px | CSS border; quiet gold at low opacity |
| Chapel and garden | 3 | Bottom 7%; height 49%; horizontally centered | Native 3:2 ratio; width derives from height; allow intentional side cropping |
| Couple | 4 | Bottom 7.3%; width 28%; max-width 145 px; centered | On windows ≤740 px high: width 25%, max-width 120 px |
| Left olive spray | 5 | Width 48%; left −29%; top 23%; rotation −14° | Most of the branch remains outside the text-safe area |
| Right olive spray | 5 | Width 48%; right −28%; top 16%; mirrored; rotation −16° | Reuses the same asset |
| Left floral spray | 6 | Width 54%; left −11%; bottom 2.2%; rotation −5° | Large near-camera flowers frame the couple |
| Right floral spray | 6 | Width 54%; right −15%; bottom 2.2%; mirrored; rotation −7° | Slight asymmetry keeps the frame natural |
| Ground fade | 7 | Bottom 16% of hero | CSS gradient from transparent into ivory |
| Names and date | 8 | Left 8%; width 84%; top 6.4% with safe-area minimum | Live HTML; no text inside bitmap assets |
| Invitation link | 10 | Centered; bottom ≥18 px; safe-area aware | Minimum height 46 px |
| Opening clouds | 30 | Four instances using two separate cloud files | Their child transforms own the entrance motion |
| Skip intro | 40 | Top right; safe-area aware | Minimum 44 px touch height |

At 390 × 844 px, the chapel layer is approximately 620 × 414 px, centered and cropped at the side edges. Its top is about 371 px. The couple is approximately 109 × 164 px, ending about 62 px above the bottom. The title group remains above the tower.

Use separate wrapper and child elements: the wrapper owns centering, placement, and mirroring; the child owns animated transforms. This prevents animation from overriding layout transforms.

## Opening cloud geometry

Each opening cloud is 182% of the hero width, with its natural image aspect ratio.

| Instance | Asset | Resting position before reveal |
| --- | --- | --- |
| Top left | `cloud-left.webp` | Left −65%, top −13% |
| Top right | `cloud-right.webp` | Right −72%, top 8% |
| Bottom left | `cloud-left.webp` | Left −70%, bottom 0 |
| Bottom right | `cloud-right.webp` | Right −66%, bottom −19% |

An ivory veil behind these clouds covers small transparent gaps at the very start. It fades away as the clouds begin parting. The clouds have no pointer events and never prevent scrolling.

## Entrance timeline

Time zero means that assets are ready and the actual intro starts. Image preparation may take up to three seconds on a slow connection; Skip intro is available during this period.

| Element | Starts | Duration | Movement |
| --- | ---: | ---: | --- |
| Ivory veil | 0.10 s | 1.50 s | Opacity 1 → 0 |
| Top left cloud | 0.00 s | 3.20 s | X 0 → −85% of its own width; Y 0 → −7%; scale 1.12 → 1.04 |
| Top right cloud | 0.10 s | 3.30 s | X 0 → +85%; Y 0 → −7%; scale 1.12 → 1.04 |
| Bottom left cloud | 0.25 s | 3.20 s | Same leftward motion |
| Bottom right cloud | 0.35 s | 3.30 s | Same rightward motion |
| Chapel | 0.10 s | 3.30 s | Scale 1.14 → 1; Y 27 → 0 px |
| Foreground flowers | 0.65 s | 1.60 s | Opacity 0 → 1; Y 10 → 0 px |
| Couple | 1.05 s | 1.80 s | Opacity 0 → 1; Y 15 → 0 px; scale .97 → 1 |
| Cross | 1.10 s | 1.10 s | Opacity 0 → 1; Y 10 → 0 px |
| Eyebrow | 1.30 s | 1.10 s | Same subtle fade and rise |
| Names | 1.50 s | 1.10 s | Reveal both names as one stable group |
| Date | 1.90 s | 1.10 s | Fade and rise |
| Closing line | 2.10 s | 1.10 s | Fade and rise |
| Invitation link | 2.40 s | 1.10 s | Fade and rise |
| Settled state | 4.10 s | — | Remove cloud overlay; enable gentle ambient motion |

Use `cubic-bezier(.22, 1, .36, 1)` for entrances; use a simple ease-out for the veil. Each opening cloud fades from opacity 1 to .65 at 75% progress, then to 0 by the end.

## Ambient motion and scrolling

The olive sprays rotate from −0.8° to +1.1° over ten seconds, alternating continuously. Offset the right branch by −4 seconds. The faint background clouds drift 17 px horizontally over 22 seconds, alternating. Offset the right cloud by −9 seconds.

Keep the couple and chapel completely still after their entrances. Do not bounce the people or attempt to fake walking with a single cutout. Keep names and dates stationary. Natural page scrolling reveals the floral arch; no scroll hijacking or pinned full-screen sequence is used.

Disable the entire sequence and all ambient animation for `prefers-reduced-motion: reduce`. Show the final scene immediately. Skip intro should set the same final state.

## Art direction

| Token | Colour |
| --- | --- |
| Paper | `#f7f3eb` |
| Text | `#394337` |
| Antique gold | `#8d724a` |
| Sage | `#66705f` |
| Pale blue fallback | `#d8e5e9` |
| Warm horizon fallback | `#f1dfce` |

Use Cormorant Garamond for the names and romantic line, Manrope for the date, eyebrow, and controls. The date uses letter spacing, not large font size. Avoid glowing particles, bouncing text, rotating buildings, multiple competing monograms, or highly saturated colours.
