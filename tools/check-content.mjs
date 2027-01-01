// Fails the build when the Portuguese and English content drift apart or a reference is broken.
import { existsSync, readFileSync } from "node:fs";

const read = (lang) => JSON.parse(readFileSync(`src/data/${lang}.json`, "utf8"));
const pt = read("pt");
const en = read("en");
const errors = [];
const fail = (message) => errors.push(message);

const year = (text) => text.match(/\b(?:19|20)\d\d\b/)?.[0];

for (const page of ["home", "about", "vingtsun", "family"]) {
  if (pt[page].length !== en[page].length) fail(`${page}: ${pt[page].length} sections in pt, ${en[page].length} in en`);
  pt[page].forEach((section, i) => {
    const other = en[page][i];
    if (other && section.body.length !== other.body.length)
      fail(`${page}[${i}] "${section.title}": ${section.body.length} paragraphs in pt, ${other.body.length} in en`);
  });
}

// Timelines: every entry needs a year, in ascending order, equal in both languages.
for (const [name, pick] of [["about[2]", (d) => d.about[2].body], ["family[0]", (d) => d.family[0].body.slice(1)]]) {
  const years = { pt: pick(pt).map(year), en: pick(en).map(year) };
  for (const lang of ["pt", "en"]) {
    years[lang].forEach((y, i) => {
      if (!y) fail(`${name} (${lang}): entry ${i + 1} has no year`);
      if (i && y < years[lang][i - 1]) fail(`${name} (${lang}): ${y} comes after ${years[lang][i - 1]}`);
    });
  }
  if (String(years.pt) !== String(years.en)) fail(`${name}: years differ, pt ${years.pt} / en ${years.en}`);
}

const generations = (d) => d.genealogy.generations.map((g) => g.n);
if (String(generations(pt)) !== String(generations(en))) fail("genealogy: generations differ between pt and en");

// Centers: same ids and order, same facts in both languages.
const ids = (d) => d.centers.map((c) => c.id);
if (String(ids(pt)) !== String(ids(en))) fail(`centers: ids differ, pt ${ids(pt)} / en ${ids(en)}`);
if (new Set(ids(pt)).size !== pt.centers.length) fail("centers: duplicated id");
for (const [lang, d] of [["pt", pt], ["en", en]]) {
  for (const c of d.centers) {
    for (const key of ["id", "name", "place", "about"]) if (!c[key]?.length) fail(`centers ${c.id} (${lang}): missing ${key}`);
    if (!["visit", "online", "contact"].includes(c.button)) fail(`centers ${c.id} (${lang}): invalid button "${c.button}"`);
    if (c.photo && !existsSync(`src/assets/photos/${c.photo}.jpg`)) fail(`centers ${c.id} (${lang}): photo ${c.photo}.jpg not found`);
    for (const p of c.morePhotos ?? []) {
      if (!p.alt) fail(`centers ${c.id} (${lang}): photo ${p.photo} has no alt`);
      if (!existsSync(`src/assets/photos/${p.photo}.jpg`)) fail(`centers ${c.id} (${lang}): photo ${p.photo}.jpg not found`);
    }
  }
}
for (const c of pt.centers) {
  const other = en.centers.find((x) => x.id === c.id);
  for (const key of ["phone", "email", "photo"]) if (other && c[key] !== other[key]) fail(`centers ${c.id}: ${key} differs between pt and en`);
  const more = (center) => String((center?.morePhotos ?? []).map((p) => p.photo));
  if (other && more(c) !== more(other)) fail(`centers ${c.id}: morePhotos differ between pt and en`);
}

if (errors.length) {
  console.error(`Content check failed:\n${errors.map((e) => `  - ${e}`).join("\n")}`);
  process.exit(1);
}
console.log("Content check passed.");
