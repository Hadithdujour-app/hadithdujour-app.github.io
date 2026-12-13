import type { Hadith, QChoice, QOrder, Question } from "./types";
import { buildQuestions, extractFr, makeCloze, rng, shuffle, shuffleDifferent, splitClauses, squash, wordPool } from "./quiz";

export type GameId = "cloze" | "puzzle" | "express" | "tf" | "recall" | "recite" | "match";

export const GAMES: Array<{ id: GameId; title: string; text: string; icon: string; minutes: string }> = [
  { id: "cloze", title: "Le mot manquant", text: "Retrouve les mots oubliés de tes hadiths.", icon: "eye", minutes: "2 min" },
  { id: "puzzle", title: "Le puzzle du hadith", text: "Remets les phrases dans l'ordre.", icon: "grid", minutes: "2 min" },
  { id: "express", title: "Le quiz express", text: "10 questions variées, à ton rythme.", icon: "sparkle", minutes: "3 min" },
  { id: "tf", title: "Vrai ou faux", text: "Vérifie ta compréhension en un éclair.", icon: "check", minutes: "2 min" },
  { id: "recall", title: "Le défi mémoire", text: "Retrouve le hadith à partir de son enseignement.", icon: "target", minutes: "2 min" },
  { id: "recite", title: "La récitation", text: "Restitue le texte sans regarder.", icon: "mic", minutes: "2 min" },
  { id: "match", title: "Le jeu des associations", text: "Associe chaque phrase à son enseignement.", icon: "repeat", minutes: "2 min" },
];

const cycle = <T,>(arr: T[], n: number): T[] => Array.from({ length: n }, (_, i) => arr[i % arr.length]);

export function buildGame(id: GameId, discovered: Hadith[], all: Hadith[], seed: string): Question[] {
  const r = rng(`${seed}|${id}`);
  const hs = shuffle(discovered, r);
  if (!hs.length) return [];
  const pool = (h: Hadith) => wordPool(all, h.id);

  switch (id) {
    case "cloze":
      return cycle(hs, Math.min(6, Math.max(3, hs.length * 2))).map((h, i) =>
        makeCloze(`g-cloze-${i}`, squash(h.french), h.quiz.blanks[i % 3 === 2 ? 1 : i % 3], "bank", r, pool(h), {
          prompt: `« ${h.title} » — complète le hadith.`,
          explanation: `Texte complet : « ${squash(h.french)} »`,
        }),
      );
    case "puzzle": {
      const out: QOrder[] = [];
      for (const [i, h] of cycle(hs, Math.min(4, Math.max(2, hs.length))).entries()) {
        const clauses = splitClauses(h.french);
        if (clauses.length < 2) continue;
        out.push({
          id: `g-puz-${i}`, type: "order", skill: "memoire",
          prompt: `Remets dans l'ordre les phrases du hadith « ${h.title} ».`,
          explanation: "", tokens: shuffleDifferent(clauses, r), solution: clauses,
        });
      }
      return out;
    }
    case "express": {
      const qs = hs.flatMap((h) => buildQuestions(h, all, `${seed}|x`)).filter((q) => q.type !== "free");
      return shuffle(qs, r).slice(0, 10);
    }
    case "tf": {
      const qs = hs.flatMap((h) => buildQuestions(h, all, `${seed}|t`).filter((q) => q.type === "tf"));
      return shuffle(qs, r).slice(0, 8);
    }
    case "recall":
      return cycle(hs, Math.min(6, Math.max(3, hs.length * 2))).map((h, i) => {
        const others = shuffle(all.filter((x) => x.id !== h.id), r).slice(0, 3).map((x) => extractFr(x));
        const options = shuffle([extractFr(h), ...others], r);
        return {
          id: `g-recall-${i}`, type: "recognition", skill: "memoire",
          prompt: "Quel hadith correspond à cet enseignement ?",
          context: h.quiz.gist, options, correct: options.indexOf(extractFr(h)),
          explanation: `C'est le hadith « ${h.title} » : « ${squash(h.french)} »`, retry: true,
        } satisfies QChoice;
      });
    default:
      return [];
  }
}

export interface Pair { id: string; left: string; right: string }
export function buildPairs(discovered: Hadith[], all: Hadith[], seed: string): Pair[] {
  const r = rng(`${seed}|pairs`);
  const chosen = shuffle(discovered, r).slice(0, 4);
  if (chosen.length < 3) {
    const extra = shuffle(all.filter((h) => !chosen.includes(h)), r).slice(0, 3 - chosen.length);
    chosen.push(...extra);
  }
  return chosen.map((h) => ({ id: h.id, left: extractFr(h, 8), right: h.quiz.gist }));
}
