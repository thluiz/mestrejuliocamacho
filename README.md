# mestrejuliocamacho

Website of Julio Camacho (Moy Jo Lei Ou), Ving Tsun Senior Master, in Portuguese and English. Static site built with [Astro](https://astro.build), replacing the former WordPress site.

## Develop

```sh
npm install
npm run dev      # local server
npm run check    # type check
npm run build    # output in dist/
```

## Edit

- Page texts: `src/data/pt.json` and `src/data/en.json`. Keep both files with the same structure.
- Menu, buttons, captions, WhatsApp number and social links: `src/lib/site.ts`.
- Photos: `src/assets/photos`. Strip EXIF metadata before adding new ones.
- Domain: `site` in `astro.config.mjs`.

The 7th generation has no seal image because the former site showed the 2nd generation seal in its place. Add `src/assets/seals/7.webp` (ink on a transparent background) and it will appear.

## Deploy

Cloudflare Pages: build command `npm run build`, output directory `dist`, Node 22 or later. `public/_redirects` maps the old WordPress addresses.

## Rights

Texts, photos and the plum blossom logo belong to their owners and are not licensed for reuse.
