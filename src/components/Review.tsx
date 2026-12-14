"use client";

import { useMemo, useState } from "react";
import type { Hadith, Question, Quality, ReviewLog } from "@/lib/types";
import { buildQuestions, makeCloze, phoneticPool, rng, wordPool } from "@/lib/quiz";
import { phoneticBlanks, phoneticText } from "@/lib/phonetic";
import { ExerciseModeSwitch, useExerciseMode } from "./ExerciseMode";
import { QuestionView } from "./QuestionView";
import { QuizRunner, type Answer } from "./QuizRunner";
import { ArabicBlock, HadithText } from "./HadithView";
import { Icon } from "./Icon";
import { QUALITY_LABEL } from "@/lib/srs";
import { cx } from "@/lib/utils";
import { squash } from "@/lib/quiz";

type Mode = "read" | "cloze" | "quiz" | "recite";
type Phase = "choose" | Mode | "rate";

const MODES: Array<{ id: Mode; icon: string; title: string; text: string }> = [
  { id: "read", icon: "book", title: "Relire le texte", text: "Lis tranquillement, à voix haute si possible." },
  { id: "cloze", icon: "puzzle", title: "Retrouver les mots manquants", text: "Complète le hadith de mémoire." },
  { id: "quiz", icon: "question", title: "Répondre à quelques questions", text: "5 questions tirées du hadith." },
  { id: "recite", icon: "mic", title: "Réciter ou reformuler", text: "Sans regarder, puis auto-évaluation." },
];

export function ReviewCard({
  hadith,
  all,
  seed,
  quick = false,
  onDone,
  position,
}: {
  hadith: Hadith;
  all: Hadith[];
  seed: string;
  quick?: boolean;
  onDone: (log: Omit<ReviewLog, "date" | "at">) => void;
  position: string;
}) {
  const [phase, setPhase] = useState<Phase>(quick ? "cloze" : "choose");
  const [mode, setMode] = useState<Mode>(quick ? "cloze" : "read");
  const [score, setScore] = useState<number | undefined>(undefined);
  const [shown, setShown] = useState(false);
  const exMode = useExerciseMode();

  const clozeQ = useMemo(() => {
    const r = rng(`${seed}|${hadith.id}|cz`);
    if (exMode === "phonetic") {
      const pt = squash(phoneticText(hadith).text);
      const pb = phoneticBlanks(pt);
      if (pt && pb[1].length && pb[2].length) {
        const extra = { phonetic: true, explanation: `Texte complet : « ${pt} »` };
        return quick
          ? makeCloze(`${hadith.id}#pq`, pt, pb[1], "bank", r, phoneticPool(all, hadith.id), { prompt: "Retrouve les mots manquants (phonétique).", ...extra })
          : makeCloze(`${hadith.id}#pc`, pt, pb[2], "typed", r, [], { prompt: "Écris de mémoire les mots manquants (en phonétique ou en lettres arabes).", ...extra });
      }
    }
    const text = squash(hadith.french);
    return quick
      ? makeCloze(`${hadith.id}#rq`, text, hadith.quiz.blanks[1], "bank", r, wordPool(all, hadith.id), { prompt: "Retrouve les mots manquants.", explanation: `Texte complet : « ${text} »` })
      : makeCloze(`${hadith.id}#rc`, text, hadith.quiz.blanks[2], "typed", r, [], { prompt: "Écris de mémoire les mots manquants.", explanation: `Texte complet : « ${text} »` });
  }, [hadith, all, seed, quick, exMode]);
  const quizQs = useMemo<Question[]>(() => {
    const qs = buildQuestions(hadith, all, `${seed}|rev`, exMode === "phonetic");
    return [0, 3, 5, 8, 10].map((i) => qs[i]);
  }, [hadith, all, seed, exMode]);

  const choose = (m: Mode) => {
    setMode(m);
    setPhase(m);
    setScore(undefined);
    setShown(false);
  };
  const toRate = (s?: number) => {
    setScore(s);
    setPhase("rate");
  };

  const rate = (q: Quality) => {
    // un score objectif très faible ne peut pas donner « bien » ou « facile »
    const capped: Quality = score !== undefined && score < 0.5 && (q === "good" || q === "easy") ? "hard" : q;
    onDone({ mode: quick ? "quick" : mode, quality: capped, score });
  };
  const suggested: Quality | null = score === undefined ? null : score >= 0.9 ? "easy" : score >= 0.6 ? "good" : score >= 0.4 ? "hard" : "again";

  return (
    <div className="space-y-5 animate-rise">
      <div className="flex items-center justify-between text-sm text-muted">
        <span>{position}</span>
        <span className="chip">{hadith.references[0].collection} · n° {hadith.references[0].number}</span>
      </div>
      <h2 className="font-display text-2xl">{hadith.title}</h2>

      {phase === "choose" && <ExerciseModeSwitch hadith={hadith} className="card p-4" />}
      {phase === "choose" && (
        <div className="grid gap-3 sm:grid-cols-2">
          {MODES.map((m) => (
            <button key={m.id} onClick={() => choose(m.id)} className="card flex items-start gap-3 p-4 text-left transition hover:border-primary/50">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary/10 text-primary"><Icon name={m.icon === "puzzle" ? "grid" : m.icon} className="h-5 w-5" /></span>
              <span><span className="block font-medium">{m.title}</span><span className="text-sm text-muted">{m.text}</span></span>
            </button>
          ))}
        </div>
      )}

      {phase === "read" && (
        <>
          <HadithText h={hadith} />
          <button className="btn btn-primary" onClick={() => toRate(undefined)}>J'ai relu le hadith</button>
        </>
      )}

      {phase === "cloze" && (
        <div className="card px-5 py-6">
          <QuestionView key={clozeQ.id} q={clozeQ} onResolved={(ok) => setTimeout(() => setScore(ok ? 1 : 0.3), 0)} />
          {score !== undefined && (
            <button className="btn btn-primary mt-5" onClick={() => toRate(score)}>Indiquer ma maîtrise <Icon name="arrow" className="h-4 w-4" /></button>
          )}
        </div>
      )}

      {phase === "quiz" && (
        <QuizRunner
          questions={quizQs}
          finishLabel="Indiquer ma maîtrise"
          onFinish={(a: Answer[]) => toRate(a.filter((x) => x.ok).length / a.length)}
        />
      )}

      {phase === "recite" && (
        <div className="card space-y-4 p-6 text-center">
          <p className="text-[16px]">Récite ce hadith à voix haute, ou reformule-le avec tes mots, <strong>sans regarder</strong>.</p>
          <p className="text-sm text-muted">Indice : « {hadith.quiz.gist} »</p>
          {!shown ? (
            <button className="btn btn-primary" onClick={() => setShown(true)}><Icon name="eye" className="h-4 w-4" /> Voir le texte pour me corriger</button>
          ) : (
            <>
              <ArabicBlock h={hadith} />
              <p className="font-display text-xl">« {squash(hadith.french)} »</p>
              <p className="text-sm font-medium">Comment s'est passée ta récitation ?</p>
              <div className="flex flex-wrap justify-center gap-2">
                <button className="btn btn-primary btn-sm" onClick={() => toRate(1)}>Je l'avais en entier</button>
                <button className="btn btn-soft btn-sm" onClick={() => toRate(0.6)}>J'avais l'essentiel</button>
                <button className="btn btn-ghost btn-sm" onClick={() => toRate(0.2)}>J'ai eu du mal</button>
              </div>
            </>
          )}
        </div>
      )}

      {phase === "rate" && (
        <div className="card space-y-4 p-6 text-center pop">
          <p className="font-display text-2xl">Quel est ton niveau de maîtrise ?</p>
          {score !== undefined && (
            <p className="text-sm text-muted">Résultat de l'exercice : {Math.round(score * 100)} % — sois honnête avec toi-même : la répétition s'adapte à ta réponse.</p>
          )}
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {(["again", "hard", "good", "easy"] as Quality[]).map((q) => (
              <button
                key={q}
                onClick={() => rate(q)}
                className={cx(
                  "rounded-2xl border px-3 py-3.5 text-sm font-medium transition hover:border-primary",
                  suggested === q ? "border-primary bg-primary/10 text-primary" : "border-line bg-surface",
                )}
              >
                {QUALITY_LABEL[q]}
                <span className="mt-0.5 block text-xs font-normal text-muted">
                  {q === "again" ? "revoir demain" : q === "hard" ? "dans 2 jours" : q === "good" ? "intervalle suivant" : "on espace plus"}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
