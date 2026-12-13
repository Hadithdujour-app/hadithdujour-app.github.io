// Compare le texte arabe de src/content/hadiths.ts aux éditions open-data de fawazahmed0/hadith-api (JSON téléchargés localement).
// Usage : npx tsx scripts/check-sources.ts <dossier contenant ara-bukhari.json, ara-muslim.json, ...>
// Pour Bukhari / Abu Dawud / Tirmidhi la numérotation du jeu de données = numéro cité ; pour Muslim elle diffère de sunnah.com :
// on vérifie donc que le TEXTE figure bien dans le recueil cité.
import { readFileSync } from "node:fs";
import { HADITHS } from "../src/content/hadiths";
const dir = process.argv[2];
const ed: Record<string, string> = { "Sahih Al-Bukhari": "bukhari", "Sahih Muslim": "muslim", "Sunan Abu Dawud": "abudawud", "Jami' At-Tirmidhi": "tirmidhi" };
const strip = (s: string) => s.replace(/[ؐ-ًؚ-ٰٟۖ-ۭـ]/g, "").replace(/[إأآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").replace(/[^ء-ي ]/g, " ").replace(/\s+/g, " ").trim();
const cache: Record<string, any[]> = {};
const load = (e: string) => (cache[e] ??= JSON.parse(readFileSync(`${dir}/ara-${e}.json`, "utf8")).hadithes ?? JSON.parse(readFileSync(`${dir}/ara-${e}.json`, "utf8")).hadiths);
let bad = 0;
for (const h of HADITHS) {
  const mine = strip(h.arabic);
  const variants = [mine, mine.replace("ينكحها", "يتزوجها")];
  for (const r of h.references) {
    const e = ed[r.collection];
    const list = load(e);
    const byNum = /^\d+$/.test(r.number) && e !== "muslim" ? list.find((x) => String(x.hadithnumber) === r.number) : undefined;
    const hits = list.filter((x) => variants.some((v) => strip(x.text).includes(v)));
    const okNum = byNum && variants.some((v) => strip(byNum.text).includes(v));
    const status = !okNum && !hits.length && r.note ? `≈ variante annoncée (« ${r.note} »)` : okNum ? "✓ n° confirmé" : hits.length ? `~ texte présent dans ${r.collection} (n° jeu de données : ${hits.slice(0, 3).map((x) => x.hadithnumber).join(", ")}) — n° à confirmer sur sunnah.com` : "✗ TEXTE ABSENT";
    if (status.startsWith("✗")) bad++;
    console.log(`${h.id.padEnd(42)} ${r.collection} ${r.number.padEnd(5)} ${status}`);
  }
}
console.log(bad ? `\n${bad} référence(s) à corriger` : "\nTous les textes arabes cités figurent dans les recueils indiqués.");
