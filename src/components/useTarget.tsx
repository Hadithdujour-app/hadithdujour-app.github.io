"use client";
import { useSearchParams } from "next/navigation";
import { useNour } from "@/lib/store";

/**
 * Hadith visé par la page : ?id=… s'il a déjà été découvert (ou s'il est le hadith du jour),
 * sinon le hadith du jour. On évite ainsi de dévoiler à l'avance les hadiths à venir.
 */
export function useTarget() {
  const sp = useSearchParams();
  const { todayHadith, getHadith, data } = useNour();
  const id = sp.get("id");
  const wanted = id ? getHadith(id) : undefined;
  if (wanted && (data.progress[wanted.id] || wanted.id === todayHadith?.id)) return { hadith: wanted, isToday: wanted.id === todayHadith?.id };
  return { hadith: todayHadith, isToday: true };
}
