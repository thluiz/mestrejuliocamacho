# Instructions for agents editing this site

Website of Julio Camacho (Moy Jo Lei Ou), Ving Tsun Senior Master. Live at https://juliocamacho.org. Every push to `main` goes live within a few minutes.

## Before you start

1. Work on a branch and open a pull request. Do not push to `main` unless a person asked for it. Cloudflare Pages publishes a preview for each branch.
2. Only write facts the person gave you: dates, names, titles, addresses, phones. Never fill a gap with a guess, and never infer a fact from a photo. If something is missing, ask.
3. Keep the wording of existing texts. Change only what you were asked to change.
4. Every content change goes into Portuguese and English in the same commit.

## Where things are

| To change | Edit |
| --- | --- |
| Page texts, timelines, centers, genealogy | `src/data/pt.json` and `src/data/en.json` |
| Menu, buttons, captions, page descriptions, WhatsApp number, social links | `src/lib/site.ts` |
| Photos | `src/assets/photos/*.jpg` |
| Seals of the generations | `src/assets/seals/<generation>.webp` |
| Emblem of the Institute (footer) | `src/assets/instituto-julio-camacho.png`; never redraw or recolor it |
| Look | `src/styles/global.css` |

The components in `src/components` decide which photo goes where. Content edits do not need them.

## Common tasks

**Timeline of his journey as a master:** `about[2].body`, one paragraph per entry.

**Timeline of the Family:** `family[0].body`. The first paragraph is the introduction; the entries start at the second.

The first four-digit year in a paragraph becomes its marker, so write "Em 2023, ..." / "In 2023, ...". Keep entries in chronological order.

**Photo and list of the Masters of the Clan (December 2024):** `family[0].masters`. The section "Próximas Gerações", in the genealogy, uses the same list. `chinese` has the characters of the Kung Fu name, the same in both languages. `group` is the group of the person in that section, and `leads`: `true` marks who already leads the family; without it, the section says "A ser liderada pelo Mestre ..." / "To be led by Master ...". `link` is optional for each person, only for who has a website, and goes on the name: `title` says where it goes and `url` is the address, one for each language. Keep the list in order of seniority: it matters to the owner. The list does not say who is where in the photo.

**Centers:** the `centers` list. The page, the contact form and the contact emails all read from it, in this order.

- `id`, `name`, `shortName`, `place` and `about` are required. `button` is `visit`, `online` or `contact`.
- `shortName` is the text of the link in the index at the top of the page, and `id` is its anchor (`/os-centros/#porto`). Use a short `id` and do not change it later: shared links depend on it.
- `name` is the name without the location, used in sentences, the form and the contact page. The title adds `place` to it: "Centro de Transmissão Porto, Norte, Portugal".
- `address`, `mapQuery` (the Google Maps search), `family`, `director`, `directorLabel`, `email`, `phone`, `photo`, `subtitle` and `link` (`label` and `url`, shown next to the subtitle) are optional. Leave a field out when there is no data.
- `footer`: `true` puts the center in the footer of every page, with its `shortName` and `place`.
- `address` is a text, or a list when the center has more than one. The map link uses `mapQuery`, or the first address.
- `family` is the Kung Fu family of the center: `name` and `chinese` (the characters), the same in both languages.
- `photo` is the file name without `.jpg`. `photoAlt` is its alternative text; without it, the page uses `name`.
- A closed center: remove the whole entry from both files.

The `phone` of a center is also its WhatsApp: the button and the contact form send the message to it. `whatsapp` in `src/lib/site.ts` is the general number, used when a center has no phone. The phones under "Contato direto" are in `directPhones`.

**Genealogy:** `genealogy.generations`. Portraits are mapped in `generationPhotos`, in `src/lib/site.ts`. The line ends at Julio Camacho. The families of the 12th generation are not part of it: each may have its own line. They are a separate section, `genealogy.next`, at the anchor `#g12`, with three groups (`id`, `title`, `text`, in this order) and the photos. The names come from `family[0].masters`, by `group`. Each line has the name of the family and who leads it, never "Família" before the name. Do not write what is on the plaques of the photo, nor who is who.

**A new photo:** JPEG, at least 1200 px on the longest side, without EXIF metadata, because this repository is public. Use photos of people only when the person asking confirms they may be published, and take extra care with children. Photos sent by the site owner come from the family's own collection and may be published.

**A missing seal:** `python tools/extract_seal.py <photo> <generation>`.

## Writing

- Portuguese of Brazil. Write "Ving Tsun", never "Wing Chun".
- Names of the centers: "Centro de Transmissão X" in Portuguese, never "Núcleo" or "Centro" alone; "X Branch" in English.
- Keep "Núcleo" / "Nucleus" in the timelines, biographies and genealogy: it was the term Moy Yat Ving Tsun used at the time.
- Kung Fu names keep the clan's spelling: Moy Jo Lei Ou, Moy Yat Sang, Moy Lei Wong, Moy Fat Lei.
- Sober and factual. No slogans, no superlatives that are not in the source, no dashes for effect.

## Check before you finish

```sh
npm install
npm run check    # types and content
npm run build
```

`npm run build` stops if Portuguese and English are out of step, a timeline entry has no year or is out of order, or a photo is missing. Then open the changed pages with `npm run preview`, in both languages, at phone and desktop width.

Commit messages in English, with no `Co-Authored-By` line.

## Do not change

- The page addresses and `public/_redirects`: old links depend on them.
- `site` in `astro.config.mjs`. The main domain is juliocamacho.org.

## Waiting for confirmation

Texts come from the former site, written in 2020. Update these only with an answer from a person, then remove the line:

- Sarasota (formerly Miami): director and the text about the center.
- Méier: the text about the center.
- Porto: the text about the center, the subtitle "Códigos Kung Fu" and its link labels.
- The sentence "O Centro de Transmissão X atende o público geral, ..." of the centers.
- The English names of the centers ("Porto Branch, Norte, Portugal", "Méier Branch, Rio de Janeiro, Brazil") and the subtitle "Immersions in Kung Fu Life".
- "More than 30 years, 28 of them in Ving Tsun" (`home[0]`) was written in 2020.
