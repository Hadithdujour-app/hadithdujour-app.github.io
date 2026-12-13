"use client";
import { useSubScreen } from "@/lib/useSubScreen";

import { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useNour } from "@/lib/store";
import { ReviewCard } from "@/components/Review";
import { Empty, MasteryBadge, PageHeader } from "@/components/ui";
import { Icon } from "@/components/Icon";
import { daysOverdue, MASTERY_LABEL } from "@/lib/srs";
import { addDays, diffDays, frenchDate, shortDate } from "@/lib/dates";
import type { HadithProgress } from "@/lib/types";

function Inner() {
  const { data, due, day, hadiths, getHadith, recordReview, user } = useNour();
  const sp = useSearchParams();
  const extra = sp.get("id");
  const [queue, setQueue] = useState<string[] | null>(null);
  const [quick, setQuick] = useState(false);
  const [idx, setIdx] = useState(0);
  const [done, setDone] = useState(0);
  useSubScreen(queue !== null, () => setQueue(null));
  const seed = useMemo(() => `${day}|${user?.id ?? "local"}|${queue?.join(",") ?? ""}`, [day, user, queue]);

  const upcoming = Object.values(data.progress)
    .filter((p) => p.nextReview > day)
    .sort((a, b) => a.nextReview.localeCompare(b.nextReview));

  const start = (ids: string[], q: boolean) => {
    setQuick(q);
    setQueue(ids);
    setIdx(0);
    setDone(0);
    window.scrollTo({ top: 0 });
  };

  if (queue) {
    if (idx >= queue.length) {
      return (
        <div className="space-y-5">
          <PageHeader title="Révisions terminées" />
          <Empty icon="check" title="Qu'Allah accepte ton effort" action={<Link href="/" className="btn btn-primary">Retour à l'accueil</Link>}>
            {done} hadith{done > 1 ? "s" : ""} révisé{done > 1 ? "s" : ""}. Ton calendrier de révision a été mis à jour automatiquement.
          </Empty>
        </div>
      );
    }
    const h = getHadith(queue[idx]);
    if (!h) return null;
    return (
      <div>
        <PageHeader title={quick ? "Révision rapide" : "Mes révisions"} back={{ label: "Quitter", onClick: () => setQueue(null) }} />
        <ReviewCard
          key={h.id + idx}
          hadith={h}
          all={hadiths}
          seed={seed}
          quick={quick}
          position={`${idx + 1} / ${queue.length}`}
          onDone={(log) => {
            recordReview(h.id, log);
            setDone((d) => d + 1);
            setIdx((i) => i + 1);
            window.scrollTo({ top: 0 });
          }}
        />
      </div>
    );
  }

  const extraH = extra ? getHadith(extra) : undefined;
  const extraP = extraH ? data.progress[extraH.id] : undefined;

  return (
    <div className="space-y-6">
      <PageHeader title="Mes révisions du jour" subtitle="Revoir au bon moment, c'est ce qui transforme une lecture en mémoire durable." />

      {extraH && extraP && !due.some((d) => d.hadithId === extraH.id) && (
        <div className="card flex flex-wrap items-center justify-between gap-3 border-primary/30 bg-primary/5 p-4">
          <p className="text-[15px]">Révision libre : <strong>{extraH.title}</strong></p>
          <button className="btn btn-primary btn-sm" onClick={() => start([extraH.id], false)}>Réviser maintenant</button>
        </div>
      )}

      {due.length === 0 ? (
        <Empty icon="check" title="Aucune révision en attente" action={<Link href="/salle" className="btn btn-ghost">Jouer dans la salle de mémorisation</Link>}>
          {Object.keys(data.progress).length === 0
            ? "Découvre ton premier hadith : il apparaîtra ici dès demain."
            : upcoming[0]
              ? `Prochaine révision : ${frenchDate(upcoming[0].nextReview)}.`
              : "Tout est à jour."}
        </Empty>
      ) : (
        <>
          <div className="flex flex-wrap gap-3">
            <button className="btn btn-primary" onClick={() => start(due.map((d) => d.hadithId), false)}>
              <Icon name="repeat" className="h-4 w-4" /> Commencer ({due.length})
            </button>
            <button className="btn btn-gold" onClick={() => start(due.slice(0, 5).map((d) => d.hadithId), true)}>
              <Icon name="sparkle" className="h-4 w-4" /> Révision rapide · 3-5 min
            </button>
          </div>
          <ul className="space-y-3">
            {due.map((p) => (
              <DueRow key={p.hadithId} p={p} day={day} title={getHadith(p.hadithId)?.title ?? p.hadithId} onStart={() => start([p.hadithId], false)} />
            ))}
          </ul>
        </>
      )}

      {upcoming.length > 0 && (
        <section>
          <h2 className="section-title mb-3">Prochaines révisions programmées</h2>
          <ul className="card divide-y divide-line">
            {upcoming.slice(0, 12).map((p) => (
              <li key={p.hadithId} className="flex items-center justify-between gap-3 px-4 py-3 text-[15px]">
                <span className="min-w-0 truncate">{getHadith(p.hadithId)?.title ?? p.hadithId}</span>
                <span className="shrink-0 text-sm text-muted">{shortDate(p.nextReview)} · dans {diffDays(p.nextReview, day)} j</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="card p-5 text-sm text-muted">
        <h2 className="mb-2 font-display text-xl text-ink">Comment ça marche ?</h2>
        <p>
          Chaque hadith revient à J+1, J+4, J+7, J+14 puis J+30. Si tu le maîtrises parfaitement, les révisions s'espacent ; si tu bloques, il revient
          plus vite. Un hadith n'est « mémorisé » qu'après plusieurs révisions réussies, sur des jours différents — un seul quiz ne suffit pas.
          Pas de retard culpabilisant : une révision en attente t'attend simplement.
        </p>
        <p className="mt-2 text-xs">Aujourd'hui : {addDays(day, 0)}.</p>
      </section>
    </div>
  );
}

function DueRow({ p, day, title, onStart }: { p: HadithProgress; day: string; title: string; onStart: () => void }) {
  const late = daysOverdue(p, day);
  return (
    <li className="card flex items-center justify-between gap-3 p-4">
      <div className="min-w-0">
        <p className="truncate font-medium">{title}</p>
        <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted">
          <MasteryBadge m={p.mastery} />
          <span>{late > 0 ? `en attente depuis ${late} j` : "à revoir aujourd'hui"}</span>
        </div>
        <span className="sr-only">{MASTERY_LABEL[p.mastery]}</span>
      </div>
      <button onClick={onStart} className="btn btn-soft btn-sm shrink-0">Réviser</button>
    </li>
  );
}

export default function Page() {
  return (
    <Suspense fallback={null}>
      <Inner />
    </Suspense>
  );
}
