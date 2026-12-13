import { HADITHS } from "../src/content/hadiths";
import { validateHadith } from "../src/lib/validate";
import { buildQuestions } from "../src/lib/quiz";

let errors = 0;
const ids = new Set<string>();
for (const h of HADITHS) {
  if (ids.has(h.id)) { console.error("✗ id dupliqué", h.id); errors++; }
  ids.add(h.id);
  for (const e of validateHadith(h, HADITHS)) { console.error(`✗ ${h.id}: ${e}`); errors++; }
  for (const q of buildQuestions(h, HADITHS, "2026-01-01")) {
    if ("options" in q) {
      if (new Set(q.options).size !== q.options.length) { console.error(`✗ ${q.id}: options dupliquées`); errors++; }
      if (q.correct < 0 || q.correct >= q.options.length) { console.error(`✗ ${q.id}: index correct`); errors++; }
    }
  }
}
console.log(`${HADITHS.length} hadiths vérifiés — ${errors} erreur(s)`);
process.exit(errors ? 1 : 0);
