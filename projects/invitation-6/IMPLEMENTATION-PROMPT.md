# Copy this prompt into your coding assistant

Build a polished, mobile-first wedding invitation hero in my existing React + Vite + TypeScript + Tailwind CSS project using the supplied **Ivory Vows** assets. Implement the working component and CSS; do not stop at a visual description. Preserve the rest of my app and its current Tailwind version.

## Design goal

Create an atmospheric garden-chapel invitation: pale dawn sky, an ivory limestone chapel, sage olive foliage, white garden roses, and a bride and groom seen from behind. The opening should feel like soft clouds parting to reveal an illustrated wedding scene. Use quiet editorial typography, generous breathing room, and restrained antique-gold accents. All text must remain editable HTML. This is an original concept, not a pixel copy of a reference invitation.

Use placeholders until I provide the real details:

```ts
const wedding = {
  brideName: 'Anna',
  groomName: 'Gabriel',
  dateLabel: '20 JUNE 2027',
  dateISO: '2027-06-20',
  eyebrow: 'THE WEDDING OF',
  line: 'A lifetime of love begins here.',
};
```

If the supplied `WeddingHero.tsx`, `wedding-hero.css`, and fonts folder are available, integrate those first and refine only as needed. They already contain the layer placement, asset loading, motion, and accessibility behaviour described below.

## Files to use

Place the supplied production assets in `public/assets/ivory-vows/`:

- `dawn-sky.webp`: opaque portrait sky.
- `chapel-garden.webp`: transparent chapel, trees, flowers, and centered stone aisle.
- `couple.webp`: transparent bride-and-groom pair with a long gown train.
- `cloud-left.webp` and `cloud-right.webp`: two complementary transparent cloud banks.
- `olive-branch.webp`: transparent botanical accent; reuse with CSS mirroring.
- `ivory-florals.webp`: transparent rose-and-jasmine spray; reuse in foreground corners and next-section arch.
- `gold-cross.svg` and `scroll-arrow.svg`: optional small line icons.

Use the WebP files on the website and retain `originals/*.png` as source masters. Do not flatten transparent artwork against a background. Do not replace these custom illustrations with emojis, icon-library buildings, gradients shaped like people, or unrelated stock photos. The sky can use a matching gradient as a loading fallback.

Keep the component's local `fonts/` folder next to `wedding-hero.css`, and include the provided font licenses. Use self-hosted Cormorant Garamond regular and italic with Georgia fallback, and Manrope with Arial fallback.

## Responsive layout

Use one `position: relative; isolation: isolate; overflow: hidden` hero. Set height to `100svh`, min-height to 660 px, and max-height to 1060 px. Shorter viewports may scroll naturally. For the surrounding page, keep a 560 px maximum portrait width centered on an ivory or stone background at desktop sizes. Do not stretch the illustration across a wide desktop banner.

Prioritize 320, 360, 390, and 430 px phone widths. Respect iOS safe areas. Prevent horizontal page overflow. Do not distort aspect ratios. Avoid absolute pixel positions tied to only one phone size.

Use this exact layer order, back to front:

1. Sky fills the hero with `object-fit: cover`.
2. Faint ambient clouds at z=1, opacity .16. Left: width 90%, left −65%, top 28%. Right: width 90%, right −70%, top 33%.
3. Fine gold frame at z=2, inset 13 px, low opacity.
4. Chapel at z=3, horizontally centered, bottom 7%, height 49% of the hero, natural aspect ratio. Side cropping is intentional. Center the entrance and aisle.
5. Couple at z=4, horizontally centered, bottom 7.3%, width 28%, max-width 145 px. Keep the couple visually grounded on the aisle. On windows ≤740 px tall use width 25%, max-width 120 px.
6. Olive corners at z=5. Left: width 48%, left −29%, top 23%, rotate −14°. Right: width 48%, right −28%, top 16%, mirror horizontally and rotate −16°. Keep foliage out of the names.
7. Flower corners at z=6, width 54%, bottom 2.2%. Left −11%, rotate −5°. Right −15%, mirrored, rotate −7°.
8. A transparent-to-ivory ground fade across the bottom 16% at z=7, easing the image into the next section.
9. Text at z=8. Width 84%, left 8%, top approximately 6.4%, with safe-area minimum spacing. Stack a small optional gold cross, tracked eyebrow, first name, a small ampersand with two hairlines, second name, date, and a short italic line. Maintain a clear gap above the chapel tower.
10. An accessible `Open our invitation` link at z=10, centered near the bottom, minimum 46 px high, subtle ivory surface and fine gold border. Link to my actual details section.
11. Opening cloud overlay at z=30, with `pointer-events: none`.
12. `Skip intro` button at z=40, top right, minimum 44 px high.

Use a wrapper to own an asset's position, centering, and mirroring, and animate its child. Do not allow entrance transforms to overwrite the centering transform.

Use `#f7f3eb` for paper, `#394337` for the main text, `#8d724a` for gold, and `#66705f` for secondary sage. Use live responsive typography with longer-name size variants. Do not render names or dates into artwork.

## Opening animation

Use CSS keyframes controlled by a small React state machine: `loading`, `playing`, `complete`. No animation library is required.

Decode the seven artwork images before starting. Begin after they resolve, or after a maximum three-second preparation wait. A failed decorative image must not block the invitation. Give the sky and chapel high fetch priority. Keep the Skip button available during loading. Clean up timers and media listeners on unmount and support React Strict Mode.

Layer four cloud instances over an ivory veil, each cloud at 182% of hero width:

- Top left: left −65%, top −13%; use `cloud-left.webp`.
- Top right: right −72%, top 8%; use `cloud-right.webp`.
- Bottom left: left −70%, bottom 0; use `cloud-left.webp`.
- Bottom right: right −66%, bottom −19%; use `cloud-right.webp`.

Once the intro begins, run this coordinated timeline:

| Element | Delay | Duration | Start → finish |
| --- | ---: | ---: | --- |
| Ivory veil | .1 s | 1.5 s | Opacity 1 → 0 |
| Top left cloud | 0 | 3.2 s | X 0 → −85%, Y 0 → −7%, scale 1.12 → 1.04, opacity 1 → 0 |
| Top right cloud | .1 s | 3.3 s | X 0 → +85%, otherwise same |
| Bottom left cloud | .25 s | 3.2 s | Same leftward motion |
| Bottom right cloud | .35 s | 3.3 s | Same rightward motion |
| Chapel | .1 s | 3.3 s | Scale 1.14 → 1; Y 27 → 0 px |
| Flowers | .65 s | 1.6 s | Opacity 0 → 1; Y 10 → 0 px |
| Couple | 1.05 s | 1.8 s | Opacity 0 → 1; Y 15 → 0 px; scale .97 → 1 |
| Cross | 1.1 s | 1.1 s | Opacity 0 → 1; Y 10 → 0 px |
| Eyebrow | 1.3 s | 1.1 s | Same text reveal |
| Names | 1.5 s | 1.1 s | Same text reveal, as one group |
| Date | 1.9 s | 1.1 s | Same text reveal |
| Romantic line | 2.1 s | 1.1 s | Same text reveal |
| Invitation link | 2.4 s | 1.1 s | Same text reveal |

For percentage translations above, percentages are relative to the cloud image's own dimensions. Fade the cloud to .65 opacity at 75% progress, then to zero. Use `cubic-bezier(.22, 1, .36, 1)` for the motion and simple ease-out for the veil. Set the final state after 4.1 seconds, remove the overlay, and allow replay from a small button below the details section.

After settling, rotate the olive leaves only −0.8° to +1.1° over ten seconds with an alternating ease-in-out cycle; offset the right branch by −4 seconds. Drift the faint ambient cloud images only 17 px over 22 seconds, alternating, with the right cloud offset by −9 seconds. Keep the couple, chapel, and text stationary.

Do not fake walking with the couple bitmap. Do not add excessive particles, pulsing names, bouncing art, autoplay audio, scroll locking, or repeated full-screen intros during ordinary scrolling.

## Next-section transition

Let the ground fade flow into an ivory details section. Build a thin double-line arch with CSS borders and a large top border-radius. Decorate its upper-left edge with the same floral asset. Keep its text in HTML. Use natural scrolling; no pinned scroll sequence is necessary.

## Accessibility and acceptance checks

- Honour `prefers-reduced-motion`: immediately show the final layout and disable all ongoing movement. React and CSS should both respect the preference.
- Keep a real heading, a semantic `time` element, and a working invitation link. Decorative images should have empty alt text and their visual group should be `aria-hidden`.
- Include clear keyboard focus, touch targets of at least 44 px, and safe-area spacing.
- Do not hide the only invitation content indefinitely if loading fails.
- Check 320×568, 360×800, 390×844, 430×932, and a desktop viewport. At 568 px high the scene may naturally scroll because of the 660 px minimum height.
- Check that longer names do not collide with the foliage or chapel tower.
- Check reduced motion, Skip, Replay, normal scrolling, missing artwork fallback, and a production TypeScript build.
- Return the integrated component, CSS, asset paths, and any actual project-specific setup changes. Do not deploy or publish anything unless I request it.
