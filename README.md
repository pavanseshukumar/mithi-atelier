# Mithi Atelier

Website for Mithi Atelier, an interior design studio. Next.js 16 (App Router), Tailwind CSS v4, GSAP + ScrollTrigger, Motion, Lenis.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

`scripts/next.mjs` wraps the Next CLI. On machines where Windows Application Control blocks Next's native SWC binary, it switches to the WASM build of SWC (`@next/swc-wasm-nodejs`) and webpack. Everywhere else, including Vercel and CI, it changes nothing and Turbopack is used.

## Editing content

All copy and pictures live in **`src/content/site.ts`**. Lines marked `// SAMPLE` are placeholders. The photographs are Unsplash placeholders from picsum.photos: put real photos in `public/images/` and set `src: "/images/…"` with the real `width` and `height`.

## Structure

- `src/app/page.tsx`: home page, in section order
- `src/app/work/[slug]/page.tsx`: project pages, one per entry in `projects`
- `src/components/sections/*`: one file per home-page section
- `src/components/motion/*`: smooth scroll (Lenis) and scroll reveals (GSAP)
- `src/app/globals.css`: design tokens (colour, type steps, grid, easing) and the hero layout

## Motion

- The headline rises from a mask on load, in pure CSS.
- Section parts rise in as they scroll into view: `data-r` for text and blocks, `data-r-img` for pictures that open from the bottom.
- Pictures with `speed` drift against the scroll.
- The showcase band widens the panel under the pointer.
- The "Compose your room" board rearranges with Motion layout animations.

With `prefers-reduced-motion` set, all travel is dropped and smooth scrolling is turned off.
