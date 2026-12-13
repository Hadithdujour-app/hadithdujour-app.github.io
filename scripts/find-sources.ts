// Cherche chaque hadith (texte arabe sans voyelles) dans les éditions open-data et affiche les numéros trouvés.
import { readFileSync } from "node:fs";
import { HADITHS } from "../src/content/hadiths";
const dir = process.argv[2];
const strip = (s: string) => s.replace(/[ؐ-ًؚ-ٰٟۖ-ۭـ]/g, "").replace(/[إأآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").replace(/[^ء-ي ]/g, " ").replace(/\s+/g, " ").trim();
const eds = ["bukhari", "muslim", "abudawud", "tirmidhi"].map((e) => ({ e, h: JSON.parse(readFileSync(`${dir}/ara-${e}.json`, "utf8")).hadiths as any[] }));
const only = process.argv[3];
for (const h of HADITHS) {
  if (only && h.id !== only) continue;
  // clé de recherche : fragment distinctif du début du texte
  const words = strip(h.arabic).split(" ");
  const key = words.slice(0, Math.min(6, words.length)).join(" ");
  const full = strip(h.arabic.replace(/^.*?\./, (m) => (h.id === "la-religion-est-le-conseil-sincere" ? m : m)));
  console.log(`\n${h.id}  [clé: ${key}]  réf. actuelle: ${h.references.map((r) => r.collection + " " + r.number).join(", ")}`);
  for (const { e, h: list } of eds) {
    const hits = list.filter((x) => strip(x.text).includes(key)).slice(0, 6);
    for (const x of hits) console.log(`   ${e} n°${x.hadithnumber} (livre ${x.reference?.book}, §${x.reference?.hadith}) ${(x.grades ?? []).map((g: any) => g.name + ":" + g.grade).join("|")}`);
  }
}
