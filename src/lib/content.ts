import { HADITHS } from "@/content/hadiths";
import { DAILY_ITEMS } from "@/content/daily";
import type { DailyItem, Hadith } from "./types";
import { supabase } from "./supabase";
import { dayIndex, today } from "./dates";

export interface Content {
  hadiths: Hadith[];
  daily: DailyItem[];
  source: "bundled" | "database";
}

/**
 * Contenu religieux : lu dans Supabase (uniquement les contenus « publiés » — la base le garantit
 * par RLS) ; si Supabase n'est pas configuré ou ne contient encore rien, on utilise le petit
 * ensemble de départ embarqué dans l'application.
 */
export async function loadContent(): Promise<Content> {
  const bundled: Content = { hadiths: HADITHS, daily: DAILY_ITEMS, source: "bundled" };
  if (!supabase) return bundled;
  try {
    const day = today();
    const { data, error } = await supabase
      .from("hadiths")
      .select("*, hadith_references(collection, number, note, position), questions(position, payload)")
      .eq("status", "published")
      .or(`publish_date.is.null,publish_date.lte.${day}`)
      .order("publish_date", { ascending: true, nullsFirst: true });
    if (error) throw error;
    if (!data || data.length === 0) return bundled;
    const hadiths: Hadith[] = data.map((r: any) => ({
      id: r.id,
      title: r.title,
      themes: r.themes ?? [],
      narrator: r.narrator,
      intro: r.intro,
      arabic: r.arabic,
      extractAr: r.extract_ar,
      translit: r.translit,
      french: r.french,
      references: (r.hadith_references ?? [])
        .sort((a: any, b: any) => a.position - b.position)
        .map((x: any) => ({ collection: x.collection, number: x.number, note: x.note ?? undefined })),
      grade: r.grade,
      gradeNote: r.grade_note,
      explanation: r.explanation,
      lesson: r.lesson,
      example: r.example,
      reflection: r.reflection,
      quiz: r.quiz,
      status: r.status,
      publishDate: r.publish_date,
      customQuestions: (r.questions ?? []).map((q: any) => ({ position: q.position, question: q.payload })),
    }));
    let daily = DAILY_ITEMS;
    const d = await supabase.from("daily_items").select("*").eq("status", "published");
    if (!d.error && d.data && d.data.length) {
      daily = d.data.map((x: any) => ({
        id: x.id,
        kind: x.kind,
        title: x.title,
        arabic: x.arabic ?? undefined,
        french: x.french,
        source: x.source ?? undefined,
        note: x.note ?? undefined,
      }));
    }
    return { hadiths, daily, source: "database" };
  } catch (e) {
    console.warn("[NOUR] Contenu distant indisponible, contenu embarqué utilisé.", e);
    return bundled;
  }
}

/** Hadith du jour : celui programmé à cette date, sinon rotation régulière sur le contenu publié. */
export function hadithOfDay(hadiths: Hadith[], day: string = today()): Hadith | null {
  if (!hadiths.length) return null;
  const scheduled = hadiths.find((h) => h.publishDate === day);
  if (scheduled) return scheduled;
  const rotating = hadiths.filter((h) => !h.publishDate);
  const list = rotating.length ? rotating : hadiths;
  return list[((dayIndex(day) % list.length) + list.length) % list.length];
}
