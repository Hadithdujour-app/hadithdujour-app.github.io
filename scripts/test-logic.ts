import assert from "node:assert/strict";
import { applyReview, newProgress, computeMastery } from "../src/lib/srs";
import { computeStreak } from "../src/lib/stats";
import { addDays } from "../src/lib/dates";
import { HADITHS } from "../src/content/hadiths";
import { phoneticKey } from "../src/lib/phonetic";
import { buildQuestions, checkCloze, checkOrder, splitClauses, normalize, sameAnswer } from "../src/lib/quiz";
import { buildGame } from "../src/lib/games";
import { hadithOfDay } from "../src/lib/content";
import type { Quality, ReviewLog } from "../src/lib/types";

const log = (date: string, quality: Quality): ReviewLog => ({ date, at: date + "T08:00:00Z", mode: "quiz", quality });
let ok = 0;
const t = (name: string, fn: () => void) => { fn(); ok++; console.log("✓", name); };

t("calendrier de base J+1, J+4, J+7, J+14, J+30", () => {
  let p = newProgress("h", "2026-01-01");
  assert.equal(p.nextReview, "2026-01-02");
  const expected = ["2026-01-05", "2026-01-08", "2026-01-15", "2026-01-31"];
  let day = p.nextReview;
  for (const e of expected) { p = applyReview(p, log(day, "good")); assert.equal(p.nextReview, e); day = p.nextReview; }
});
t("« mémorisé » exige plusieurs révisions réussies (pas un seul quiz)", () => {
  let p = newProgress("h", "2026-01-01");
  assert.equal(p.mastery, "learn");
  p = { ...p, attempts: [{ date: "2026-01-01", correct: 15, total: 15 }] };
  assert.equal(p.mastery, "learn");
  let day = p.nextReview;
  const seen: string[] = [];
  for (let i = 0; i < 4; i++) { p = applyReview(p, log(day, "good")); seen.push(p.mastery); day = p.nextReview; }
  assert.deepEqual(seen, ["progress", "progress", "progress", "memorized"]);
});
t("une difficulté ramène le hadith plus vite", () => {
  let p = newProgress("h", "2026-01-01");
  p = applyReview(p, log("2026-01-02", "good"));
  p = applyReview(p, log(p.nextReview, "again"));
  assert.equal(p.stage, 0);
  assert.equal(p.nextReview, addDays(p.lastReview!, 1));
  const q = applyReview(newProgress("h", "2026-01-01"), log("2026-01-02", "hard"));
  assert.equal(q.stage, 0); assert.equal(q.nextReview, "2026-01-04");
});
t("« facile » espace davantage", () => {
  const good = applyReview(newProgress("h", "2026-01-01"), log("2026-01-02", "good"));
  const easy = applyReview(newProgress("h", "2026-01-01"), log("2026-01-02", "easy"));
  assert.ok(easy.nextReview > good.nextReview);
});
t("révision anticipée réussie : le calendrier n'avance pas", () => {
  const p = newProgress("h", "2026-01-01"); // prochaine : 01-02
  const r = applyReview(p, log("2026-01-01", "easy"));
  assert.equal(r.stage, 0); assert.equal(r.nextReview, "2026-01-02"); assert.equal(r.reviews.length, 1);
});
t("série de jours : bienveillante pour aujourd'hui", () => {
  const a = { "2026-01-08": 1, "2026-01-09": 2, "2026-01-10": 1 };
  assert.equal(computeStreak(a, "2026-01-10"), 3);
  assert.equal(computeStreak(a, "2026-01-11"), 3); // aujourd'hui pas encore fait : la série tient
  assert.equal(computeStreak(a, "2026-01-12"), 0);
});
t("15 questions par hadith, dans la progression demandée", () => {
  for (const h of HADITHS) {
    const qs = buildQuestions(h, HADITHS, "2026-01-01");
    assert.equal(qs.length, 15);
    assert.equal(new Set(qs.map((q) => q.id)).size, 15);
    const types = qs.map((q) => q.type);
    assert.ok(types.slice(0, 5).every((x) => ["mcq", "tf", "definition"].includes(x)), h.id + " 1-5");
    assert.deepEqual(types.slice(5, 10), ["cloze", "order", "cloze", "source", "recognition"]);
    assert.deepEqual(types.slice(10, 15), ["situation", "mcq", "free", "cloze", "order"]);
  }
});
t("déterminisme : mêmes questions pour une même graine", () => {
  const a = JSON.stringify(buildQuestions(HADITHS[0], HADITHS, "x"));
  assert.equal(a, JSON.stringify(buildQuestions(HADITHS[0], HADITHS, "x")));
  assert.notEqual(a, JSON.stringify(buildQuestions(HADITHS[0], HADITHS, "y")));
});
t("textes à trous et remise en ordre sont corrigés correctement", () => {
  for (const h of HADITHS) {
    const qs = buildQuestions(h, HADITHS, "z");
    for (const q of qs) {
      if (q.type === "cloze") {
        assert.ok(checkCloze(q, q.answers).every(Boolean));
        assert.ok(checkCloze(q, q.answers.map((a) => a.toUpperCase())).every(Boolean)); // insensible à la casse
        assert.ok(!checkCloze(q, q.answers.map(() => "zzz")).some(Boolean));
        if (q.bank) for (const a of q.answers) assert.ok(q.bank.includes(a), `${h.id}: banque sans « ${a} »`);
      }
      if (q.type === "order") {
        assert.ok(checkOrder(q, q.solution));
        assert.ok(!checkOrder(q, q.tokens), `${h.id}: l'ordre mélangé est déjà la solution`);
      }
      if ("options" in q) assert.equal(q.options[q.correct] !== undefined, true);
    }
  }
});
t("la bonne réponse n'est jamais dupliquée parmi les distracteurs de source", () => {
  for (const h of HADITHS) {
    const q = buildQuestions(h, HADITHS, "s")[8];
    if (q.type !== "source") throw new Error("Q9 doit être la source");
    const own = new Set(h.references.map((r) => r.collection));
    q.options.forEach((o, i) => { if (i !== q.correct) assert.ok(!own.has(o as never)); });
  }
});
t("jeux : chaque jeu produit des questions valides", () => {
  for (const g of ["cloze", "puzzle", "express", "tf", "recall"] as const) {
    for (const n of [1, 3, 12]) {
      const qs = buildGame(g, HADITHS.slice(0, n), HADITHS, "g");
      assert.ok(qs.length > 0, `${g} (${n})`);
      for (const q of qs) if (q.type === "order") { assert.ok(checkOrder(q, q.solution)); assert.ok(q.tokens.length >= 2); }
    }
  }
});
t("puzzle : découpage en segments", () => {
  for (const h of HADITHS) { const c = splitClauses(h.french); assert.ok(c.length >= 2, h.id); assert.equal(c.join(" ").replace(/\s+/g, " "), h.french.replace(/ /g, " ").replace(/\s+/g, " ")); }
});
t("hadith du jour : programmé > rotation, stable pour une date", () => {
  const a = hadithOfDay(HADITHS, "2026-03-01"), b = hadithOfDay(HADITHS, "2026-03-01"), c = hadithOfDay(HADITHS, "2026-03-02");
  assert.equal(a?.id, b?.id); assert.notEqual(a?.id, c?.id);
  const scheduled = HADITHS.map((h, i) => (i === 3 ? { ...h, publishDate: "2026-03-01" } : h));
  assert.equal(hadithOfDay(scheduled, "2026-03-01")?.id, HADITHS[3].id);
});
t("normalisation des réponses saisies", () => { assert.equal(normalize("  L’Émigration "), "l'emigration"); });
t("« الله » et « Allah » sont équivalents", () => {
  for (const v of ["الله", "ٱللَّه", "اللّٰه", "لله", "Allah", "Allâh"]) assert.equal(normalize(v), "allah");
  assert.equal(normalize("Quand الله veut"), "quand allah veut");
});
t("un mot arabe écrit en arabe est accepté", () => {
  const ok: Array<[string, string]> = [["محمد", "Muhammad"], ["مُحَمَّد", "Muḥammad"], ["الله", "Allah"], ["ﷺ", "ﷺ"], ["صلى الله عليه وسلم", "ﷺ"], ["ﷺ", "sallallahu alayhi wa sallam"],
    ["الزكاة", "zakat"], ["الصلاة", "salat"], ["القرآن", "Coran"], ["البخاري", "Bukhari"], ["النبي", "Prophète"], ["رسول", "messager"], ["الجنة", "paradis"], ["الإيمان", "foi"]];
  for (const [i, a] of ok) assert.equal(sameAnswer(i, a), true, `${i} ≈ ${a}`);
  const no: Array<[string, string]> = [["محمد", "Allah"], ["زكاة", "salat"], ["نبي", "messager"], ["الله", "Coran"], ["bonjour", "Allah"]];
  for (const [i, a] of no) assert.equal(sameAnswer(i, a), false, `${i} ≠ ${a}`);
});
t("mode phonétique : 15 questions valides pour chaque hadith", () => {
  for (const h of HADITHS) {
    const qs = buildQuestions(h, HADITHS, "t", true);
    assert.equal(qs.length, 15, h.id);
    const clozes = qs.filter((q) => q.type === "cloze");
    assert.ok(clozes.length >= 2 && clozes.every((c) => c.type === "cloze" && c.answers.length > 0), h.id);
    assert.ok(clozes.some((c) => c.type === "cloze" && c.phonetic), h.id);
  }
});
t("clé phonétique tolérante", () => {
  assert.equal(phoneticKey("ʿabduhu"), phoneticKey("abdouh"));
  assert.equal(phoneticKey("Qāla"), phoneticKey("qal"));
  assert.notEqual(phoneticKey("rajulu"), phoneticKey("jannata"));
});
t("computeMastery sans révision = à apprendre", () => { assert.equal(computeMastery({ reviews: [], stage: 0 }), "learn"); });

console.log(`\n${ok} tests réussis`);
