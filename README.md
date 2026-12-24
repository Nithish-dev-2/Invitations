# Invitations Hub

Mobile-first index page and single-host Vercel setup for all **25 unique invitation websites** (24 Vite + React apps + Sanjeevi & Nila Next.js static export).

> Original source folders (`e:\Rhodnet\Works\INVITATIONS` and `E:\Invitation\sanjeeviwedsnila`) were left completely untouched. Only clean copies were placed under `projects/`.

## Excluded duplicates & non-app folders
- `Invitation 2 copy` — older duplicate of `invitation 2` (*Venu & Dhivya | Wedding Reception*)
- `scratch/` — PNG preview crops
- Heavy/non-runtime folders (`node_modules`, `dist`, `.next`, `.git`, `tmp`, `scratch`, `Un used`, `Unused`, `output`, `site-publish`, `originals`, `reference`, `navy-vows-layer-kit`, `.openai`, `.env`)

Note: `1250/invitation 13` (*Sai Sravan & Yashwitha*) is a distinct invitation from `invitation 13` (*Aathi Rakesh R & K Lalitha Sruthi*) and is included as `projects/sai-sravan-yashwitha`. `E:\Invitation\sanjeeviwedsnila` is included at **#13** as `projects/sanjeevi-weds-nila` (Next.js static export).

## Structure
- `index.html` — emerald peacock mobile-first index with 11 watercolor banner scenes, inline SVG icons, search by number/type, and category tabs (no names shown)
- `assets/webp/` — supplied + custom-generated matching 854×225 rounded WebP banners and header artwork
- `data/invitations.json` — metadata for all 25 invitations (reversed order `01`–`25`)
- `projects/<slug>/` — clean copies with subpath-safe local asset prefixes (zero design changes)
- `scripts/fix-subpaths.mjs` — idempotent rewriter that prefixes root-absolute `public/` references with `/<slug>/`
- `scripts/build-all.mjs` — builds the hub + every Vite and Next.js static-export invitation into `dist/<slug>/`
- `scripts/verify-dist.mjs` — verifies `dist/<slug>/` assets and checks for stray root-absolute refs
- `vercel.json` — single-host config (`outputDirectory: "dist"`, `trailingSlash: true`, `.ics` MIME header)

## Commands
```bash
npm run build        # Build hub + all 25 invitations into dist/
npm run build:clean  # Same, deleting each project's temporary node_modules after building
npm run build:hub    # Copy index.html, data/invitations.json, and assets/ into dist/
npm run verify       # Check dist/ for missing local asset references
npm run preview      # Preview dist/ locally at http://localhost:4173
```

## Deploying to Vercel
Because the clean source across all 25 projects (~812 MB) exceeds Vercel Hobby's **100 MB CLI direct upload** limit, deploy via **GitHub → Vercel**:
1. Import `https://github.com/Nithish-dev-2/Invitations` in Vercel.
2. Vercel reads `vercel.json` automatically (`buildCommand: node scripts/build-all.mjs`, `outputDirectory: dist`).
3. Each invitation is served at `https://<your-domain>/<slug>/` with the mobile-first launcher at `https://<your-domain>/`.
