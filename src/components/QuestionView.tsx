"use client";

import { useMemo, useState } from "react";
import type { QChoice, QCloze, QFree, QOrder, Question } from "@/lib/types";
import { checkCloze, checkOrder, freeKeyHits } from "@/lib/quiz";
import { Icon } from "./Icon";
import { cx } from "@/lib/utils";

interface Props {
  q: Question;
  /** appelé une seule fois, à la première réponse : c'est elle qui compte dans le score */
  onResolved: (ok: boolean) => void;
}

export function QuestionView({ q, onResolved }: Props) {
  const [resolved, setResolved] = useState(false);
  const resolve = (ok: boolean) => {
    if (!resolved) {
      setResolved(true);
      onResolved(ok);
    }
  };
  switch (q.type) {
    case "cloze":
      return <ClozeView q={q} resolve={resolve} />;
    case "order":
      return <OrderView q={q} resolve={resolve} />;
    case "free":
      return <FreeView q={q} resolve={resolve} />;
    default:
      return <ChoiceView q={q} resolve={resolve} />;
  }
}

function Feedback({ ok, text, onRetry, counted }: { ok: boolean; text: string; onRetry?: () => void; counted: boolean }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cx("pop mt-4 rounded-2xl border px-4 py-3 text-[15px]", ok ? "border-ok/40 bg-ok/10" : "border-bad/40 bg-bad/10")}
    >
      <p className={cx("mb-1 flex items-center gap-2 font-semibold", ok ? "text-ok" : "text-bad")}>
        <Icon name={ok ? "check" : "alert"} className="h-4 w-4" />
        {ok ? (counted ? "Bonne réponse !" : "Bien, tu l'as retrouvé ! (non comptée)") : "Pas tout à fait."}
      </p>
      <p className="text-ink/90">{text}</p>
      {!ok && onRetry && (
        <button onClick={onRetry} className="btn btn-ghost btn-sm mt-3">
          Réessayer (sans pénalité)
        </button>
      )}
    </div>
  );
}

// ───────── choix (QCM, vrai/faux, définition, source, situation, reconnaissance) ─────────
function ChoiceView({ q, resolve }: { q: QChoice; resolve: (ok: boolean) => void }) {
  const [picked, setPicked] = useState<number | null>(null);
  const [attempt, setAttempt] = useState(0);
  const done = picked !== null;
  const ok = picked === q.correct;
  const isTF = q.type === "tf";
  return (
    <div>
      <h2 className="font-display text-[1.45rem] leading-snug">{q.prompt}</h2>
      {q.context && (
        <p className="mt-3 rounded-2xl border border-line bg-soft/60 px-4 py-3 text-[17px] leading-relaxed">{q.context}</p>
      )}
      <div className={cx("mt-5 grid gap-3", isTF ? "grid-cols-2" : "grid-cols-1")} role="radiogroup" aria-label="Réponses">
        {q.options.map((o, i) => {
          const state = !done ? "idle" : i === q.correct ? "right" : i === picked ? "wrong" : "dim";
          return (
            <button
              key={`${attempt}-${i}`}
              role="radio"
              aria-checked={picked === i}
              disabled={done}
              onClick={() => {
                setPicked(i);
                if (attempt === 0) resolve(i === q.correct);
              }}
              className={cx(
                "rounded-2xl border px-4 py-3.5 text-left text-[16px] leading-snug transition active:scale-[.99]",
                state === "idle" && "border-line bg-surface hover:border-primary/60 hover:bg-primary/5",
                state === "right" && "border-ok bg-ok/10",
                state === "wrong" && "border-bad bg-bad/10",
                state === "dim" && "border-line bg-surface opacity-55",
                isTF && "text-center font-medium",
              )}
            >
              {o}
            </button>
          );
        })}
      </div>
      {done && (
        <Feedback
          ok={ok}
          counted={attempt === 0}
          text={ok ? q.explanation : `La bonne réponse : « ${q.options[q.correct]} ». ${q.explanation}`}
          onRetry={q.retry && attempt === 0 ? () => { setPicked(null); setAttempt(1); } : undefined}
        />
      )}
    </div>
  );
}

// ───────── texte à trous ─────────
function ClozeView({ q, resolve }: { q: QCloze; resolve: (ok: boolean) => void }) {
  const n = q.answers.length;
  const [vals, setVals] = useState<string[]>(Array(n).fill(""));
  const [bankUsed, setBankUsed] = useState<(number | null)[]>(Array(n).fill(null));
  const [result, setResult] = useState<boolean[] | null>(null);
  const [attempt, setAttempt] = useState(0);

  const place = (bankIdx: number) => {
    if (result) return;
    const slot = bankUsed.findIndex((b) => b === null);
    if (slot < 0) return;
    setBankUsed(bankUsed.map((b, i) => (i === slot ? bankIdx : b)));
    setVals(vals.map((v, i) => (i === slot ? q.bank![bankIdx] : v)));
  };
  const clear = (slot: number) => {
    if (result) return;
    setBankUsed(bankUsed.map((b, i) => (i === slot ? null : b)));
    setVals(vals.map((v, i) => (i === slot ? "" : v)));
  };
  const check = () => {
    const r = checkCloze(q, vals);
    setResult(r);
    if (attempt === 0) resolve(r.every(Boolean));
  };
  const reset = () => {
    setResult(null);
    setVals(Array(n).fill(""));
    setBankUsed(Array(n).fill(null));
    setAttempt(1);
  };
  const full = vals.every((v) => v.trim());
  const allOk = result?.every(Boolean) ?? false;

  return (
    <div>
      <h2 className="font-display text-[1.45rem] leading-snug">{q.prompt}</h2>
      <p className="mt-4 rounded-2xl border border-line bg-soft/60 px-4 py-4 text-[18px] leading-[2.4]">
        {q.parts.map((p, i) =>
          typeof p === "string" ? (
            <span key={i}>{p}</span>
          ) : q.mode === "typed" ? (
            <input
              key={i}
              value={vals[p.blank]}
              disabled={!!result}
              onChange={(e) => setVals(vals.map((v, k) => (k === p.blank ? e.target.value : v)))}
              aria-label={`Mot manquant ${p.blank + 1}`}
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
              size={Math.max(6, q.answers[p.blank].length)}
              className={cx(
                "mx-1 inline-block rounded-lg border-b-2 bg-surface px-2 py-0.5 text-center outline-none",
                result ? (result[p.blank] ? "border-ok text-ok" : "border-bad text-bad") : "border-gold focus:border-primary",
              )}
            />
          ) : (
            <button
              key={i}
              onClick={() => clear(p.blank)}
              disabled={!!result}
              aria-label={vals[p.blank] ? `Retirer « ${vals[p.blank]} »` : `Mot manquant ${p.blank + 1}`}
              className={cx(
                "mx-1 inline-block min-w-[5.5rem] rounded-lg border-b-2 px-2 py-0.5 text-center",
                result
                  ? result[p.blank]
                    ? "border-ok bg-ok/10 text-ok"
                    : "border-bad bg-bad/10 text-bad"
                  : vals[p.blank]
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-gold bg-surface text-transparent",
              )}
            >
              {vals[p.blank] || "······"}
            </button>
          ),
        )}
      </p>
      {q.mode === "bank" && !result && (
        <div className="mt-4 flex flex-wrap gap-2" aria-label="Mots proposés">
          {q.bank!.map((w, i) => (
            <button
              key={i}
              disabled={bankUsed.includes(i)}
              onClick={() => place(i)}
              className="rounded-full border border-line bg-surface px-4 py-2 text-[16px] transition hover:border-primary disabled:opacity-30"
            >
              {w}
            </button>
          ))}
        </div>
      )}
      {!result && (
        <button onClick={check} disabled={!full} className="btn btn-primary mt-5 w-full sm:w-auto">
          Vérifier
        </button>
      )}
      {result && (
        <Feedback
          ok={allOk}
          counted={attempt === 0}
          text={
            allOk
              ? q.explanation
              : `Mots attendus : ${q.answers.map((a) => `« ${a} »`).join(", ")}. ${q.explanation}`
          }
          onRetry={attempt === 0 ? reset : undefined}
        />
      )}
    </div>
  );
}

// ───────── remettre dans l'ordre ─────────
function OrderView({ q, resolve }: { q: QOrder; resolve: (ok: boolean) => void }) {
  const [chosen, setChosen] = useState<number[]>([]);
  const [result, setResult] = useState<boolean | null>(null);
  const [attempt, setAttempt] = useState(0);
  const words = chosen.map((i) => q.tokens[i]);
  const check = () => {
    const ok = checkOrder(q, words);
    setResult(ok);
    if (attempt === 0) resolve(ok);
  };
  return (
    <div>
      <h2 className="font-display text-[1.45rem] leading-snug">{q.prompt}</h2>
      <div
        className={cx(
          "mt-4 flex min-h-[4.5rem] flex-wrap items-start gap-2 rounded-2xl border-2 border-dashed px-3 py-3",
          result === null ? "border-gold/50 bg-soft/40" : result ? "border-ok bg-ok/10" : "border-bad bg-bad/10",
        )}
        aria-label="Ta phrase"
      >
        {chosen.length === 0 && <span className="px-1 py-1.5 text-sm text-muted">Touche les mots dans l'ordre…</span>}
        {chosen.map((idx, k) => (
          <button
            key={k}
            disabled={result !== null}
            onClick={() => setChosen(chosen.filter((_, j) => j !== k))}
            className="rounded-full border border-primary/40 bg-primary/10 px-3.5 py-1.5 text-[16px] text-primary"
          >
            {q.tokens[idx]}
          </button>
        ))}
      </div>
      {result === null && (
        <>
          <div className="mt-4 flex flex-wrap gap-2" aria-label="Mots à placer">
            {q.tokens.map((t, i) => (
              <button
                key={i}
                disabled={chosen.includes(i)}
                onClick={() => setChosen([...chosen, i])}
                className="rounded-full border border-line bg-surface px-3.5 py-1.5 text-[16px] transition hover:border-primary disabled:opacity-25"
              >
                {t}
              </button>
            ))}
          </div>
          <div className="mt-5 flex gap-2">
            <button onClick={check} disabled={chosen.length !== q.tokens.length} className="btn btn-primary">
              Vérifier
            </button>
            <button onClick={() => setChosen([])} disabled={!chosen.length} className="btn btn-ghost">
              Effacer
            </button>
          </div>
        </>
      )}
      {result !== null && (
        <Feedback
          ok={result}
          counted={attempt === 0}
          text={result ? q.explanation || "Parfait." : `Ordre correct : « ${q.solution.join(" ")} ».`}
          onRetry={attempt === 0 ? () => { setChosen([]); setResult(null); setAttempt(1); } : undefined}
        />
      )}
    </div>
  );
}

// ───────── réponse libre (auto-évaluation) ─────────
function FreeView({ q, resolve }: { q: QFree; resolve: (ok: boolean) => void }) {
  const [text, setText] = useState("");
  const [shown, setShown] = useState(false);
  const [self, setSelf] = useState<boolean | null>(null);
  const hits = useMemo(() => freeKeyHits(q, text), [q, text]);
  return (
    <div>
      <h2 className="font-display text-[1.45rem] leading-snug">{q.prompt}</h2>
      <textarea
        className="input mt-4 min-h-[8rem]"
        placeholder="Écris avec tes propres mots…"
        value={text}
        disabled={shown}
        onChange={(e) => setText(e.target.value)}
      />
      {!shown && (
        <button onClick={() => setShown(true)} disabled={text.trim().length < 3} className="btn btn-primary mt-4">
          Voir une réponse possible
        </button>
      )}
      {shown && (
        <div className="pop mt-4 rounded-2xl border border-line bg-soft/60 px-4 py-4">
          <p className="text-sm font-semibold text-muted">Une formulation possible</p>
          <p className="mt-1 text-[17px]">{q.modelAnswer}</p>
          <p className="mt-3 text-sm text-muted">
            Idées clés repérées dans ta réponse : {hits.length}/{q.keys.length}. Ta réponse peut être différente et tout aussi juste.
          </p>
          {self === null ? (
            <div className="mt-4">
              <p className="mb-2 text-sm font-medium">As-tu retrouvé l'idée essentielle ?</p>
              <div className="flex flex-wrap gap-2">
                <button className="btn btn-primary btn-sm" onClick={() => { setSelf(true); resolve(true); }}>
                  Oui, l'essentiel y est
                </button>
                <button className="btn btn-ghost btn-sm" onClick={() => { setSelf(false); resolve(false); }}>
                  Pas tout à fait
                </button>
              </div>
            </div>
          ) : (
            <p className={cx("mt-3 text-sm font-medium", self ? "text-ok" : "text-muted")}>
              {self ? "Très bien, continue ainsi." : "Ce n'est pas grave : relis le hadith, ça viendra avec la répétition."}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
