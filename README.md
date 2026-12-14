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
- `OWNER_EMAIL`, `OWNER_PASSWORD_HASH`: the owner dashboard account (see [OWNER-SETUP.md](OWNER-SETUP.md)).
- `MAIL_USER`, `MAIL_PASSWORD`, optional `MAIL_NOTIFY_TO`, `MAIL_FROM`, `MAIL_HOST`, `MAIL_PORT`: enquiry emails (same file). Without them no email is sent.
- `STORAGE_DRIVER`: optional, `netlify` or `file`, to override where leads are stored.

## Design: "Light through the Jaali"

Ivory stone and espresso ink, with Playfair Display for headings and Manrope for body text. The signature is the jaali, the carved Indian lattice screen. The home page opens on a stone screen set in an arch; scrolling widens the arch and opens the lattice until the visitor stands in the room (`components/home/Hero.tsx`, mask built in `lib/jaali.ts`). Arches frame the inner pages, and the jaali star is the ornament. Architectural drawings (floor plan and elevation) remain the technical layer.

Home page: an arch hero, a manifesto that lights up word by word, a pinned horizontal services reel, **Compose a Mood** (pick a palette and the wall recolours itself), the founder's quote scene, the founder, projects, a Mithi Online marquee, the process and a closing call to action with a magnetic button. Across the site there is a first-visit intro (CSS only), espresso curtain page transitions (`app/template.tsx`), a cursor label on `[data-cursor]` elements, and a footer revealed beneath the page.

## Editing content (Phase 1)

All copy lives in typed files in `src/content/`:

| File | What |
| --- | --- |
| `site.ts` | brand, **contact settings**, navigation |
| `home.ts`, `about.ts`, `services.ts`, `online.ts`, `process.ts`, `faq.ts` | page copy |
| `projects.ts` | the first two case studies, until the owner edits them in the dashboard |
| `enquiry.ts` | Start Your Project options, including the approved default budget ranges |
| `leads.ts` | lead statuses and enquiry sources for the dashboard |
| `privacy.ts` | privacy policy draft |

Rules built into the site:

- **Contact details** in `settings` are `null` until confirmed, and the site hides anything that is `null`. Never put placeholder numbers or addresses there.
- **Case studies** are managed in the dashboard (`/owner/projects`) and are `private`, `placeholder` or `published`. The two in the code start as `placeholder`: shown with library images standing in for their own, each tagged "Placeholder", `noindex` and left out of the sitemap. A published project shows only its own pictures. Publishing asks the owner to confirm permission, and work done for a previous employer must say so.
- **Pictures from Google Drive** are loaded by link and never copied. Each must stay in Drive, shared as "Anyone with the link".
- **Founder portrait** is `null`. A drawn monogram stands in until a real photograph is provided.
- **Photographs** in `public/images/` are openly licensed pictures of Indian craft, materials and rooms from Wikimedia Commons (`src/content/images.ts`, credited on `/credits`). They set the atmosphere and are never presented as the atelier's projects. Replace them as her own photographs arrive.
- **Privacy policy** is `reviewed: false`, shows a draft notice and is set to noindex until the owner and a legal adviser review it.

## Forms

- `/start-your-project`: six steps with zod validation per step. It works for any country: dialling codes and currencies come from `src/content/countries.ts`, phone and budget rules from `src/lib/global.ts`. Rupee budgets use the owner's ranges; other currencies ask for a lowest and highest amount. Answers are saved as a draft in `localStorage`. `?service=<slug>` preselects requirements; `?style=`, `?room=` and `?home=` (in the form's own wording) preselect a style, a room and the property type. It accepts up to 8 PDF/JPG/PNG files of 10 MB each, and the last step is a review screen with explicit consent.
- `/contact`: a short note form.

The API routes (`/api/enquiries`, `/api/contact`) validate input and apply a honeypot and a rate limit. Each submission is stored as a lead (Netlify Blobs on Netlify, `.data/` locally) and appears in the owner dashboard. The browser's submission id is the lead id, so a retried submission is not stored twice. The budget choice is checked against the owner's current list.

## Owner dashboard

`/owner` is the private dashboard: an overview, the enquiry list (search, filters, CSV export), each enquiry (status, follow-up date, private notes, edits, archive) and settings (budget options), projects and the site's pictures. It sits in its own full-screen shell over the site. Every page, action and download checks the session on the server (`src/lib/server/auth.ts`). Storage is in `src/lib/server/store.ts`. Setup: [OWNER-SETUP.md](OWNER-SETUP.md).

## Structure

- `src/app/*`: pages. Home, About, Services, Mithi Online, Portfolio (+ `[slug]` case studies), Our Process, Contact, Start Your Project, Privacy, plus `sitemap.ts` and `robots.ts`.
- `src/components/drawings/*`: the floor plan and the elevation (SVG).
- `src/components/motion/*`: `BlueprintFrame` (drawing to photo), `Reveals` (scroll reveals by data attribute), `SmoothScroll` (Lenis).
- `src/components/home/*`, `ui/*`, `layout/*`, `forms/*`.
- `src/app/globals.css`: tokens, type scale, buttons, drawing styles. The custom classes sit in `@layer components`, so Tailwind utilities override them.

Motion attributes: `data-r` (rise in), `data-r-img` (picture opens), `data-draw` / `data-draw="scrub"` (SVG lines draw), `data-line`, `data-speed`. With `prefers-reduced-motion`, everything is shown at rest and smooth scrolling is off.

## Roadmap

- **Phase 1:** the public website.
- **Phase 1.1 (this):** approved About copy, the founder's quote, shared budget ranges, enquiry storage, owner login and dashboard (leads, follow-ups, CSV export, budget settings).
- **Phase 2:** enquiry emails (done), projects and pictures managed from the dashboard (done), replies from the dashboard.
- **Phase 3:** Mithi Design Assistant (AI), SEO polish.
