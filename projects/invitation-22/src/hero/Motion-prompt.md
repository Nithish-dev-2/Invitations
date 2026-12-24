# Mountain-mist wedding hero

## Prompt for the React builder

Build the first hero section after the shoreline invitation opens. Use React, Vite, TypeScript and Tailwind CSS. Frame the scene as a full-bleed 9:16 portrait. Use the approved artwork as the visual reference. Preserve the pearl daylight, distant sage ridges, mauve silk and deep burgundy type. Place the hero on a relative stage with a shared coordinate system for pictures and text. Use the supplied video or the layer recipe below.

### Ready-to-use motion

Use assets/mist-hero-clean.mp4 as a muted, inline, one-shot background video. It contains the entire picture sequence. Place editable HTML over it. Start playback when the hero enters view after the opening screen. Hold the final frame when playback finishes. Use assets/settled-art.webp with the live copy for reduced-motion visitors and when playback is unavailable. Give the artwork an accessible description and keep the actual heading as the page h1. On wider displays center the portrait. For the entire hero to remain visible, fit the full 9:16 stage to the viewport and let the surrounding page continue the pale mist color.

Use GSAP for a short upward reveal and opacity on the three text rows, synchronized with the video time. Framer Motion can handle the transition between the shoreline opening and this hero. Let visitors scroll immediately. Keep the opening CTA on the previous screen.

| Video time | Visible action |
| --- | --- |
| 0.0–1.4 s | Pearl daylight fills the valley. A single glint catches Sivan’s crescent. His hair and shoulders resolve outward through the mist. |
| 1.4–3.6 s | A rising diagonal reveal begins at the lower sweep of the mauve sari, moves toward the waist, and resolves Parvathy’s face and hands. A thin foreground mist bank travels sideways across the hem. |
| 3.65–4.45 s | Reveal “Together with our families” at 78% of stage height. |
| 4.04–4.85 s | Reveal “Arjun & Meera” at 84.5%, in a wide upright display serif. Keep the ampersand on the same line. |
| 4.78–5.6 s | Reveal “We invite you to celebrate our wedding.” at 91.3%. |
| 5.6–6.5 s | Hold the composition so guests can read. |

Use the percentages as row centers, with translateY(-50%). Start near 4.0, 12.8 and 4.0 percent of stage width for the respective font sizes, checking the chosen font at 360 CSS pixels. The original raster lettering in approved-hero.webp is the sizing and spacing reference. Use deep berry ink near #651933.

### For an independently animated build

Stack mountains.webp, sivan-in-mist.webp and parvathy.webp back to front. The first two are full-frame images. Sivan’s plate includes its own sky and mountains; use a feathered expanding mask centered at x 53%, y 5% so the crescent appears first. The optional Parvathy cutout was generated separately and has transparent margins. Position it by its visible head and wrists, with the head near x 52%, y 35% and her hands around x 30% and 80%, y 47–49%. Feather the lowest silk into foreground mist. Use one slow bank of fog across the hem. Dissolve to settled-art.webp as the typography starts, locking the hero to the approved figure and pose. The supplied video already performs the reveal using registered artwork. The separate cutout is for alternate choreography.

### Optional prompt for motion within the fabric

Use the text-free final artwork as the end-frame reference for a 6.5-second vertical shot. Lock the camera to the mountain valley. Dawn first grazes the crescent in Sivan’s hair. A bank of cloud opens slowly enough for his shoulders to become recognizable. In front of him, a small breeze travels once from Parvathy’s waist along her leftward sari fold to its tip. The silk lifts lightly and settles, a loose strand of hair follows a beat later, and the mist parts around her hands. Keep her face, anatomy, jewelry, silhouettes, sari color and graceful arm position consistent. Keep the lower quarter calm and pale for editable names. End on the approved pose with a one-second still hold. Deliver a silent, text-free shot.
