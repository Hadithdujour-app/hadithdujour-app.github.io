"use client";

import { useMemo } from "react";
import { useNour } from "@/lib/store";
import { PageHeader, StatCard, MasteryBadge } from "@/components/ui";
import { LineChart } from "@/components/LineChart";
import { dailySeries, quizRate, recallRate } from "@/lib/stats";
import { addDays, shortDate } from "@/lib/dates";
import { GAMES } from "@/lib/games";
import { Icon } from "@/components/Icon";
import { cx } from "@/lib/utils";

export default function Evolution() {
  const { data, stats, day, hadiths, getHadith, startChallenge, resetChallenge } = useNour();
  const series = useMemo(() => dailySeries(data.results, 30, day), [data.results, day]);
  const total = stats.discovered || 1;
  const pctMem = Math.round((stats.memorized / total) * 100);
  const start = data.settings.challengeStart;
  const chDays = start ? Array.from({ length: 30 }, (_, i) => addDays(start, i)) : [];
  const chDone = chDays.filter((d) => (data.activity[d] ?? 0) > 0).length;
  const history = [...data.results].reverse().slice(0, 25);
  const prog = Object.values(data.progress).sort((a, b) => b.discoveredAt.localeCompare(a.discoveredAt));

  return (
    <div className="space-y-8">
      <PageHeader title="Mon évolution" subtitle="Constate concrètement tes progrès — sans comparaison avec personne." />

      <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatCard icon="library" label="Découverts" value={stats.discovered} hint={`sur ${hadiths.length} publiés`} />
        <StatCard icon="check" label="Mémorisés" value={stats.memorized} hint="après plusieurs révisions" />
        <StatCard icon="sparkle" label="En cours" value={stats.inProgress + stats.toLearn} hint={`${stats.toLearn} à apprendre`} />
        <StatCard icon="repeat" label="À réviser" value={stats.due} hint="aujourd'hui" accent={stats.due > 0} />
        <StatCard icon="question" label="Questions" value={stats.questions} hint="répondues au total" />
        <StatCard icon="target" label="Réussite" value={`${stats.pct}%`} hint="bonnes réponses (quiz & jeux)" />
        <StatCard icon="flame" label="Série" value={stats.streak} hint={`record : ${stats.best} j`} />
        <StatCard icon="grid" label="Activités" value={Object.values(data.activity).reduce((a, b) => a + b, 0)} hint="au total" />
      </section>

      <section className="card p-5">
        <h2 className="section-title mb-1">Progression de la mémorisation</h2>
        <p className="mb-4 text-sm text-muted">
          La <strong>mémorisation</strong> se mesure aux révisions espacées réussies — pas aux quiz du jour, qui mesurent surtout la compréhension immédiate.
        </p>
        <div className="flex h-4 overflow-hidden rounded-full bg-soft" role="img" aria-label={`${pctMem}% des hadiths découverts sont mémorisés`}>
          <div className="bg-ok transition-all" style={{ width: `${(stats.memorized / total) * 100}%` }} />
          <div className="bg-gold/70 transition-all" style={{ width: `${(stats.inProgress / total) * 100}%` }} />
        </div>
        <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
          <li><span className="mr-1.5 inline-block h-2.5 w-2.5 rounded-full bg-ok" />Mémorisés ({stats.memorized})</li>
          <li><span className="mr-1.5 inline-block h-2.5 w-2.5 rounded-full bg-gold/70" />En cours ({stats.inProgress})</li>
          <li><span className="mr-1.5 inline-block h-2.5 w-2.5 rounded-full bg-soft ring-1 ring-line" />À apprendre ({stats.toLearn})</li>
        </ul>
      </section>

      <section className="card p-5">
        <h2 className="section-title mb-3">Résultats des 30 derniers jours</h2>
        <LineChart series={series} />
      </section>

      <section className="card p-5">
        <div className="mb-3 flex items-center justify-between gap-3">
          <h2 className="section-title">Défi de 30 jours</h2>
          {start ? <button className="text-xs text-muted underline" onClick={resetChallenge}>Recommencer</button> : <button className="btn btn-gold btn-sm" onClick={startChallenge}>Commencer</button>}
        </div>
        {start ? (
          <>
            <p className="mb-3 text-sm text-muted">{chDone} jour{chDone > 1 ? "s" : ""} d'apprentissage sur 30 depuis le {shortDate(start)}. Un jour manqué n'efface rien : on continue simplement.</p>
            <ul className="grid grid-cols-10 gap-1.5" aria-label="Jours du défi">
              {chDays.map((d, i) => {
                const done = (data.activity[d] ?? 0) > 0;
                const future = d > day;
                return <li key={d} title={shortDate(d)} className={cx("aspect-square rounded-lg text-center text-[10px] leading-[2.2]", done ? "bg-primary text-primary-ink" : future ? "bg-soft/50 text-muted/50" : "bg-soft text-muted")}>{i + 1}</li>;
              })}
            </ul>
          </>
        ) : <p className="text-sm text-muted">Lance un défi personnel : un petit pas par jour pendant 30 jours.</p>}
      </section>

      <section>
        <h2 className="section-title mb-3">Hadith par hadith</h2>
        {prog.length === 0 ? <p className="text-sm text-muted">Pas encore de hadith découvert.</p> : (
          <ul className="space-y-3">
            {prog.map((p) => {
              const h = getHadith(p.hadithId);
              const qr = quizRate(p), rr = recallRate(p);
              return (
                <li key={p.hadithId} className="card p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-medium">{h?.title ?? p.hadithId}</p>
                    <MasteryBadge m={p.mastery} />
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
                    <Meter label="Réussite aux quiz" hint="compréhension immédiate" v={qr} />
                    <Meter label="Mémorisation" hint={`${p.reviews.length} révision${p.reviews.length > 1 ? "s" : ""} · étape ${Math.min(p.stage, 5)}/5`} v={rr} gold />
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section>
        <h2 className="section-title mb-3">Historique</h2>
        {history.length === 0 ? <p className="text-sm text-muted">Tes résultats s'afficheront ici.</p> : (
          <ul className="card divide-y divide-line">
            {history.map((r) => (
              <li key={r.id} className="flex items-center justify-between gap-3 px-4 py-3 text-[15px]">
                <span className="min-w-0 truncate">
                  <Icon name={r.kind === "game" ? "grid" : "question"} className="mr-2 inline h-4 w-4 text-primary" />
                  {r.kind === "game" ? GAMES.find((g) => g.id === r.game)?.title ?? "Jeu" : getHadith(r.hadithId ?? "")?.title ?? "Quiz"}
                </span>
                <span className="shrink-0 text-sm text-muted">{shortDate(r.date)} · <strong className="text-ink">{r.correct}/{r.total}</strong></span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

function Meter({ label, hint, v, gold }: { label: string; hint: string; v: number | null; gold?: boolean }) {
  return (
    <div>
      <div className="flex justify-between"><span>{label}</span><span className="font-semibold">{v === null ? "—" : `${v}%`}</span></div>
      <div className="mt-1 h-2 overflow-hidden rounded-full bg-soft"><div className={cx("h-full rounded-full", gold ? "bg-gold" : "bg-primary")} style={{ width: `${v ?? 0}%` }} /></div>
      <p className="mt-1 text-xs text-muted">{hint}</p>
    </div>
  );
}
