# Westhouse Energy

A concept marketing site for Westhouse Energy and its flagship product, Westhouse Core. It's built with [Astro](https://astro.build) and outputs static HTML.

## Run it

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
npm run preview  # serve the build
```

## Where things live

- `src/pages/index.astro`: the landing page
- `src/pages/solution/storage.astro`: the storage solution page
- `src/pages/[...stub].astro`: placeholder pages for the other nav links
- `src/data/site.ts`: **all copy, specs and news in one file**. Edit this to change claims.
- `src/styles/global.css`: design tokens (colors, type scale, buttons, photo grade, motion)
- `src/components/`: nav, footer, wordmark, and the SVG product drawings and site diagrams
- `public/images/`: Unsplash photos (see `public/images/CREDITS.md`)
- `PRODUCT.md` / `DESIGN.md`: product record and design system

## Notes

- This is a concept mockup. The specs currently mirror a reference company's published figures, and the news items are fictional placeholders. Replace both in `src/data/site.ts` before using this publicly.
