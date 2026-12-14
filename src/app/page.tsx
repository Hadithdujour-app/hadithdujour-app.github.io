"use client";

import { Glossed } from "@/components/Glossed";
import { quoted } from "@/components/HadithView";
import Link from "next/link";
import { useNour } from "@/lib/store";
import { frenchDate, dayIndex } from "@/lib/dates";
import { Icon } from "@/components/Icon";
import { Ornament } from "@/components/Ornament";
import { StatCard } from "@/components/ui";
import { dailyFor } from "@/content/daily";
import type { DailyItem } from "@/lib/types";
import { ExtraCard, favType } from "@/components/ExtraCard";

export default function Home() {
  const { day, data, todayHadith: h, stats, due, user, toggleFavorite, isFavorite, startChallenge, daily } = useNour();
  const name = data.settings.displayName || user?.email?.split("@")[0] || "";
  const prog = h ? data.progress[h.id] : undefined;
  const quizDone = h ? data.results.some((r) => r.kind === "daily" && r.hadithId === h.id && r.date === day) : false;
  const idx = dayIndex(day);
  const pick = (k: DailyItem["kind"]) => {
    const list = daily.filter((i) => i.kind === k);
    return list.length ? list[idx % list.length] : undefined;
  };
  void dailyFor;
  const extras = (["verse", "dua", "action", "teaching"] as const).map(pick).filter(Boolean) as DailyItem[];
  const goal = data.settings.dailyGoal;
  const goalPct = Math.min(100, Math.round((stats.activityToday / goal) * 100));

  const welcome =
    stats.discovered === 0
      ? "Bienvenue dans Hadith du jour. Un hadith par jour, à ton rythme."
      : stats.streak >= 2
        ? `Qu'Allah bénisse ta constance : ${stats.streak} jours d'apprentissage d'affilée.`
        : "Heureux de te retrouver. Chaque jour est un nouveau départ.";

  const cta = !h
    ? null
    : !prog
      ? { href: "/hadith", label: "Découvrir le hadith du jour" }
      : !quizDone
        ? { href: "/questions", label: "Passer aux questions" }
        : { href: "/hadith", label: "Relire le hadith du jour" };

  return (
    <div className="space-y-8">
      <section className="animate-rise">
        <p className="text-sm capitalize text-muted">{frenchDate(day)}</p>
        <h1 className="h-display mt-1 text-[2rem] leading-tight md:text-4xl">
          Assalamu alaykum{name ? `, ${name}` : ""}
        </h1>
        <p className="mt-1.5 text-[15px] text-muted">{welcome}</p>
      </section>

      {h && (
        <section aria-labelledby="rappel" className="animate-rise" style={{ animationDelay: ".08s" }}>
          <div className="card relative overflow-hidden px-6 pb-8 pt-9 text-center md:px-10">
            <div className="pattern pointer-events-none absolute inset-0 opacity-80" aria-hidden="true" />
            <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-primary/0 via-gold/70 to-primary/0" aria-hidden="true" />
            <div className="relative">
              <p id="rappel" className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Ton rappel du jour</p>
              <h2 className="h-display mt-3 text-[1.7rem] leading-snug md:text-3xl">{h.title}</h2>
              <p lang="ar" dir="rtl" className={`arabic my-4 text-center text-primary ${h.arabic.length > 120 ? "text-[1.5rem]" : "text-[1.9rem] md:text-4xl"}`} style={{ lineHeight: 2 }}>
                {h.arabic}
              </p>
              <Ornament className="mb-4" />
              <Glossed text={quoted(h.french)} className="mx-auto max-w-md font-display text-[1.2rem] leading-snug text-ink" />
              <p className="mx-auto mt-3 max-w-md text-sm text-muted">{h.narrator} · {h.references[0].collection}, n° {h.references[0].number}</p>
              {cta && (
                <Link href={cta.href} className="btn btn-primary mt-6 px-7 py-3.5 text-base">
                  {cta.label} <Icon name="arrow" className="h-4 w-4" />
                </Link>
              )}
              {prog && (
                <p className="mt-4 flex items-center justify-center gap-1.5 text-sm text-ok">
                  <Icon name="check" className="h-4 w-4" /> Déjà dans ta bibliothèque
                  {quizDone && " · questions terminées"}
                </p>
              )}
            </div>
          </div>
        </section>
      )}

      <section className="grid grid-cols-3 gap-3 animate-rise" style={{ animationDelay: ".16s" }} aria-label="Résumé">
        <StatCard icon="library" label="Appris" value={stats.discovered} hint={`${stats.memorized} mémorisé${stats.memorized > 1 ? "s" : ""}`} href="/bibliotheque" />
        <StatCard icon="repeat" label="Révisions" value={due.length} hint={due.length ? "à revoir aujourd'hui" : "rien d'urgent ✓"} href="/revisions" accent={due.length > 0} />
        <StatCard icon="flame" label="Parcours" value={stats.streak} hint={`jour${stats.streak > 1 ? "s" : ""} consécutif${stats.streak > 1 ? "s" : ""}`} href="/evolution" />
      </section>

      <section className="card flex items-center gap-4 p-4 animate-rise" style={{ animationDelay: ".22s" }}>
        <div className="relative grid h-14 w-14 shrink-0 place-items-center">
          <svg viewBox="0 0 36 36" className="absolute inset-0 -rotate-90">
            <circle cx="18" cy="18" r="15" fill="none" stroke="rgb(var(--soft))" strokeWidth="3.5" />
            <circle cx="18" cy="18" r="15" fill="none" stroke="rgb(var(--gold))" strokeWidth="3.5" strokeLinecap="round" strokeDasharray={94.2} strokeDashoffset={94.2 * (1 - goalPct / 100)} style={{ transition: "stroke-dashoffset .8s" }} />
          </svg>
          <span className="text-sm font-semibold">{Math.min(stats.activityToday, goal)}/{goal}</span>
        </div>
        <div className="min-w-0 flex-1">
          <p className="font-medium">Objectif du jour</p>
          <p className="text-sm text-muted">
            {goalPct >= 100 ? "Objectif atteint, qu'Allah accepte ton effort !" : `${goal} petite${goal > 1 ? "s" : ""} activité${goal > 1 ? "s" : ""} : un hadith, des questions, une révision…`}
          </p>
        </div>
        <Link href="/profil" className="text-xs text-muted underline">Modifier</Link>
      </section>

      {!data.settings.challengeStart && (
        <section className="card flex flex-col items-start gap-3 border-gold/40 bg-gold/5 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-display text-xl">Défi personnel de 30 jours</p>
            <p className="text-sm text-muted">Un petit pas chaque jour, sans pression. Les jours manqués ne t'enlèvent rien.</p>
          </div>
          <button onClick={startChallenge} className="btn btn-gold btn-sm shrink-0">Commencer le défi</button>
        </section>
      )}

      <section aria-labelledby="progress" className="animate-rise" style={{ animationDelay: ".3s" }}>
        <h2 id="progress" className="section-title mb-4">Aujourd'hui, progresse dans ta foi</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {extras.map((e) => (
            <ExtraCard key={e.id} item={e} fav={isFavorite(favType(e), e.id)} onFav={() => toggleFavorite(favType(e), e.id)} />
          ))}
        </div>
      </section>
    </div>
  );
}
