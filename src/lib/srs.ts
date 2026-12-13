import type { HadithProgress, Mastery, Quality, ReviewLog } from "./types";
import { addDays, diffDays } from "./dates";

/**
 * Répétition espacée de NOUR.
 *
 * Intervalles cibles depuis la découverte : J+1, J+4, J+7, J+14, J+30
 * (soit des écarts de 1, 3, 3, 7, 16 jours entre deux révisions).
 * Au-delà, révisions d'entretien : 30, puis 60 jours.
 * Adaptation selon le résultat :
 *   again (à revoir)  → retour à l'étape 0, révision dès le lendemain
 *   hard (difficile)  → on reste à l'étape, révision plus rapprochée (2 jours)
 *   good (bien)       → étape suivante
 *   easy (facile)     → on saute une étape
 */
export const GAPS = [1, 3, 3, 7, 16]; // écarts entre étapes 0→1→2→3→4→5
export const MAINTENANCE_GAPS = [30, 60];
export const MAX_STAGE = GAPS.length + MAINTENANCE_GAPS.length; // 7

export function gapForStage(stage: number): number {
  if (stage < GAPS.length) return GAPS[stage];
  return MAINTENANCE_GAPS[Math.min(stage - GAPS.length, MAINTENANCE_GAPS.length - 1)];
}

export function newProgress(hadithId: string, day: string): HadithProgress {
  return {
    hadithId,
    discoveredAt: day,
    learned: false,
    stage: 0,
    mastery: "learn",
    nextReview: addDays(day, GAPS[0]),
    lastReview: null,
    reviews: [],
    attempts: [],
  };
}

const isSuccess = (q: Quality) => q === "good" || q === "easy";

/**
 * Un hadith n'est « mémorisé » que si la mémoire a été éprouvée à plusieurs reprises,
 * sur des jours distincts, avec un intervalle atteint d'au moins 2 semaines et un dernier
 * rappel réussi. Un seul quiz, ou une simple lecture, ne suffit jamais.
 */
export function computeMastery(p: Pick<HadithProgress, "reviews" | "stage">): Mastery {
  const reviews = p.reviews;
  if (reviews.length === 0) return "learn";
  const last = reviews[reviews.length - 1];
  const successDays = new Set(reviews.filter((r) => isSuccess(r.quality)).map((r) => r.date));
  if (successDays.size >= 3 && p.stage >= 4 && isSuccess(last.quality)) return "memorized";
  return "progress";
}

export function applyReview(p: HadithProgress, log: ReviewLog): HadithProgress {
  // Révision « libre » (avant l'échéance) : une réussite ne fait pas avancer le calendrier,
  // mais une difficulté le rapproche aussitôt.
  if (!isDue(p, log.date) && (log.quality === "good" || log.quality === "easy")) {
    const reviews = [...p.reviews, log];
    const next = { ...p, reviews, lastReview: log.date };
    next.mastery = computeMastery(next);
    return next;
  }
  let stage = p.stage;
  let gap: number;
  switch (log.quality) {
    case "again":
      stage = 0;
      gap = 1;
      break;
    case "hard":
      gap = 2;
      break;
    case "good":
      stage = Math.min(stage + 1, MAX_STAGE);
      gap = gapForStage(stage);
      break;
    case "easy":
      stage = Math.min(stage + 2, MAX_STAGE);
      gap = Math.ceil(gapForStage(stage) * 1.5); // maîtrise parfaite : on espace davantage
      break;
  }
  const reviews = [...p.reviews, log];
  const next: HadithProgress = {
    ...p,
    stage,
    reviews,
    lastReview: log.date,
    nextReview: addDays(log.date, gap),
  };
  next.mastery = computeMastery(next);
  return next;
}

export function isDue(p: HadithProgress, day: string): boolean {
  return p.nextReview <= day;
}

export function daysOverdue(p: HadithProgress, day: string): number {
  return Math.max(0, diffDays(day, p.nextReview));
}

export const MASTERY_LABEL: Record<Mastery, string> = {
  learn: "À apprendre",
  progress: "En cours de mémorisation",
  memorized: "Mémorisé",
};
export const QUALITY_LABEL: Record<Quality, string> = {
  again: "À revoir",
  hard: "Difficile",
  good: "Bien",
  easy: "Facile",
};
