# mestrejuliocamacho

Website of Julio Camacho (Moy Jo Lei Ou), Ving Tsun Senior Master, in Portuguese and English. Static site built with [Astro](https://astro.build), replacing the former WordPress site.

## Develop

```sh
npm install
npm run dev      # local server
npm run check    # types and content
npm run build    # output in dist/
```

## Edit

See [AGENTS.md](AGENTS.md): where each text lives, how to add timeline entries and centers, and what still needs confirmation.

## Deploy

Cloudflare Pages publishes every push to `main` at https://juliocamacho.org. Build command `npm run build`, output directory `dist`, Node version in `.node-version`. `public/_redirects` maps the old WordPress addresses.

## Rights

Texts, photos and the plum blossom logo belong to their owners and are not licensed for reuse.
