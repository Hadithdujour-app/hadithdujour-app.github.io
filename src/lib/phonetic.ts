import type { Hadith } from "./types";
import { coreOf, squash, tokenize } from "./quiz";

/**
 * Mode « phonétique » : exercices sur la translittération (le son de l'arabe en lettres latines).
 * - hadiths avec translittération rédigée à la main : on l'utilise telle quelle ;
 * - les autres : translittération automatique à partir du texte arabe vocalisé (voir `transliterate`).
 *   Elle sert à s'entraîner à la prononciation ; elle n'est pas relue par une personne de science.
 */

const CONS: Record<string, string> = {
  ب: "b", ت: "t", ث: "th", ج: "j", ح: "ḥ", خ: "kh", د: "d", ذ: "dh", ر: "r", ز: "z", س: "s", ش: "sh", ص: "ṣ", ض: "ḍ", ط: "ṭ", ظ: "ẓ",
  ع: "ʿ", غ: "gh", ف: "f", ق: "q", ك: "k", ل: "l", م: "m", ن: "n", ه: "h",
};
const SUN = new Set("تثدذرزسشصضطظلن");
const FATHA = "َ", DAMMA = "ُ", KASRA = "ِ", SHADDA = "ّ", SUKUN = "ْ", DAGGER = "ٰ";
const TAN = { "ً": "an", "ٌ": "un", "ٍ": "in" } as Record<string, string>;
const HARAKAT = new Set([FATHA, DAMMA, KASRA, SUKUN, SHADDA, DAGGER, ...Object.keys(TAN)]);
const strip = (w: string) => w.replace(/[ً-ٰٟـ]/g, "");

function word(w0: string, last: boolean): string {
  const w = w0.replace(/([\u064B-\u0650])\u0651/g, "\u0651$1"); // shadda avant la voyelle
  const bare = strip(w).replace(/[ٱأإآ]/g, "ا");
  const SPECIAL: Record<string, string> = { الذي: "alladhī", التي: "allatī", الذين: "alladhīna", اللهم: "Allāhumma", الا: "illā", ذلك: "dhālika", ذالك: "dhālika" };
  if (SPECIAL[bare]) return SPECIAL[bare];
  if (bare === "الله") return "Allāh";
  if (bare === "لله") return "li-Llāh";
  if (bare === "بالله") return "bi-Llāh";
  const chars = [...w];
  let out = "";
  let i = 0;
  // préfixe (wa-, fa-, bi-, ka-) collé à l'article : on sépare
  const pre = bare.match(/^[وفبك](?=ال.)/);
  if (pre) {
    const ai = chars.findIndex((c) => c === "\u0627" || c === "\u0671");
    if (ai > 0 && ai <= 3) return `${word(chars.slice(0, ai).join(""), false)}-${word(chars.slice(ai).join(""), last).replace(/^a(?=[a-zḥṣḍṭẓ]+-)/, "")}`;
  }
  // article défini « ال » en début de mot
  if (/^[\u0627\u0671]\u0644/.test(bare) && bare.length > 3) {
    const li = chars.findIndex((c) => c === "ل");
    const rest = chars.slice(li + 1);
    let j = 0;
    while (j < rest.length && HARAKAT.has(rest[j]) && rest[j] !== SHADDA) j++;
    const next = rest[j];
    const sun = !!next && SUN.has(next);
    let tail = rest.slice(j);
    if (sun) { const si = tail.indexOf(SHADDA); if (si >= 0) tail = [...tail.slice(0, si), ...tail.slice(si + 1)]; }
    const t = word(tail.join(""), last);
    return sun ? `a${CONS[next] ?? ""}-${t}` : `al-${t}`;
  }
  // alif de liaison initial suivi d'une consonne sans voyelle : « ابْن » → ibn
  if (/^[\u0627\u0671][^\u064B-\u0652]\u0652/.test(w)) out += "i";
  while (i < chars.length) {
    const c = chars[i];
    const nxt = chars[i + 1];
    if (c === "ا" || c === "ٱ") { // alif : de liaison au début, voyelle longue ailleurs
      const silentAfterWaw = chars[i - 1] === "و" && chars.slice(i + 1).every((x) => HARAKAT.has(x)); // « قالوا » : alif muet
      if (i > 0 && !HARAKAT.has(chars[i - 1]) && c === "ا" && !silentAfterWaw && chars[i + 1] !== "\u064B") { out += "ā"; if (chars[i + 1] === FATHA) i++; }
      i++; continue;
    }
    if (c === "ء" || c === "أ" || c === "إ" || c === "ؤ" || c === "ئ" || c === "آ") {
      out += c === "آ" ? (i === 0 ? "ā" : "'ā") : i === 0 ? "" : "'";
      i++; continue;
    }
    if (c === "ى") { out += "ā"; i++; continue; }
    if (c === "ة") { out += HARAKAT.has(chars[i + 1] ?? "") && chars[i + 1] !== SUKUN ? "t" : last ? "h" : "t"; i++; continue; }
    if (c === DAGGER) { out += "ā"; i++; continue; }
    if (c === FATHA && i === 1 && (chars[0] === "و" || chars[0] === "ف") && chars[i + 1] === "ا" && CONS[chars[i + 2] ?? ""] && (chars[i + 3] === SUKUN || chars[i + 3] === SHADDA)) {
      out += "a-"; i += 2; continue; // « وَاحْتِسَابًا » → wa-ḥtisāban
    }
    if (c === FATHA) { out += chars[i + 1] === "ا" || chars[i + 1] === "ى" ? "ā" : "a"; i += chars[i + 1] === "ا" || chars[i + 1] === "ى" ? 2 : 1; continue; }
    if (c === KASRA) { const long = chars[i + 1] === "ي" && !HARAKAT.has(chars[i + 2] ?? "") ; out += long ? "ī" : "i"; i += long ? 2 : 1; continue; }
    if (c === DAMMA) { const long = chars[i + 1] === "و" && !HARAKAT.has(chars[i + 2] ?? ""); out += long ? "ū" : "u"; i += long ? 2 : 1; continue; }
    if (TAN[c]) { out += TAN[c]; i++; if (chars[i] === "ا") i++; continue; }
    if (c === SUKUN) { i++; continue; }
    if (c === SHADDA) { // doubler la consonne précédente
      const m = out.match(/(sh|th|kh|dh|gh|.)$/);
      if (m) out += m[1];
      i++; continue;
    }
    if (c === "و" || c === "ي") {
      const v = c === "و" ? "w" : "y";
      out += v; i++; continue;
    }
    if (CONS[c]) { out += CONS[c]; i++; continue; }
    void nxt;
    i++;
  }
  return out;
}

/** Translittération automatique d'un texte arabe vocalisé (voyelles brèves et longues, shadda, article « al- »). */
export function transliterate(ar: string): string {
  const ws = ar.replace(/[،؛؟.,;:!?«»()"]/g, " ").split(/\s+/).filter(Boolean);
  const out = ws.map((w, k) => word(w, k === ws.length - 1));
  const s = out.join(" ");
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/** Texte phonétique d'un hadith : rédigé à la main s'il existe, sinon automatique. */
export function phoneticText(h: Hadith): { text: string; auto: boolean } {
  const hand = squash(h.translit || "");
  if (hand) return { text: hand, auto: false };
  return { text: squash(transliterate(h.arabic)), auto: true };
}

const KEEP_SHORT = new Set(["wa", "fa", "li", "bi", "fī", "min", "ʿan", "ilā", "ʿalā", "lā", "mā", "man", "an", "in", "inna", "anna"]);

/** Mots à masquer : mots de 5 lettres ou plus, répartis dans le texte. */
export function phoneticBlanks(text: string): [string[], string[], string[]] {
  const tokens = tokenize(text);
  const idx: number[] = [];
  tokens.forEach((t, k) => {
    const c = coreOf(t);
    if (c.length >= 5 && !KEEP_SHORT.has(c.toLowerCase())) idx.push(k);
  });
  const spread = (a: number[], n: number) => (a.length <= n ? a : Array.from({ length: n }, (_, k) => a[Math.floor((k * a.length) / n)]));
  const half = Math.ceil(idx.length / 2);
  const w = (a: number[]) => a.map((k) => coreOf(tokens[k]));
  return [w(spread(idx.slice(0, half), 3)), w(spread(idx.slice(half), 3)), w(spread(idx, 5))];
}

/** Début en deux segments pour le jeu « remettre dans l'ordre ». */
export function phoneticOrder(text: string): [string, string] {
  const t = tokenize(text);
  const short = t.slice(0, Math.min(5, Math.max(3, Math.floor(t.length / 2)))).join(" ");
  const long = t.slice(0, Math.min(12, t.length)).join(" ");
  return [short, long === short ? t.join(" ") : long];
}

/** Clé de comparaison tolérante : sans accents, tirets, apostrophes, voyelles finales ni lettres doublées. */
export function phoneticKey(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[’‘`ʿʻʾʼ'\-]/g, "")
    .replace(/ou/g, "u")
    .replace(/[^a-z]/g, "")
    .replace(/(.)\1+/g, "$1")
    .replace(/[aiu]$/, "");
}
