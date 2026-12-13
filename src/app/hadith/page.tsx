"use client";

import { Suspense, useEffect } from "react";
import Link from "next/link";
import { useNour } from "@/lib/store";
import { useTarget } from "@/components/useTarget";
import { HadithActions, HadithText, Note } from "@/components/HadithView";
import { Icon } from "@/components/Icon";
import { Empty, PageHeader } from "@/components/ui";
import { frenchDate } from "@/lib/dates";

function Inner() {
  const { ready, discover, day, data } = useNour();
  const { hadith: h, isToday } = useTarget();
  useEffect(() => {
    if (ready && h) discover(h.id);
  }, [ready, h, discover]);

  if (!h) return <Empty title="Aucun hadith disponible">Le contenu n'est pas encore publié.</Empty>;
  const quizDone = data.results.some((r) => r.kind === "daily" && r.hadithId === h.id);
  return (
    <div className="space-y-6">
      <PageHeader
        title={h.title}
        subtitle={isToday ? `Hadith du jour · ${frenchDate(day)}` : "Dans ta bibliothèque"}
        back={isToday ? undefined : { href: "/bibliotheque", label: "Ma bibliothèque" }}
      />
      <div className="animate-rise">
        <HadithText h={h} />
      </div>
      <HadithActions h={h} />

      <Section icon="sparkle" title="Comprendre ce hadith" text={h.explanation} />
      <div className="grid gap-4 sm:grid-cols-2">
        <Section icon="target" title="La leçon à retenir" text={h.lesson} accent />
        <Section icon="home" title="Un exemple concret" text={h.example} />
      </div>
      <Section icon="heart" title="Ma réflexion du jour" text={h.reflection} gold />
      <Note>
        Le texte du hadith, sa traduction et ses références sont distincts des explications, qui sont des commentaires pédagogiques et non
        des paroles du Prophète ﷺ. En cas de doute, consulte un savant ou le recueil d'origine.
      </Note>

      <div className="sticky bottom-24 z-10 flex justify-center md:bottom-6">
        <Link href={`/questions?id=${h.id}`} className="btn btn-primary px-7 py-3.5 text-base shadow-card">
          {quizDone ? "Refaire les questions" : "J'ai compris, je passe au quiz"} <Icon name="arrow" className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}

function Section({ icon, title, text, accent, gold }: { icon: string; title: string; text: string; accent?: boolean; gold?: boolean }) {
  return (
    <section className={`card p-5 animate-rise ${gold ? "border-gold/50 bg-gold/5" : accent ? "border-primary/30 bg-primary/5" : ""}`}>
      <h2 className="mb-2 flex items-center gap-2 font-display text-xl">
        <Icon name={icon} className={`h-5 w-5 ${gold ? "text-gold" : "text-primary"}`} /> {title}
      </h2>
      <p className="text-[16px] leading-relaxed text-ink/90">{text}</p>
    </section>
  );
}

export default function Page() {
  return (
    <Suspense fallback={null}>
      <Inner />
    </Suspense>
  );
}
