"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Question } from "@/lib/types";
import { QuestionView } from "./QuestionView";
import { Icon } from "./Icon";
import { SKILL_LABEL } from "@/lib/quiz";
import { cx } from "@/lib/utils";

export interface Answer {
  qid: string;
  skill: string;
  ok: boolean;
}

const STAGES = [
  { upTo: 5, label: "Comprendre" },
  { upTo: 10, label: "Mémoriser le texte" },
  { upTo: 13, label: "Approfondir et appliquer" },
  { upTo: 15, label: "Vérification globale" },
];

export function QuizRunner({
  questions,
  onFinish,
  draftKey,
  staged = false,
  finishLabel = "Voir mon bilan",
}: {
  questions: Question[];
  onFinish: (answers: Answer[]) => void;
  draftKey?: string;
  staged?: boolean;
  finishLabel?: string;
}) {
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [resolved, setResolved] = useState(false);
  const loaded = useRef(false);

  // reprise d'un quiz interrompu
  useEffect(() => {
    if (!draftKey) return void (loaded.current = true);
    try {
      const raw = localStorage.getItem(draftKey);
      if (raw) {
        const d = JSON.parse(raw) as { i: number; answers: Answer[] };
        if (d.answers.length === d.i && d.i < questions.length) {
          setI(d.i);
          setAnswers(d.answers);
        }
      }
    } catch {}
    loaded.current = true;
  }, [draftKey, questions.length]);

  const q = questions[i];
  const onResolved = (ok: boolean) => {
    setResolved(true);
    setAnswers((a) => [...a, { qid: q.id, skill: q.skill, ok }]);
  };
  const next = () => {
    const nextI = i + 1;
    if (nextI >= questions.length) {
      if (draftKey) localStorage.removeItem(draftKey);
      onFinish(answers);
      return;
    }
    if (draftKey) localStorage.setItem(draftKey, JSON.stringify({ i: nextI, answers }));
    setResolved(false);
    setI(nextI);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const stage = STAGES.find((s) => i + 1 <= s.upTo);
  const okSoFar = answers.filter((a) => a.ok).length;
  return (
    <div>
      <div className="mb-5">
        <div className="mb-2 flex items-center justify-between text-sm text-muted">
          <span>
            Question {i + 1} <span className="opacity-60">/ {questions.length}</span>
            {staged && stage && <span className="ml-2 chip">{stage.label}</span>}
          </span>
          <span aria-label={`${okSoFar} bonnes réponses`}>{okSoFar} ✓</span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-soft" role="progressbar" aria-valuemin={0} aria-valuemax={questions.length} aria-valuenow={i + (resolved ? 1 : 0)}>
          <div className="h-full rounded-full bg-primary transition-all duration-500" style={{ width: `${((i + (resolved ? 1 : 0)) / questions.length) * 100}%` }} />
        </div>
      </div>
      <div className="card px-5 py-6 md:px-8" key={q.id}>
        <QuestionView q={q} onResolved={onResolved} />
      </div>
      <div className="mt-5 flex justify-end">
        <button onClick={next} disabled={!resolved} className="btn btn-primary">
          {i + 1 >= questions.length ? finishLabel : "Question suivante"} <Icon name="arrow" className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

export function encouragement(pct: number): string {
  if (pct >= 90) return "Qu'Allah bénisse ton effort : tu as très bien retenu ce hadith. Reviens le réviser dans quelques jours pour l'ancrer durablement.";
  if (pct >= 70) return "Très bien ! Les bases sont là. Quelques révisions et le hadith sera solidement ancré.";
  if (pct >= 50) return "Tu es sur la bonne voie. Relis le hadith, puis reviens demain : la répétition fait toute la différence.";
  return "Ce n'est qu'un début, et c'est normal. Relis le hadith tranquillement : chaque pas compte, et l'important est de revenir.";
}

export function Bilan({
  questions,
  answers,
  extra,
}: {
  questions: Question[];
  answers: Answer[];
  extra?: ReactNode;
}) {
  const correct = answers.filter((a) => a.ok).length;
  const total = answers.length;
  const pct = total ? Math.round((correct / total) * 100) : 0;
  const bySkill = new Map<string, { ok: number; total: number }>();
  for (const a of answers) {
    const s = bySkill.get(a.skill) ?? { ok: 0, total: 0 };
    s.total++;
    if (a.ok) s.ok++;
    bySkill.set(a.skill, s);
  }
  const skills = Array.from(bySkill.entries()).map(([k, v]) => ({ k, ...v, r: v.ok / v.total }));
  const good = skills.filter((s) => s.r >= 0.7);
  const weak = skills.filter((s) => s.r < 0.7);
  const missed = answers.filter((a) => !a.ok).map((a) => questions.find((q) => q.id === a.qid)).filter(Boolean) as Question[];
  const R = 52, C = 2 * Math.PI * R;
  return (
    <div className="space-y-5 animate-rise">
      <div className="card px-6 py-8 text-center">
        <p className="text-sm font-medium uppercase tracking-widest text-gold">Ton bilan</p>
        <div className="relative mx-auto my-5 h-36 w-36">
          <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
            <circle cx="60" cy="60" r={R} fill="none" stroke="rgb(var(--soft))" strokeWidth="9" />
            <circle cx="60" cy="60" r={R} fill="none" stroke="rgb(var(--primary))" strokeWidth="9" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - pct / 100)} style={{ transition: "stroke-dashoffset 1s ease" }} />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-display text-4xl font-semibold">{pct}%</span>
            <span className="text-xs text-muted">{correct} / {total}</span>
          </div>
        </div>
        <p className="mx-auto max-w-md font-display text-xl leading-snug">{encouragement(pct)}</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="card p-5">
          <h3 className="mb-3 flex items-center gap-2 font-semibold text-ok"><Icon name="check" className="h-4 w-4" /> Notions comprises</h3>
          {good.length ? (
            <ul className="space-y-1.5 text-[15px]">{good.map((s) => <li key={s.k}>{SKILL_LABEL[s.k as keyof typeof SKILL_LABEL] ?? s.k} <span className="text-muted">({s.ok}/{s.total})</span></li>)}</ul>
          ) : <p className="text-sm text-muted">Pas encore — on y travaille.</p>}
        </div>
        <div className="card p-5">
          <h3 className="mb-3 flex items-center gap-2 font-semibold text-gold"><Icon name="target" className="h-4 w-4" /> À retravailler</h3>
          {weak.length ? (
            <ul className="space-y-1.5 text-[15px]">{weak.map((s) => <li key={s.k}>{SKILL_LABEL[s.k as keyof typeof SKILL_LABEL] ?? s.k} <span className="text-muted">({s.ok}/{s.total})</span></li>)}</ul>
          ) : <p className="text-sm text-muted">Rien de particulier : bravo !</p>}
        </div>
      </div>
      {missed.length > 0 && (
        <details className="card p-5">
          <summary className="cursor-pointer font-semibold">Revoir mes erreurs ({missed.length})</summary>
          <ul className="mt-3 space-y-3 text-[15px]">
            {missed.map((q) => (
              <li key={q.id} className={cx("rounded-xl bg-soft/60 px-3 py-2.5")}>
                <p className="font-medium">{"context" in q && q.context ? q.context : q.prompt}</p>
                {"options" in q && <p className="mt-1 text-ok">Réponse : {q.options[q.correct]}</p>}
                <p className="mt-1 text-muted">{q.explanation}</p>
              </li>
            ))}
          </ul>
        </details>
      )}
      {extra}
    </div>
  );
}
