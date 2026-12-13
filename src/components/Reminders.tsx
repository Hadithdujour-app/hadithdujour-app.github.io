"use client";
import { useEffect } from "react";
import { useNour } from "@/lib/store";
import { notificationsSupported, registerSW, showLocal } from "@/lib/notify";

const MILESTONES = [3, 7, 14, 21, 30, 60, 100];

/**
 * Rappels locaux : tant que Hadith du jour est ouvert (onglet ou application installée), une notification douce
 * est affichée à l'heure choisie. Les rappels « application fermée » nécessitent le Web Push (voir README).
 */
export function Reminders() {
  const { ready, data, todayHadith, day, due, streak } = useNour();
  const s = data.settings;

  useEffect(() => {
    if (!ready || !notificationsSupported() || Notification.permission !== "granted") return;
    void registerSW();
    const check = () => {
      const now = new Date();
      const hhmm = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
      if (hhmm < s.reminderTime) return;
      const once = (k: string, fn: () => void) => {
        const key = `nour:notified:${day}:${k}`;
        if (localStorage.getItem(key)) return;
        localStorage.setItem(key, "1");
        fn();
      };
      if (s.remindDaily && todayHadith && !data.progress[todayHadith.id])
        once("daily", () => showLocal("Ton hadith du jour est disponible", "Un petit moment de lumière t'attend."));
      if (s.remindReviews && due.length > 0)
        once("review", () => showLocal("Quelques révisions t'attendent", `${due.length} hadith${due.length > 1 ? "s" : ""} à revoir, à ton rythme.`));
      if (s.remindEncourage && MILESTONES.includes(streak) && (data.activity[day] ?? 0) > 0)
        once("streak", () => showLocal("Qu'Allah bénisse ta constance", `${streak} jours consécutifs d'apprentissage. Continue, à ton rythme.`));
    };
    check();
    const i = setInterval(check, 30_000);
    return () => clearInterval(i);
  }, [ready, s.reminderTime, s.remindDaily, s.remindReviews, s.remindEncourage, todayHadith, due.length, streak, day, data.progress, data.activity]);

  return null;
}
