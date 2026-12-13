import type { Hadith } from "./types";
import { buildQuestions, coreOf, makeCloze, rng, squash, tokenize } from "./quiz";

/** Contrôles de cohérence d'un hadith (et de son kit de questions). Retourne la liste des problèmes. */
export function validateHadith(h: Hadith, all: Hadith[] = [h]): string[] {
  const errs: string[] = [];
  for (const f of ["id", "title", "arabic", "translit", "french", "explanation", "lesson", "example", "reflection", "narrator", "intro", "extractAr"] as const)
    if (!h[f] || !String(h[f]).trim()) errs.push(`Champ vide : ${f}`);
  if (!h.references?.length) errs.push("Aucune référence : un hadith sans source ne peut pas être publié.");
  for (const r of h.references ?? []) if (!r.number?.trim()) errs.push(`Référence sans numéro (${r.collection})`);
  if (h.extractAr && h.arabic && !h.arabic.includes(h.extractAr.slice(0, 8))) errs.push("L'extrait arabe ne figure pas dans le texte arabe.");
  const q = h.quiz;
  if (!q) return [...errs, "Kit de questions manquant."];
  const fr = squash(h.french);
  const toks = tokenize(fr).map((t) => coreOf(t).toLowerCase());
  (q.blanks ?? []).forEach((set, i) => {
    const used = new Set<number>();
    for (const w of set) {
      const k = toks.findIndex((t, j) => !used.has(j) && t === w.toLowerCase());
      if (k < 0) errs.push(`Mot à masquer introuvable dans la traduction : « ${w} » (série ${i + 1})`);
      else used.add(k);
    }
  });
  if (!q.blanks || q.blanks.length !== 3) errs.push("Il faut exactement 3 séries de mots à masquer.");
  (q.order ?? []).forEach((o, i) => {
    if (!fr.includes(squash(o))) errs.push(`Le segment d'ordre ${i + 1} n'est pas un extrait exact de la traduction.`);
  });
  if (!q.order || q.order.length !== 2) errs.push("Il faut exactement 2 segments à remettre dans l'ordre.");
  if (!q.gist || (q.wrongGists ?? []).length !== 3) errs.push("Enseignement principal : 1 bonne formulation + 3 fausses.");
  if ((q.vocab ?? []).length !== 2) errs.push("Il faut 2 définitions de vocabulaire.");
  (q.vocab ?? []).forEach((v) => {
    if (!fr.toLowerCase().includes(v.term.toLowerCase())) errs.push(`Terme de vocabulaire « ${v.term} » absent de la traduction.`);
  });
  if ((q.trueFalse ?? []).length !== 2) errs.push("Il faut 2 affirmations vrai/faux.");
  if ((q.comprehension ?? []).length !== 2) errs.push("Il faut 2 questions de compréhension.");
  (q.comprehension ?? []).forEach((m) => {
    if (m.correct < 0 || m.correct >= m.options.length) errs.push("Index de bonne réponse invalide (compréhension).");
  });
  if (!q.situation || q.situation.correct < 0 || q.situation.correct > 2) errs.push("Mise en situation invalide.");
  if (errs.length === 0) {
    try {
      const qs = buildQuestions(h, all.length ? all : [h], "validation");
      if (qs.length !== 15) errs.push(`${qs.length} questions générées au lieu de 15.`);
      (q.blanks ?? []).forEach((set, i) => {
        const c = makeCloze("v", h.french, set, "typed", rng("v"), []);
        if (c.answers.length !== set.length) errs.push(`Série de trous ${i + 1} incomplète.`);
      });
    } catch (e) {
      errs.push("Génération des questions impossible : " + (e as Error).message);
    }
  }
  return errs;
}
