# S.V. MITHI ATELIER

Website for S.V. MITHI ATELIER, residential interior design across India. *Where Stories Become Spaces.*

Next.js 16 (App Router, Cache Components), Tailwind CSS v4, GSAP (ScrollTrigger, DrawSVG), Motion, Lenis, zod.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm run lint
npm run typecheck
```

`scripts/next.mjs` wraps the Next CLI. On machines where Windows Application Control blocks Next's native SWC binary, it switches to the WASM build of SWC (`@next/swc-wasm-nodejs`) and webpack. Everywhere else it changes nothing.

Environment:

- `NEXT_PUBLIC_SITE_URL`: the public address, used for canonical URLs, the sitemap and robots.txt.
- `SHOW_DRAFTS=1`: in development only, shows draft case studies with a "Draft preview" banner.

## Design: "Light through the Jaali"

Ivory stone and espresso ink, with Cormorant Garamond and Manrope. The signature is the jaali, the carved Indian lattice screen. The home page opens on a stone screen set in an arch; scrolling widens the arch and opens the lattice until the visitor stands in the room (`components/home/Hero.tsx`, mask built in `lib/jaali.ts`). Arches frame the inner pages, and the jaali star is the ornament. Architectural drawings (floor plan and elevation) remain the technical layer.

Home page: an arch hero, a manifesto that lights up word by word, a pinned horizontal services reel, **Compose a Mood** (pick a palette and the wall recolours itself), the founder's quote scene, the founder, projects, a Mithi Online marquee, the process and a closing call to action with a magnetic button. Across the site there is a first-visit intro (CSS only), espresso curtain page transitions (`app/template.tsx`), a cursor label on `[data-cursor]` elements, and a footer revealed beneath the page.

## Editing content (Phase 1)

All copy lives in typed files in `src/content/`:

| File | What |
| --- | --- |
| `site.ts` | brand, **contact settings**, navigation |
| `home.ts`, `about.ts`, `services.ts`, `online.ts`, `process.ts`, `faq.ts` | page copy |
| `projects.ts` | case studies |
| `enquiry.ts` | Start Your Project options |
| `privacy.ts` | privacy policy draft |

Rules built into the site:

- **Contact details** in `settings` are `null` until confirmed, and the site hides anything that is `null`. Never put placeholder numbers or addresses there.
- **Case studies** are `status: "draft"` until the owner confirms the content and the permission to publish (especially work done for a previous employer). Drafts are not routed, listed or put in the sitemap.
- **Founder portrait** is `null`. A drawn monogram stands in until a real photograph is provided.
- **Photographs** in `public/images/` are openly licensed pictures of Indian craft, materials and rooms from Wikimedia Commons (`src/content/images.ts`, credited on `/credits`). They set the atmosphere and are never presented as the atelier's projects. Replace them as her own photographs arrive.
- **Privacy policy** is `reviewed: false`, shows a draft notice and is set to noindex until the owner and a legal adviser review it.

## Forms

- `/start-your-project`: six steps with zod validation per step. Answers are saved as a draft in `localStorage`. `?service=<slug>` preselects requirements. It accepts up to 8 PDF/JPG/PNG files of 10 MB each, and the last step is a review screen with explicit consent.
- `/contact`: a short note form.

The API routes (`/api/enquiries`, `/api/contact`) validate input and apply a honeypot and a rate limit. Until storage exists (Phase 2), they answer `503 storage_not_configured`, and the form explains that nothing was sent.

## Structure

- `src/app/*`: pages. Home, About, Services, Mithi Online, Portfolio (+ `[slug]` case studies), Our Process, Contact, Start Your Project, Privacy, plus `sitemap.ts` and `robots.ts`.
- `src/components/drawings/*`: the floor plan and the elevation (SVG).
- `src/components/motion/*`: `BlueprintFrame` (drawing to photo), `Reveals` (scroll reveals by data attribute), `SmoothScroll` (Lenis).
- `src/components/home/*`, `ui/*`, `layout/*`, `forms/*`.
- `src/app/globals.css`: tokens, type scale, buttons, drawing styles. The custom classes sit in `@layer components`, so Tailwind utilities override them.

Motion attributes: `data-r` (rise in), `data-r-img` (picture opens), `data-draw` / `data-draw="scrub"` (SVG lines draw), `data-line`, `data-speed`. With `prefers-reduced-motion`, everything is shown at rest and smooth scrolling is off.

## Roadmap

- **Phase 1 (this):** the public website, awaiting the owner's approval.
- **Phase 2:** database, enquiry storage and file uploads, owner login, dashboard (leads, CSV export, content editing).
- **Phase 3:** Mithi Design Assistant (AI), email notifications, SEO polish.
