"use client";

import { ExerciseModeSwitch, useExerciseMode } from "@/components/ExerciseMode";
import { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useNour } from "@/lib/store";
import { useTarget } from "@/components/useTarget";
import { buildQuestions } from "@/lib/quiz";
import { Bilan, QuizRunner, type Answer } from "@/components/QuizRunner";
import { Empty, PageHeader } from "@/components/ui";
import { Icon } from "@/components/Icon";
import { GAPS } from "@/lib/srs";
import { addDays, frenchDate } from "@/lib/dates";

function Inner() {
  const { ready, hadiths, discover, recordQuiz, data, day } = useNour();
  const { hadith: h } = useTarget();
  const exMode = useExerciseMode();
  const [phase, setPhase] = useState<"intro" | "run" | "done">("intro");
  const [answers, setAnswers] = useState<Answer[]>([]);
  const prior = h ? data.results.filter((r) => r.kind === "daily" && r.hadithId === h.id) : [];
  const questions = useMemo(() => (h ? buildQuestions(h, hadiths, `${day}|${prior.length}`, exMode === "phonetic") : []), [h, hadiths, day, prior.length, exMode]); // eslint-disable-line react-hooks/exhaustive-deps
  const [frozen, setFrozen] = useState(questions);

  useEffect(() => {
    if (ready && h) discover(h.id);
  }, [ready, h, discover]);
  useEffect(() => { if (phase === "intro") setFrozen(questions); }, [questions, phase]);

  if (!h) return <Empty title="Aucun hadith disponible" />;
  const draftKey = `nour:draft:${h.id}:${day}:${prior.length}${exMode === "phonetic" ? ":ph" : ""}`;

  const finish = (a: Answer[]) => {
    const skills: Record<string, { ok: number; total: number }> = {};
    for (const x of a) {
      const s = (skills[x.skill] ??= { ok: 0, total: 0 });
      s.total++;
      if (x.ok) s.ok++;
    }
    recordQuiz({ kind: "daily", hadithId: h.id, correct: a.filter((x) => x.ok).length, total: a.length, skills, answers: a });
    setAnswers(a);
    setPhase("done");
    window.scrollTo({ top: 0 });
  };

  const hasDraft = typeof window !== "undefined" && !!localStorage.getItem(draftKey);

  return (
    <div>
      <PageHeader title="As-tu bien retenu ton hadith ?" subtitle={h.title} back={{ href: `/hadith?id=${h.id}`, label: "Revoir le hadith" }} />
      {phase === "intro" && (
        <div className="card space-y-4 p-6 text-center animate-rise">
          <p className="font-display text-2xl">15 questions, à ton rythme</p>
          <p className="mx-auto max-w-md text-[15px] text-muted">
            Comprendre, mémoriser le texte, l'appliquer, puis vérifier l'ensemble. Pas de chrono, pas de classement : l'objectif est d'apprendre.
            Chaque réponse est expliquée, et tu peux réessayer sans pénalité.
          </p>
          {prior.length > 0 && (
            <p className="text-sm text-ok">
              Dernier résultat : {prior[prior.length - 1].correct}/{prior[prior.length - 1].total}
            </p>
          )}
          <ExerciseModeSwitch hadith={h} className="mx-auto max-w-sm text-left" />
          <button className="btn btn-primary" onClick={() => setPhase("run")}>
            {hasDraft ? "Reprendre le quiz" : prior.length ? "Refaire le quiz" : "Commencer"} <Icon name="arrow" className="h-4 w-4" />
          </button>
        </div>
      )}
      {phase === "run" && <QuizRunner questions={frozen} onFinish={finish} draftKey={draftKey} staged />}
      {phase === "done" && (
        <Bilan
          questions={frozen}
          answers={answers}
          extra={
            <>
              <div className="card p-5">
                <h3 className="mb-2 flex items-center gap-2 font-display text-xl">
                  <Icon name="repeat" className="h-5 w-5 text-primary" /> Tes prochains rappels de mémorisation
                </h3>
                <p className="mb-3 text-sm text-muted">Ce hadith est dans ta bibliothèque. Voici quand le revoir (le calendrier s'adapte à tes résultats) :</p>
                <ul className="grid grid-cols-2 gap-2 text-sm sm:grid-cols-5">
                  {[1, 4, 7, 14, 30].map((o) => (
                    <li key={o} className="rounded-xl bg-soft/70 px-3 py-2 text-center">
                      <span className="block text-xs text-muted">J+{o}</span>
                      <span className="font-medium capitalize">{frenchDate(addDays(day, o)).split(" ").slice(0, 3).join(" ")}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-xs text-muted">Intervalles de base : {GAPS.join(", ")} jours entre chaque révision.</p>
              </div>
              <div className="flex flex-wrap justify-center gap-3">
                <Link href="/" className="btn btn-primary">Retour à l'accueil</Link>
                <Link href="/salle" className="btn btn-ghost">Jouer dans la salle de mémorisation</Link>
                <Link href="/hadith" className="btn btn-ghost">Relire le hadith</Link>
              </div>
            </>
          }
        />
      )}
    </div>
  );
}

export default function Page() {
  return (
    <Suspense fallback={null}>
      <Inner />
    </Suspense>
  );
}
