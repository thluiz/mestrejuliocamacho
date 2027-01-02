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

// Masters of the Clan, on the Family page: same people in both languages, existing photo and complete links.
const masters = (d) => d.family[0].masters;
const people = (d) => masters(d).people.map((m) => `${m.name}, ${m.kungFuName} ${m.chinese} ${m.group}${m.leads ? " (leads)" : ""}${m.link ? " (link)" : ""}`);
if (String(people(pt)) !== String(people(en))) fail("family[0].masters: people differ between pt and en");
for (const [lang, d] of [["pt", pt], ["en", en]]) {
  if (!existsSync(`src/assets/photos/${masters(d).photo}.jpg`)) fail(`family[0].masters (${lang}): photo ${masters(d).photo}.jpg not found`);
  for (const { name, chinese, group, link } of masters(d).people) {
    if (!chinese) fail(`family[0].masters (${lang}): ${name} has no chinese`);
    if (!d.genealogy.next.groups.some((g) => g.id === group)) fail(`family[0].masters (${lang}): ${name} is not in any group of genealogy.next`);
    if (link && !(link.title && link.url)) fail(`family[0].masters (${lang}): link of ${name} needs title and url`);
  }
}

const generations = (d) => d.genealogy.generations.map((g) => g.n);
if (String(generations(pt)) !== String(generations(en))) fail("genealogy: generations differ between pt and en");
const nextPhotos = (d) => [d.genealogy.next.photo, ...d.genealogy.next.groups.flatMap((g) => g.photos ?? [])].map((p) => p.photo);
const next = (d) => [...d.genealogy.next.groups.map((g) => g.id), ...nextPhotos(d)];
if (String(next(pt)) !== String(next(en))) fail("genealogy.next: groups or photos differ between pt and en");
for (const photo of nextPhotos(pt)) if (!existsSync(`src/assets/photos/${photo}.jpg`)) fail(`genealogy.next: photo ${photo}.jpg not found`);

// Centers: same ids and order, same facts in both languages.
const ids = (d) => d.centers.map((c) => c.id);
if (String(ids(pt)) !== String(ids(en))) fail(`centers: ids differ, pt ${ids(pt)} / en ${ids(en)}`);
if (new Set(ids(pt)).size !== pt.centers.length) fail("centers: duplicated id");
for (const [lang, d] of [["pt", pt], ["en", en]]) {
  for (const c of d.centers) {
    for (const key of ["id", "name", "shortName", "place", "about"]) if (!c[key]?.length) fail(`centers ${c.id} (${lang}): missing ${key}`);
    if (!["visit", "online", "contact"].includes(c.button)) fail(`centers ${c.id} (${lang}): invalid button "${c.button}"`);
    if (c.photo && !existsSync(`src/assets/photos/${c.photo}.jpg`)) fail(`centers ${c.id} (${lang}): photo ${c.photo}.jpg not found`);
  }
}
for (const c of pt.centers) {
  const other = en.centers.find((x) => x.id === c.id);
  for (const key of ["phone", "email", "photo", "footer"]) if (other && c[key] !== other[key]) fail(`centers ${c.id}: ${key} differs between pt and en`);
  for (const key of ["name", "chinese"]) if (other && c.family?.[key] !== other.family?.[key]) fail(`centers ${c.id}: family ${key} differs between pt and en`);
}

if (errors.length) {
  console.error(`Content check failed:\n${errors.map((e) => `  - ${e}`).join("\n")}`);
  process.exit(1);
}
console.log("Content check passed.");
