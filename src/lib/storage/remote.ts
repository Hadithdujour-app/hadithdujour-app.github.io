import type { SupabaseClient } from "@supabase/supabase-js";
import {
  DEFAULT_SETTINGS,
  emptyUserData,
  type Favorite,
  type HadithProgress,
  type QuizResult,
  type ReviewLog,
  type UserData,
} from "../types";

/** Charge toutes les données de l'utilisateur connecté (les politiques RLS garantissent l'isolation). */
export async function loadRemote(sb: SupabaseClient, uid: string): Promise<UserData> {
  const [profile, hadiths, logs, results, favs, act] = await Promise.all([
    sb.from("profiles").select("display_name, settings").eq("id", uid).maybeSingle(),
    sb.from("user_hadiths").select("*").eq("user_id", uid),
    sb.from("review_logs").select("*").eq("user_id", uid).order("reviewed_at"),
    sb.from("quiz_results").select("*, quiz_answers(question_id, skill, correct)").eq("user_id", uid).order("taken_at"),
    sb.from("favorites").select("*").eq("user_id", uid),
    sb.from("daily_activity").select("*").eq("user_id", uid),
  ]);
  for (const r of [profile, hadiths, logs, results, favs, act]) if (r.error) throw r.error;

  const data = emptyUserData();
  data.settings = {
    ...DEFAULT_SETTINGS,
    ...((profile.data?.settings as object) ?? {}),
    displayName: profile.data?.display_name ?? "",
  };
  const byHadith: Record<string, ReviewLog[]> = {};
  for (const l of logs.data ?? []) {
    (byHadith[l.hadith_id] ??= []).push({
      date: l.reviewed_on,
      at: l.reviewed_at,
      mode: l.mode,
      quality: l.quality,
      score: l.score ?? undefined,
    });
  }
  for (const r of hadiths.data ?? []) {
    data.progress[r.hadith_id] = {
      hadithId: r.hadith_id,
      discoveredAt: r.discovered_at,
      learned: r.learned,
      stage: r.stage,
      mastery: r.mastery,
      nextReview: r.next_review,
      lastReview: r.last_review,
      attempts: r.attempts ?? [],
      reviews: byHadith[r.hadith_id] ?? [],
    } satisfies HadithProgress;
  }
  data.results = (results.data ?? []).map(
    (r): QuizResult => ({
      id: r.id,
      date: r.taken_on,
      at: r.taken_at,
      kind: r.kind,
      game: r.game ?? undefined,
      hadithId: r.hadith_id ?? undefined,
      correct: r.correct,
      total: r.total,
      skills: r.skills ?? undefined,
      answers: (r.quiz_answers ?? []).map((a: { question_id: string; skill: string; correct: boolean }) => ({
        qid: a.question_id,
        skill: a.skill,
        ok: a.correct,
      })),
    }),
  );
  data.favorites = (favs.data ?? []).map(
    (f): Favorite => ({ itemType: f.item_type, itemId: f.item_id, createdAt: f.created_at }),
  );
  for (const a of act.data ?? []) data.activity[a.day] = a.count;
  return data;
}

/**
 * Écrit uniquement ce qui a changé depuis le dernier instantané enregistré avec succès.
 * Si une étape échoue, l'exception remonte et l'instantané n'avance pas : tout sera réessayé.
 */
export async function saveRemote(sb: SupabaseClient, uid: string, next: UserData, prev: UserData): Promise<void> {
  const fail = (e: { message: string } | null) => {
    if (e) throw new Error(e.message);
  };

  if (JSON.stringify(next.settings) !== JSON.stringify(prev.settings)) {
    const { displayName, ...rest } = next.settings;
    const { error } = await sb
      .from("profiles")
      .upsert({ id: uid, display_name: displayName, settings: rest, updated_at: new Date().toISOString() });
    fail(error);
  }

  const changed = Object.values(next.progress).filter(
    (p) => JSON.stringify({ ...p, reviews: 0 }) !== JSON.stringify({ ...prev.progress[p.hadithId], reviews: 0 }),
  );
  if (changed.length) {
    const { error } = await sb.from("user_hadiths").upsert(
      changed.map((p) => ({
        user_id: uid,
        hadith_id: p.hadithId,
        discovered_at: p.discoveredAt,
        learned: p.learned,
        stage: p.stage,
        mastery: p.mastery,
        next_review: p.nextReview,
        last_review: p.lastReview,
        attempts: p.attempts,
        updated_at: new Date().toISOString(),
      })),
    );
    fail(error);
  }

  const newLogs: Array<Record<string, unknown>> = [];
  for (const p of Object.values(next.progress)) {
    const known = new Set((prev.progress[p.hadithId]?.reviews ?? []).map((r) => r.at));
    for (const r of p.reviews)
      if (!known.has(r.at))
        newLogs.push({
          user_id: uid,
          hadith_id: p.hadithId,
          reviewed_on: r.date,
          reviewed_at: r.at,
          mode: r.mode,
          quality: r.quality,
          score: r.score ?? null,
        });
  }
  if (newLogs.length) {
    const { error } = await sb.from("review_logs").upsert(newLogs, { onConflict: "user_id,hadith_id,reviewed_at" });
    fail(error);
  }

  const knownResults = new Set(prev.results.map((r) => r.id));
  const newResults = next.results.filter((r) => !knownResults.has(r.id));
  if (newResults.length) {
    const { error } = await sb.from("quiz_results").upsert(
      newResults.map((r) => ({
        id: r.id,
        user_id: uid,
        taken_on: r.date,
        taken_at: r.at,
        kind: r.kind,
        game: r.game ?? null,
        hadith_id: r.hadithId ?? null,
        correct: r.correct,
        total: r.total,
        skills: r.skills ?? null,
      })),
    );
    fail(error);
    const answers = newResults.flatMap((r) =>
      (r.answers ?? []).map((a) => ({ result_id: r.id, user_id: uid, question_id: a.qid, skill: a.skill, correct: a.ok })),
    );
    if (answers.length) {
      const { error: e2 } = await sb.from("quiz_answers").insert(answers);
      fail(e2);
    }
  }

  const k = (f: Favorite) => `${f.itemType}:${f.itemId}`;
  const prevFav = new Set(prev.favorites.map(k));
  const nextFav = new Set(next.favorites.map(k));
  const added = next.favorites.filter((f) => !prevFav.has(k(f)));
  const removed = prev.favorites.filter((f) => !nextFav.has(k(f)));
  if (added.length) {
    const { error } = await sb
      .from("favorites")
      .upsert(added.map((f) => ({ user_id: uid, item_type: f.itemType, item_id: f.itemId, created_at: f.createdAt })));
    fail(error);
  }
  for (const f of removed) {
    const { error } = await sb.from("favorites").delete().eq("user_id", uid).eq("item_type", f.itemType).eq("item_id", f.itemId);
    fail(error);
  }

  const days = Object.entries(next.activity).filter(([d, c]) => prev.activity[d] !== c);
  if (days.length) {
    const { error } = await sb.from("daily_activity").upsert(days.map(([day, count]) => ({ user_id: uid, day, count })));
    fail(error);
  }
}
