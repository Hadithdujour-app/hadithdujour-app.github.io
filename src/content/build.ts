import type { Collection, Hadith, Vocab } from "@/lib/types";
import { coreOf, splitClauses, squash, tokenize } from "@/lib/quiz";
import { SOURCE_TEXTS } from "./arabic.gen";
import { HE_OVERRIDES } from "./he.gen";

/**
 * Format compact de rédaction d'un hadith.
 * Le texte arabe, le degré et la numérotation viennent du recueil ouvert (arabic.gen.ts, généré par
 * scripts/extract-sources.ts) : ils ne sont jamais saisis à la main. Tout le reste (traduction, explication, questions)
 * est une rédaction à relire par une personne compétente (voir docs/CONTENU.md).
 */
export interface Spec {
  /** titre */
  t: string;
  /** thèmes */
  th: string[];
  /** transmetteur (Compagnon) */
  nr: string;
  /** accroche */
  in: string;
  /** traduction française */
  fr: string;
  /** explication (commentaire pédagogique) */
  ex: string;
  /** leçon à retenir */
  le: string;
  /** exemple concret */
  eg: string;
  /** réflexion personnelle */
  re: string;
  /** enseignement principal + 3 formulations fausses */
  g: string;
  w: [string, string, string];
  /** vocabulaire : [terme tel qu'écrit dans la traduction, définition, faux 1, faux 2] ×2 */
  v: [[string, string, string, string], [string, string, string, string]];
  /** vrai/faux : [affirmation, vrai ?, pourquoi] ×2 */
  tf: [[string, boolean, string], [string, boolean, string]];
  /** compréhension : [question, bonne réponse, faux 1, faux 2, pourquoi] ×2 */
  c: [[string, string, string, string, string], [string, string, string, string, string]];
  /** mise en situation : [texte, bonne réponse, faux 1, faux 2, pourquoi] */
  s: [string, string, string, string, string];
  /** mots-clés de la reformulation libre */
  k: [string, string];
  /** note sur la référence (variantes, autres recueils) */
  rn?: string;
  /** note sur le degré, ajoutée à celle du recueil */
  gn?: string;
}

const COLL: Record<string, Collection> = { b: "Sahih Al-Bukhari", t: "Jami' At-Tirmidhi", d: "Sunan Abu Dawud" };
const STOP = new Set(["alors", "aussi", "avec", "cette", "celui", "ceux", "comme", "dans", "donc", "elle", "elles", "leur", "leurs", "mais", "même", "ni", "nous", "pour", "plus", "sans", "sont", "tous", "tout", "vous", "être", "avoir", "était", "sera", "qu'il", "ainsi", "entre", "chaque", "quand", "lorsque", "parmi", "contre", "après", "avant", "depuis", "jusqu'à", "cela", "ceci", "dont"]);

function candidates(tokens: string[], min: number): number[] {
  const seen = new Set<string>();
  const out: number[] = [];
  tokens.forEach((t, i) => {
    const c = coreOf(t).toLowerCase();
    if (c.length < min || /['’\-]/.test(c) || STOP.has(c) || seen.has(c)) return;
    seen.add(c);
    out.push(i);
  });
  return out;
}
function spread(pool: number[], n: number): number[] {
  if (pool.length <= n) return pool;
  return Array.from({ length: n }, (_, k) => pool[Math.floor(((k + 0.5) * pool.length) / n)]);
}

/** Séries de mots à masquer, dérivées de la traduction. */
export function autoBlanks(french: string): [string[], string[], string[]] {
  const tokens = tokenize(squash(french));
  let cand = candidates(tokens, 5);
  if (cand.length < 7) cand = candidates(tokens, 4);
  const half = Math.ceil(cand.length / 2);
  const words = (idx: number[]) => idx.map((i) => coreOf(tokens[i]));
  const a = spread(cand.slice(0, half), 3);
  const b = spread(cand.slice(half), 3);
  const c = spread(cand, 5);
  return [words(a), words(b), words(c)];
}

/** Deux segments consécutifs de la traduction à remettre dans l'ordre : court puis long. */
export function autoOrder(french: string): [string, string] {
  const text = squash(french);
  const tokens = tokenize(text);
  const clauses = splitClauses(text).map(squash);
  const len = (s: string) => tokenize(s).length;
  let short = clauses.find((c) => len(c) >= 4 && len(c) <= 8);
  if (!short) short = tokens.slice(0, Math.min(6, Math.max(4, Math.floor(tokens.length / 2)))).join(" ");
  let long = clauses.filter((c) => c !== short && len(c) >= 6 && len(c) <= 18).sort((x, y) => len(y) - len(x))[0];
  if (!long) long = tokens.slice(0, Math.min(14, tokens.length)).join(" ");
  if (long === short) long = tokens.join(" ");
  return [short, long];
}

export function h(key: string, spec: Spec): Hadith {
  const ov = HE_OVERRIDES[key];
  const s: Spec = ov ? { ...spec, nr: ov.nr, fr: ov.fr, ex: ov.ex, le: ov.le, ...(ov.v ? { v: ov.v } : {}) } : spec;
  const [c, n] = key.split(":");
  const src = SOURCE_TEXTS[key];
  if (!src) throw new Error(`Texte source absent pour ${key} : lancer scripts/extract-sources.ts`);
  const arabic = src.ar;
  const words = arabic.split(" ");
  const vocab = s.v.map(([term, definition, w1, w2]) => ({ term, definition, wrong: [w1, w2] }) as Vocab) as [Vocab, Vocab];
  // Une explication trop brève (« Texte. ») est remplacée par un rappel de la leçon : l'élève doit toujours apprendre quelque chose.
  const why = (w: string) => (w.trim().length < 28 ? `${w.trim().replace(/\.$/, "")}. À retenir : ${s.le}` : w);
  const mcq = (m: [string, string, string, string, string]) => ({ q: m[0], options: [m[1], m[2], m[3]], correct: 0, why: why(m[4]) });
  return {
    id: `${c}-${n}`,
    title: s.t,
    themes: s.th,
    narrator: s.nr,
    intro: s.in,
    arabic,
    extractAr: words.slice(0, Math.min(5, words.length)).join(" "),
    translit: "",
    french: s.fr,
    references: [{ collection: COLL[c], number: n, ...(s.rn ? { note: s.rn } : {}) }],
    grade: src.grade,
    gradeNote: src.gradeNote + (s.gn ? " " + s.gn : ""),
    explanation: ov ? s.ex + " (Commentaire de l'Encyclopédie du Hadith : ce paragraphe n'est pas une parole du Prophète ﷺ.)" : s.ex + " (Commentaire pédagogique : ce paragraphe n'est pas une parole du Prophète ﷺ.)",
    lesson: s.le,
    example: s.eg,
    reflection: s.re,
    status: "pending",
    quiz: {
      gist: s.g,
      wrongGists: s.w,
      vocab,
      trueFalse: s.tf.map(([statement, answer, w]) => ({ statement, answer, why: why(w) })) as Hadith["quiz"]["trueFalse"],
      comprehension: [mcq(s.c[0]), mcq(s.c[1])],
      situation: { text: s.s[0], options: [s.s[1], s.s[2], s.s[3]], correct: 0, why: why(s.s[4]) },
      blanks: autoBlanks(s.fr),
      order: autoOrder(s.fr),
      freeAnswer: s.le,
      freeKeys: s.k,
    },
  };
}
