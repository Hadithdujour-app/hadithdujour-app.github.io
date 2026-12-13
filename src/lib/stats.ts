import type { HadithProgress, QuizResult, UserData } from "./types";
import { addDays, today } from "./dates";
import { isDue } from "./srs";

/** Jours consécutifs d'activité. Si aujourd'hui n'est pas encore fait, la série d'hier reste intacte. */
export function computeStreak(activity: Record<string, number>, day: string = today()): number {
  let cursor = activity[day] ? day : addDays(day, -1);
  let n = 0;
  while (activity[cursor]) {
    n++;
    cursor = addDays(cursor, -1);
  }
  return n;
}

export function bestStreak(activity: Record<string, number>): number {
  const days = Object.keys(activity).filter((d) => activity[d] > 0).sort();
  let best = 0, run = 0, prev = "";
  for (const d of days) {
    run = prev && addDays(prev, 1) === d ? run + 1 : 1;
    best = Math.max(best, run);
    prev = d;
  }
  return best;
}

export function dueList(progress: Record<string, HadithProgress>, day: string = today()): HadithProgress[] {
  return Object.values(progress)
    .filter((p) => isDue(p, day))
    .sort((a, b) => a.nextReview.localeCompare(b.nextReview));
}

export function summary(d: UserData, day: string = today()) {
  const ps = Object.values(d.progress);
  const quizQuestions = d.results.reduce((s, r) => s + r.total, 0);
  const quizCorrect = d.results.reduce((s, r) => s + r.correct, 0);
  return {
    discovered: ps.length,
    memorized: ps.filter((p) => p.mastery === "memorized").length,
    inProgress: ps.filter((p) => p.mastery === "progress").length,
    toLearn: ps.filter((p) => p.mastery === "learn").length,
    due: dueList(d.progress, day).length,
    questions: quizQuestions,
    correct: quizCorrect,
    pct: quizQuestions ? Math.round((quizCorrect / quizQuestions) * 100) : 0,
    streak: computeStreak(d.activity, day),
    best: bestStreak(d.activity),
    activityToday: d.activity[day] ?? 0,
  };
}

/** Taux de réussite aux quiz d'un hadith (≠ mémorisation) */
export function quizRate(p: HadithProgress): number | null {
  const t = p.attempts.reduce((s, a) => s + a.total, 0);
  if (!t) return null;
  return Math.round((p.attempts.reduce((s, a) => s + a.correct, 0) / t) * 100);
}

/** Taux de rappel réussi lors des révisions (indicateur de mémorisation) */
export function recallRate(p: HadithProgress): number | null {
  if (!p.reviews.length) return null;
  const ok = p.reviews.filter((r) => r.quality === "good" || r.quality === "easy").length;
  return Math.round((ok / p.reviews.length) * 100);
}

/** Série pour la courbe : % de réussite par jour sur N jours (null s'il n'y a rien ce jour-là). */
export function dailySeries(results: QuizResult[], days = 30, day: string = today()) {
  const out: Array<{ day: string; pct: number | null; count: number }> = [];
  for (let i = days - 1; i >= 0; i--) {
    const d = addDays(day, -i);
    const rs = results.filter((r) => r.date === d);
    const total = rs.reduce((s, r) => s + r.total, 0);
    const ok = rs.reduce((s, r) => s + r.correct, 0);
    out.push({ day: d, pct: total ? Math.round((ok / total) * 100) : null, count: total });
  }
  return out;
}
