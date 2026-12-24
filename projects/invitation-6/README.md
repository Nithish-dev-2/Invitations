# Ivory Vows — mobile wedding hero kit

An original, layered wedding invitation concept inspired by the reference video's sequence: parting clouds, a gentle chapel reveal, a foreground couple, and staggered typography. The architecture, artwork, palette, and composition were created anew.

The direction is a luminous ivory garden chapel, sage and olive foliage, a pale blue-to-apricot dawn, and restrained antique-gold accents. Names and dates in the demo are placeholders. The chapel is an imagined venue, not a rendering of your actual church.

## Start here

- Open `preview.html` to see the complete animated design without installing anything.
- Open `IMPLEMENTATION-PROMPT.md` for the copy-ready prompt to give your coding assistant.
- Use `public/assets/ivory-vows/` for the production artwork.
- Use `originals/` for the full-resolution PNG masters.
- Use `src/WeddingHero.tsx`, `src/wedding-hero.css`, and `src/fonts/` for the drop-in React component.
- Use `ASSETS-AND-MOTION.md` for exact layer placement, sizes, and timing.

## Run the React / Vite / Tailwind / TypeScript demo

Use a Node.js version supported by the included Vite version; Node 22.12+ is a suitable baseline. From this folder:

```bash
npm ci
npm run dev
```

For a type-checked production build:

```bash
npm run build
npm run preview
```

The lockfile records the actual dependency versions used. The project uses Tailwind 4 with the Vite plugin. TypeScript 5.9.3 is included for a JavaScript-based compiler compatible with this validation environment.

## Add it to your existing project

1. Copy `public/assets/ivory-vows/` into your app's `public/assets/` directory.
2. Copy `src/WeddingHero.tsx`, `src/wedding-hero.css`, and the entire `src/fonts/` folder into the same location in your source tree. The CSS font URLs are relative to this folder.
3. Keep the font license files with your project.
4. Render the component with your real details:

```tsx
import { WeddingHero } from './WeddingHero';

export default function Invitation() {
  return (
    <main className="mx-auto w-full max-w-[560px]">
      <WeddingHero
        brideName="Your name"
        groomName="Partner's name"
        dateLabel="20 JUNE 2027"
        dateISO="2027-06-20"
        assetBase={`${import.meta.env.BASE_URL}assets/ivory-vows`}
        invitationHref="#wedding-details"
      />
      <section id="wedding-details">
        {/* Your actual invitation details go here. */}
      </section>
    </main>
  );
}
```

The component itself uses scoped plain CSS for precise illustration positioning and works alongside an existing Tailwind 3 or 4 setup. You do not need to replace your Tailwind configuration. The sample app's surrounding layout uses Tailwind utilities.

Update both `dateLabel` and `dateISO` together. `showCross={false}` hides the decorative cross above the title; it does not alter the cross depicted in the chapel artwork. `playIntro={false}` shows the final composition immediately. `invitationHref` must point to your real details section or route.

The sample details section and replay button are in `App.tsx`; they are optional. This kit provides a hero and visual transition, not an RSVP service or backend. It does not include music. If you add audio, start it only after a visitor gesture.

## Assets included

| Asset | Master size | Purpose |
| --- | --- | --- |
| `dawn-sky` | 1024 × 1536 | Full-bleed painted sky, opaque |
| `chapel-garden` | 1536 × 1024 | Original chapel, garden, and centered aisle; transparent exterior |
| `couple` | 1024 × 1536 | Bride and groom together, viewed from behind; transparent exterior |
| `cloud-left` | 1536 × 1024 | Soft opening cloud bank, transparent edges |
| `cloud-right` | 1536 × 1024 | Complementary opening cloud bank, transparent edges |
| `olive-branch` | 1536 × 1024 | Corner foliage; reuse and mirror with CSS |
| `ivory-florals` | 1536 × 1024 | Foreground flowers and arch embellishment |
| `gold-cross.svg` | Vector | Fine decorative cross |
| `scroll-arrow.svg` | Vector | Simple invitation arrow |

Every raster comes as an original PNG and an optimized WebP. Six of the seven raster assets contain actual transparency. Keep the alpha channel; do not convert the cutouts to JPEG. The couple is one coordinated cutout, not separately rigged characters. There is no frame-by-frame walking animation.

The floral arch below the hero is CSS geometry embellished with `ivory-florals.webp`, so it remains sharp and resizes naturally. Text, names, and dates are live HTML, not embedded in images.

## Motion and mobile behaviour

- The reveal starts after image decoding, with a maximum three-second preparation wait.
- The opening completes in about 4.1 seconds after it starts.
- The intro can be skipped. Replay is available below the sample details section.
- Visitors who request reduced motion see the final composition immediately.
- The component respects safe areas and does not lock scrolling.
- It uses a minimum height of 660 px. Shorter phone windows can scroll vertically rather than squeezing the artwork and text together.
- The sample keeps a 560 px-wide portrait canvas on larger screens.
- Names receive smaller typography when longer; check your final wording on a 320 px phone.

The CSS provides gentle leaf movement and faint ambient cloud drift after the opening. The couple and chapel stay still once settled. This keeps the invitation calm and readable.

## Fonts and artwork

Self-hosted Cormorant Garamond (regular and italic) and Manrope (regular) are included with their SIL Open Font License files. System fonts remain as fallbacks. The seven raster illustrations were generated with the built-in image-generation tool for this kit. Exact prompts are in `ASSET-PROMPTS.md` and `asset-generation.json`.

No pixels from the supplied reference video are included in the deliverables.

## Documentation references

- [Tailwind CSS with Vite](https://tailwindcss.com/docs/installation/using-vite)
- [Vite getting started](https://vite.dev/guide/)
- [Vite TypeScript behaviour](https://vite.dev/guide/features.html#typescript)

