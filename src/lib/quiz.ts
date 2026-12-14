import { phoneticBlanks, phoneticKey, phoneticOrder, phoneticText } from "./phonetic";
import type { Collection, Hadith, QChoice, QCloze, QFree, QOrder, Question, Skill } from "./types";

// ───────── utilitaires ─────────

/** Générateur pseudo-aléatoire déterministe (mulberry32) : mêmes questions pour un même jour/utilisateur. */
export function rng(seedStr: string): () => number {
  let h = 1779033703 ^ seedStr.length;
  for (let i = 0; i < seedStr.length; i++) {
    h = Math.imul(h ^ seedStr.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  let a = h >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffle<T>(arr: T[], r: () => number): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Mélange en garantissant que le résultat diffère de l'original quand c'est possible. */
export function shuffleDifferent<T>(arr: T[], r: () => number): T[] {
  if (arr.length < 2) return [...arr];
  for (let i = 0; i < 8; i++) {
    const s = shuffle(arr, r);
    if (s.some((v, k) => v !== arr[k])) return s;
  }
  return [...arr.slice(1), arr[0]];
}

const PUNCT_EDGE = /^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu;
export const tokenize = (text: string) => text.trim().split(/ +/).filter(Boolean);
export const coreOf = (token: string) => token.replace(PUNCT_EDGE, "");

/** « الله » (avec ou sans voyelles, shadda, alif wasla) = « Allah » : même mot pour la comparaison des réponses. */
const ALLAH_AR = /(?:[\u0627\u0671]\u0644{1,2}|\u0644\u0644)[\u0647\u0629]/gu;
const AR_MARKS = /[\u064B-\u065F\u0670\u0640\u06D6-\u06ED]/gu;

/** Formule de salutation sur le Prophète : ﷺ, « صلى الله عليه وسلم », « sallallahu alayhi wa sallam » → même mot. */
const SALAT_NABI = /ﷺ|صلعم|\u0635\u0644\u0649\s+(?:\u0627\u0644\u0644\u0647|allah)\s+\u0639\u0644\u064A\u0647\s+\u0648\u0633\u0644\u0645|salla\s*llahu\s+alayhi\s+wa\s+sallam/giu;

export function normalize(s: string): string {
  return s
    .replace(AR_MARKS, "")
    .replace(/\u0635\u0644\u0649\s+\u0627\u0644\u0644\u0647\s+\u0639\u0644\u064A\u0647\s+\u0648\u0633\u0644\u0645/gu, "ﷺ")
    .replace(SALAT_NABI, " saws ")
    .replace(ALLAH_AR, "allah")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[’‘`ʿʻʾʼ]/g, "'")
    .replace(/[^a-z0-9'\- ]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// ───────── mots arabes écrits en lettres arabes ─────────

const AR_LETTER = /[\u0621-\u064A\u0671]/u;
export const hasArabic = (s: string) => AR_LETTER.test(s);

const AR_MAP: Record<string, string> = {
  ب: "b", ت: "t", ث: "T", ج: "j", ح: "h", خ: "K", د: "d", ذ: "D", ر: "r", ز: "z", س: "s", ش: "S", ص: "s", ض: "d", ط: "t", ظ: "z",
  غ: "G", ف: "f", ق: "k", ك: "k", ل: "l", م: "m", ن: "n", ه: "h", ة: "t",
};

/** Squelette consonantique d'un mot arabe (sans voyelles brèves, sans « ال » initial). */
function arabicSkeleton(w: string): string {
  const clean = w.replace(AR_MARKS, "").replace(/^[\u0627\u0671]\u0644(?=.)/u, "");
  let out = "";
  for (const ch of clean) out += AR_MAP[ch] ?? "";
  return out.replace(/(.)\1+/g, "$1");
}

/** Même squelette pour une translittération latine (muhammad, zakat, bukhari, coran…). */
function latinSkeleton(w: string): string {
  return w
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/^al[-']/, "")
    .replace(/[^a-z]/g, "")
    .replace(/sh/g, "S").replace(/kh/g, "K").replace(/dh/g, "D").replace(/th/g, "T").replace(/gh/g, "G")
    .replace(/qu?/g, "k").replace(/c/g, "k").replace(/x/g, "ks").replace(/p/g, "b").replace(/v/g, "f").replace(/g/g, "j")
    .replace(/[aeiouywh]/g, (m) => (m === "h" ? "h" : ""))
    .replace(/(.)\1+/g, "$1");
}

/** Quelques équivalents français courants d'un mot arabe écrit en arabe. */
const AR_FR: Record<string, string> = {
  نبي: "prophete", رسول: "messager", صلاة: "priere", جنة: "paradis", ايمان: "foi", صبر: "patience", صيام: "jeune", حج: "pelerinage",
};

/** Une saisie est juste si elle égale la réponse, ou si c'est le même mot écrit en lettres arabes. */
export function sameAnswer(input: string, answer: string): boolean {
  const a = normalize(input), b = normalize(answer);
  if (a === b) return true;
  if (!hasArabic(input) || hasArabic(answer)) return false;
  const words = input.replace(AR_MARKS, "").split(/\s+/).filter(Boolean);
  const ans = answer.split(/\s+/).filter(Boolean);
  if (words.length !== ans.length) return false;
  return words.every((w, i) => {
    if (!hasArabic(w)) return normalize(w) === normalize(ans[i]);
    const bare = w.replace(/^[\u0627\u0671]\u0644(?=.)/u, "").replace(/[\u0623\u0625\u0622]/g, "ا");
    const fr = AR_FR[bare] ?? AR_FR[w];
    if (fr && normalize(ans[i]) === fr) return true;
    const sk = arabicSkeleton(w);
    return sk.length > 0 && sk === latinSkeleton(ans[i]);
  });
}

export const squash = (s: string) => s.replace(/ /g, " ").replace(/\s+/g, " ").trim();

export function extractFr(h: Hadith, words = 9): string {
  const t = tokenize(squash(h.french));
  return t.slice(0, words).join(" ") + (t.length > words ? "…" : "");
}

export const COLLECTIONS: Collection[] = [
  "Sahih Al-Bukhari",
  "Sahih Muslim",
  "Sunan Abu Dawud",
  "Jami' At-Tirmidhi",
  "Sunan An-Nasa'i",
  "Sunan Ibn Majah",
];

export const SKILL_LABEL: Record<Skill, string> = {
  sens: "Compréhension du sens",
  vocabulaire: "Vocabulaire du hadith",
  texte: "Mémorisation du texte",
  source: "Source et référence",
  application: "Mise en pratique",
  memoire: "Mémorisation d'ensemble",
};

// ───────── briques de questions ─────────

export function makeCloze(
  id: string,
  text: string,
  blanks: string[],
  mode: "bank" | "typed",
  r: () => number,
  distractorPool: string[],
  extra: Partial<QCloze> = {},
): QCloze {
  const tokens = tokenize(text);
  const used = new Set<number>();
  for (const w of blanks) {
    const i = tokens.findIndex((t, k) => !used.has(k) && coreOf(t).toLowerCase() === w.toLowerCase());
    if (i >= 0) used.add(i);
  }
  const sortedIdx = Array.from(used).sort((a, b) => a - b);
  const byIdx = new Map(sortedIdx.map((tokIdx, n) => [tokIdx, n]));
  const sortedAnswers = sortedIdx.map((k) => coreOf(tokens[k]));
  const finalParts: QCloze["parts"] = [];
  tokens.forEach((t, k) => {
    const sep = k > 0 ? " " : "";
    if (byIdx.has(k)) {
      const c = coreOf(t);
      const start = t.indexOf(c);
      finalParts.push(sep + t.slice(0, start), { blank: byIdx.get(k)! });
      const trail = t.slice(start + c.length);
      if (trail) finalParts.push(trail);
    } else finalParts.push(sep + t);
  });

  let bank: string[] | undefined;
  if (mode === "bank") {
    const lower = new Set(sortedAnswers.map((a) => a.toLowerCase()));
    const extras = shuffle(
      distractorPool.filter((w) => w.length >= 4 && !lower.has(w.toLowerCase())),
      r,
    ).slice(0, 3);
    bank = shuffle([...sortedAnswers, ...extras], r);
  }
  return {
    id,
    type: "cloze",
    skill: "texte",
    prompt: "Complète le hadith avec les mots manquants.",
    explanation: "Relis le hadith complet ci-dessous pour fixer ces mots.",
    parts: finalParts,
    answers: sortedAnswers,
    mode,
    bank,
    ...extra,
  };
}

export function makeOrder(id: string, phrase: string, r: () => number, extra: Partial<QOrder> = {}): QOrder {
  const solution = tokenize(squash(phrase));
  return {
    id,
    type: "order",
    skill: "texte",
    prompt: "Remets les mots dans le bon ordre.",
    explanation: "",
    tokens: shuffleDifferent(solution, r),
    solution,
    ...extra,
  };
}

export function wordPool(all: Hadith[], excludeId?: string): string[] {
  const set = new Set<string>();
  for (const h of all) {
    if (h.id === excludeId) continue;
    for (const t of tokenize(squash(h.french))) {
      const c = coreOf(t);
      if (c.length >= 4) set.add(c);
    }
  }
  return Array.from(set);
}

function choice(
  id: string,
  type: QChoice["type"],
  skill: Skill,
  prompt: string,
  correctText: string,
  wrong: string[],
  explanation: string,
  r: () => number,
  extra: Partial<QChoice> = {},
): QChoice {
  const options = shuffle([correctText, ...wrong], r);
  return { id, type, skill, prompt, options, correct: options.indexOf(correctText), explanation, retry: true, ...extra };
}

function mcqFrom(id: string, skill: Skill, m: { q: string; options: string[]; correct: number; why: string }, r: () => number) {
  const correctText = m.options[m.correct];
  return choice(id, "mcq", skill, m.q, correctText, m.options.filter((_, i) => i !== m.correct), m.why, r);
}

export function tfQuestion(id: string, tf: { statement: string; answer: boolean; why: string }, skill: Skill = "sens"): QChoice {
  return {
    id,
    type: "tf",
    skill,
    prompt: "Vrai ou faux ?",
    context: tf.statement,
    options: ["Vrai", "Faux"],
    correct: tf.answer ? 0 : 1,
    explanation: tf.why,
    retry: true,
  };
}

export function sourceQuestion(id: string, h: Hadith, r: () => number): QChoice {
  const own = new Set(h.references.map((x) => x.collection));
  const primary = h.references[0].collection;
  const wrong = shuffle(COLLECTIONS.filter((c) => !own.has(c)), r).slice(0, 3);
  const refs = h.references.map((x) => `${x.collection} n°${x.number}`).join(" ; ");
  return choice(
    id,
    "source",
    "source",
    "Quel recueil est la référence principale de ce hadith ?",
    primary,
    wrong,
    `Référence : ${refs}. Un même hadith peut figurer dans plusieurs recueils : c'est ici la référence principale qui est demandée.`,
    r,
  );
}

export function recognitionQuestion(id: string, h: Hadith, all: Hadith[], r: () => number): QChoice {
  const own = extractFr(h);
  const seen = new Set<string>([own]);
  const others: string[] = [];
  for (const x of shuffle(
    all.filter((y) => y.id !== h.id),
    r,
  )) {
    const e = extractFr(x);
    if (seen.has(e)) continue;
    seen.add(e);
    others.push(e);
    if (others.length === 3) break;
  }
  return choice(
    id,
    "recognition",
    "texte",
    "Lequel de ces extraits correspond à ton hadith du jour ?",
    extractFr(h),
    others,
    `Le début de ton hadith : « ${extractFr(h)} »`,
    r,
  );
}

// ───────── les 15 questions ─────────

/** Mots de la translittération des autres hadiths (pour les mauvais choix du mode phonétique). */
export function phoneticPool(all: Hadith[], excludeId?: string): string[] {
  const set = new Set<string>();
  for (const h of all) {
    if (h.id === excludeId) continue;
    for (const t of tokenize(phoneticText(h).text)) {
      const c = coreOf(t);
      if (c.length >= 4) set.add(c);
    }
  }
  return Array.from(set);
}

export function buildQuestions(h: Hadith, all: Hadith[], seed: string, phonetic = false): Question[] {
  const r = rng(`${seed}|${h.id}`);
  const q = h.quiz;
  let text = squash(h.french);
  let blanks = q.blanks;
  let order = q.order;
  let pool = wordPool(all, h.id);
  let ph = false;
  if (phonetic) {
    const p = phoneticText(h).text;
    const b = phoneticBlanks(p);
    if (p && b.every((x) => x.length > 0)) {
      text = p; blanks = b; order = phoneticOrder(p); pool = phoneticPool(all, h.id); ph = true;
    }
  }
  const phx: Partial<QCloze> = ph ? { phonetic: true } : {};
  const id = (n: number) => `${h.id}#${n}`;

  const list: Question[] = [
    // 1–5 · compréhension générale
    choice(id(1), "mcq", "sens", "Quel est le principal enseignement de ce hadith ?", q.gist, q.wrongGists, `L'enseignement principal : « ${q.gist} »`, r),
    tfQuestion(id(2), q.trueFalse[0]),
    mcqFrom(id(3), "sens", q.comprehension[0], r),
    choice(
      id(4),
      "definition",
      "vocabulaire",
      `Que signifie « ${q.vocab[0].term} » dans ce hadith ?`,
      q.vocab[0].definition,
      [...q.vocab[0].wrong],
      `« ${q.vocab[0].term} » : ${q.vocab[0].definition}.`,
      r,
    ),
    tfQuestion(id(5), q.trueFalse[1]),
    // 6–10 · mémorisation du texte et des mots importants
    makeCloze(id(6), text, blanks[0], "bank", r, pool, { ...phx, explanation: `Texte complet : « ${text} »` }),
    makeOrder(id(7), order[0], r, { explanation: `Phrase : « ${squash(order[0])} »` }),
    makeCloze(id(8), text, blanks[1], "bank", r, pool, { ...phx, explanation: `Texte complet : « ${text} »` }),
    sourceQuestion(id(9), h, r),
    recognitionQuestion(id(10), h, all, r),
    // 11–13 · approfondissement et application
    choice(id(11), "situation", "application", q.situation.text, q.situation.options[q.situation.correct], q.situation.options.filter((_, i) => i !== q.situation.correct), q.situation.why, r),
    mcqFrom(id(12), "application", q.comprehension[1], r),
    {
      id: id(13),
      type: "free",
      skill: "application",
      prompt: "Avec tes propres mots, quel est l'enseignement de ce hadith et comment l'appliquer aujourd'hui ?",
      explanation: "Compare avec la réponse proposée, puis dis honnêtement si tu as retrouvé l'idée essentielle.",
      modelAnswer: q.freeAnswer,
      keys: q.freeKeys,
    } satisfies QFree,
    // 14–15 · vérification globale
    makeCloze(id(14), text, blanks[2], "typed", r, pool, {
      ...phx,
      skill: "memoire",
      prompt: ph ? "Retrouve de mémoire les mots manquants (écris-les en phonétique ou en lettres arabes)." : "Retrouve de mémoire les mots manquants (écris-les).",
      explanation: `Texte complet : « ${text} »`,
    }),
    makeOrder(id(15), order[1], r, {
      skill: "memoire",
      prompt: "Reconstitue ce passage du hadith dans l'ordre.",
      explanation: `Passage : « ${squash(order[1])} »`,
    }),
  ];

  // Questions rédigées par un administrateur : elles remplacent la question à la même position.
  for (const c of h.customQuestions ?? []) {
    if (c.position >= 1 && c.position <= 15) list[c.position - 1] = { ...c.question, id: id(c.position) };
  }
  return list;
}

// ───────── vérifications ─────────

export function checkCloze(q: QCloze, inputs: string[]): boolean[] {
  return q.answers.map((a, i) => sameAnswer(inputs[i] ?? "", a) || (!!q.phonetic && !!(inputs[i] ?? "").trim() && phoneticKey(inputs[i] ?? "") === phoneticKey(a)));
}

export function checkOrder(q: QOrder, chosen: string[]): boolean {
  return chosen.length === q.solution.length && chosen.every((t, i) => t === q.solution[i]);
}

export function freeKeyHits(q: QFree, text: string): string[] {
  const n = normalize(text);
  return q.keys.filter((k) => n.includes(normalize(k)));
}

// ───────── pour les jeux et révisions ─────────

/** Découpe la traduction en segments pour le « puzzle du hadith ». */
export function splitClauses(french: string): string[] {
  const text = squash(french);
  const raw = text.split(/(?<=[,.;:!?»])\s+/).filter(Boolean);
  const merged: string[] = [];
  for (const part of raw) {
    if (merged.length && tokenize(part).length < 3) merged[merged.length - 1] += " " + part;
    else merged.push(part);
  }
  if (merged.length >= 2) return merged;
  const t = tokenize(text);
  const size = Math.max(2, Math.ceil(t.length / 3));
  const chunks: string[] = [];
  for (let i = 0; i < t.length; i += size) chunks.push(t.slice(i, i + size).join(" "));
  return chunks;
}

/** Choisit des mots à masquer, sans connaître les séries rédigées : pour la révision rapide. */
export function pickBlanks(h: Hadith, which: 0 | 1 | 2 = 2): string[] {
  return h.quiz.blanks[which];
}
