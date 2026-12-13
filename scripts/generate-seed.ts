/**
 * Génère supabase/seed.sql à partir des contenus embarqués.
 * ⚠ Les contenus sont insérés avec le statut « pending » (en attente de vérification) :
 *   ils ne sont visibles du public qu'après relecture et publication par un administrateur.
 */
import { writeFileSync } from "node:fs";
import { HADITHS } from "../src/content/hadiths";
import { DAILY_ITEMS } from "../src/content/daily";

const q = (s: string | null | undefined) => (s == null ? "null" : `$q$${String(s)}$q$`);
const arr = (a: string[]) => `array[${a.map((x) => q(x)).join(", ")}]::text[]`;
const out: string[] = ["-- Généré par scripts/generate-seed.ts — contenus en attente de vérification (status = 'pending')", "begin;"];

for (const h of HADITHS) {
  out.push(
    `insert into public.hadiths (id, title, themes, narrator, intro, arabic, extract_ar, translit, french, grade, grade_note, explanation, lesson, example, reflection, quiz, status)
values (${q(h.id)}, ${q(h.title)}, ${arr(h.themes)}, ${q(h.narrator)}, ${q(h.intro)}, ${q(h.arabic)}, ${q(h.extractAr)}, ${q(h.translit)}, ${q(h.french)}, ${q(h.grade)}, ${q(h.gradeNote)}, ${q(h.explanation)}, ${q(h.lesson)}, ${q(h.example)}, ${q(h.reflection)}, $q$${JSON.stringify(h.quiz)}$q$::jsonb, 'pending')
on conflict (id) do nothing;`,
  );
  h.references.forEach((r, i) =>
    out.push(`insert into public.hadith_references (hadith_id, position, collection, number, note) values (${q(h.id)}, ${i}, ${q(r.collection)}, ${q(r.number)}, ${q(r.note)}) on conflict (hadith_id, position) do nothing;`),
  );
}
for (const d of DAILY_ITEMS)
  out.push(
    `insert into public.daily_items (id, kind, title, arabic, french, source, note, status) values (${q(d.id)}, ${q(d.kind)}, ${q(d.title)}, ${q(d.arabic)}, ${q(d.french)}, ${q(d.source)}, ${q(d.note)}, 'pending') on conflict (id) do nothing;`,
  );
out.push("commit;", "");
writeFileSync(new URL("../supabase/seed.sql", import.meta.url), out.join("\n"));
console.log(`seed.sql : ${HADITHS.length} hadiths, ${DAILY_ITEMS.length} rappels`);
