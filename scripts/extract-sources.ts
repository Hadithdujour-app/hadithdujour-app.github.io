/**
 * Extrait, depuis les recueils ouverts (fawazahmed0/hadith-api), le texte arabe du hadith (sans la chaîne de
 * transmission) et les degrés, pour chaque clé citée dans src/content/batches/*.ts (ex. "b:13", "t:1956", "d:4811").
 *   b = Sahih al-Bukhari · t = Jami' at-Tirmidhi · d = Sunan Abu Dawud
 * Sortie : src/content/arabic.gen.ts
 *   npx tsx scripts/extract-sources.ts <dossier des JSON> [--show]
 */
import fs from "node:fs";
import path from "node:path";

const dir = process.argv[2];
const show = process.argv.includes("--show");
if (!dir) throw new Error("usage : extract-sources.ts <dossier>");
const FILES: Record<string, string> = { b: "bukhari", t: "tirmidhi", d: "abudawud" };

const root = path.resolve(__dirname, "..");
const batchDir = path.join(root, "src/content/batches");
const keys = new Set<string>();
for (const f of fs.existsSync(batchDir) ? fs.readdirSync(batchDir) : [])
  for (const m of fs.readFileSync(path.join(batchDir, f), "utf8").matchAll(/\bh\(\s*"([btd]):(\d+)"/g)) keys.add(`${m[1]}:${m[2]}`);
if (process.argv.includes("--keys")) {
  for (const k of process.argv.slice(process.argv.indexOf("--keys") + 1).filter((a) => /^[btd]:\d+$/.test(a))) keys.add(k);
}

const data: Record<string, Map<number, any>> = {};
const load = (c: string) =>
  (data[c] ??= new Map(JSON.parse(fs.readFileSync(path.join(dir, `ara-${FILES[c]}.json`), "utf8")).hadiths.map((h: any) => [h.hadithnumber, h])));
const eng = new Map<number, string>(JSON.parse(fs.readFileSync(path.join(dir, "eng-bukhari.json"), "utf8")).hadiths.map((h: any) => [h.hadithnumber, h.text]));

const clean = (s: string) => s.replace(/‏/g, "").replace(/\s+/g, " ").trim();
function matnOf(text: string): { matn: string; chain: string } | null {
  const i = text.indexOf('"');
  const j = text.lastIndexOf('"');
  if (i < 0 || j <= i) return null;
  return { matn: clean(text.slice(i + 1, j).replace(/\u200f?\s*"\s*\u200f?/g, " ")), chain: clean(text.slice(0, i)) };
}

const GRADE_FR: Record<string, string> = { sahih: "ṣaḥīḥ", hasan: "ḥasan", daif: "ḍaʿīf" };
const out: Record<string, { ar: string; grade: "Sahih" | "Hassan" | "Da'if"; gradeNote: string }> = {};
let bad = 0;
for (const key of [...keys].sort()) {
  const [c, n] = key.split(":");
  const h = load(c).get(Number(n));
  if (!h) { console.log("INTROUVABLE", key); bad++; continue; }
  const m = matnOf(h.text);
  if (!m) { console.log("PAS DE CITATION", key); bad++; continue; }
  let grade: "Sahih" | "Hassan" | "Da'if" = "Sahih";
  let note = "Rapporté par al-Bukhari dans son Ṣaḥīḥ.";
  if (c !== "b") {
    const gs: Array<{ name: string; grade: string }> = h.grades ?? [];
    const al = gs.find((g) => /Albani/.test(g.name));
    const kind = (al?.grade ?? gs[0]?.grade ?? "").toLowerCase();
    grade = kind.startsWith("sahih") ? "Sahih" : kind.startsWith("hasan") ? "Hassan" : "Da'if";
    const fr = (g: string) => {
      const k = g.toLowerCase();
      return k.startsWith("isnaad") ? "chaîne " + (GRADE_FR[k.split(" ")[1]] ?? k.split(" ")[1]) : GRADE_FR[k.replace(/ .*/, "")] ?? k;
    };
    note = "Degrés relevés dans le jeu de données ouvert : " + gs.map((g) => `${g.name.replace("Muhammad Muhyi Al-Din Abdul Hamid", "M. M. ʿAbd al-Ḥamīd").replace("Shuaib Al Arnaut", "Shuʿayb al-Arnāʾūṭ").replace("Zubair Ali Zai", "Zubayr ʿAlī Zaʾī").replace("Zubaer Ali Zai", "Zubayr ʿAlī Zaʾī")} : ${fr(g.grade)}`).join(" ; ") + ".";
  }
  out[key] = { ar: m.matn.replace(/ ?صلى الله عليه وسلم/g, " ﷺ"), grade, gradeNote: note };
  if (show) {
    const tail = m.chain.slice(-70);
    console.log(`\n### ${key} [${grade}]${c === "b" ? "\nEN: " + (eng.get(Number(n)) ?? "").replace(/\s+/g, " ").slice(0, 600) : "\nCHAINE: …" + tail}\nAR: ${c === "b" ? "(" + m.matn.length + " car.)" : m.matn.replace(/[ً-ْٰ]/g, "")}`);
  }
}
const body =
  "// FICHIER GÉNÉRÉ par scripts/extract-sources.ts — ne pas modifier à la main.\n" +
  "// Texte arabe copié tel quel des recueils ouverts ; aucun mot n'est tapé à la main.\n" +
  "export const SOURCE_TEXTS: Record<string, { ar: string; grade: \"Sahih\" | \"Hassan\" | \"Da'if\"; gradeNote: string }> = " +
  JSON.stringify(out, null, 1) + ";\n";
fs.writeFileSync(path.join(root, "src/content/arabic.gen.ts"), body);
console.log(`\n${Object.keys(out).length} textes extraits, ${bad} problème(s).`);
